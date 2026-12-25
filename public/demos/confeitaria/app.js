// Monte seu bolo: a escolha troca a camada, soma o preço e deixa o pedido pronto pro WhatsApp.
(function () {
  var NUMERO = "5511910465371";
  var form = document.querySelector("[data-monte]");
  if (form) {
    var bolo = document.querySelector(".bolo");
    // preco = por quilo, igual ao cardápio
    var MASSA = { baunilha: ["baunilha", "#f3d79b", 95], chocolate: ["chocolate", "#6a3a2a", 90], velvet: ["red velvet", "#a32a35", 105] };
    var RECHEIO = { ninho: ["creme de ninho", "#fff6e2"], brigadeiro: ["brigadeiro", "#4a2519"], geleia: ["morango", "#cf3049"] };
    var COBERTURA = { chantilly: ["chantilly", "#ffffff"], ganache: ["ganache de chocolate", "#3f2018"], rosa: ["glacê rosa", "#f3a3b3"] };
    var PESO = { 1: [10, 0.82], 2: [20, 0.92], 3: [30, 1] };

    var valor = function (nome) { return form.elements[nome].value; };
    var campoData = form.elements.data;
    var erro = form.querySelector("[role=alert]");
    var enviado = form.querySelector(".enviado");

    var pintar = function (parte, cor, animar) {
      bolo.querySelectorAll('[data-parte="' + parte + '"]').forEach(function (p) {
        p.style.fill = cor;
        if (!animar) return;
        p.classList.remove("cai");
        void p.getBoundingClientRect();
        p.classList.add("cai");
      });
    };

    var atualizar = function (mudou) {
      var massa = MASSA[valor("massa")], recheio = RECHEIO[valor("recheio")], cobertura = COBERTURA[valor("cobertura")], kg = Number(valor("peso"));
      pintar("massa", massa[1], mudou === "massa");
      pintar("recheio", recheio[1], mudou === "recheio");
      pintar("cobertura", cobertura[1], mudou === "cobertura");
      bolo.querySelector(".bolo__escala").style.transform = "scale(" + PESO[kg][1] + ")";
      document.querySelector("[data-total]").textContent = "R$ " + massa[2] * kg;
      document.querySelector("[data-resumo]").textContent = "Massa de " + massa[0] + ", recheio de " + recheio[0] + " e " + cobertura[0] + ". " + kg + " kg, até " + PESO[kg][0] + " pessoas.";
    };

    // Encomenda com 3 dias de antecedência; domingo e segunda a loja não abre.
    var iso = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    var minimo = new Date();
    minimo.setDate(minimo.getDate() + 3);
    campoData.min = iso(minimo);

    var problemaNaData = function () {
      if (!campoData.value) return campoData.validity.badInput ? "Complete o dia, o mês e o ano." : "";
      if (campoData.value < campoData.min) return "Precisamos de 3 dias para preparar. Escolha uma data a partir de " + campoData.min.split("-").reverse().join("/") + ".";
      var dia = new Date(campoData.value + "T12:00").getDay();
      return dia === 0 || dia === 1 ? "Domingo e segunda a loja não abre. Escolha de terça a sábado." : "";
    };
    var conferirData = function () {
      var p = problemaNaData();
      erro.textContent = p;
      campoData.setAttribute("aria-invalid", String(Boolean(p)));
      return !p;
    };

    form.addEventListener("change", function (e) {
      enviado.textContent = "";
      if (e.target === campoData) return conferirData();
      atualizar(e.target.name);
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!conferirData()) { campoData.focus(); return; }
      var quando = campoData.value ? "Para o dia " + campoData.value.split("-").reverse().join("/") + "." : "A data eu combino por aqui.";
      var texto = "Olá! Montei este bolo no site:\n" + document.querySelector("[data-resumo]").textContent + "\nEstimativa: " + document.querySelector("[data-total]").textContent + "\n" + quando + "\n(site de demonstração)";
      window.open("https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
      enviado.textContent = "Seu bolo está na conversa que abriu. Falta só apertar enviar por lá.";
    });

    // Link do cardápio já chega com o sabor escolhido (?massa=chocolate&recheio=brigadeiro)
    new URLSearchParams(location.search).forEach(function (v, nome) {
      if (["massa", "recheio", "cobertura"].indexOf(nome) < 0) return;
      [].forEach.call(form.elements[nome], function (op) { if (op.value === v) op.checked = true; });
    });
    atualizar();
  }

  // Contato: diz se a loja está aberta agora (terça a sábado, 9h às 18h, horário de São Paulo)
  var situacao = document.querySelector("[data-situacao]");
  if (situacao) {
    var agora = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
    var dia = agora.getDay(), hora = agora.getHours();
    var abre = dia >= 2 && dia <= 6;
    situacao.textContent = abre && hora >= 9 && hora < 18 ? "Aberto agora, até as 18h."
      : abre && hora < 9 ? "Fechado agora. Abre hoje às 9h."
      : dia >= 1 && dia <= 5 ? "Fechado agora. Abre amanhã às 9h."
      : "Fechado agora. Abre terça às 9h.";
  }
})();
