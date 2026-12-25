// Três perguntas: cada resposta serve uma parte do prato e, no fim, a mensagem sai pronta pro WhatsApp.
(function () {
  var NUMERO = "5511910465371";
  var PERGUNTAS = [
    { texto: "O que te trouxe até aqui?", opcoes: ["Quero emagrecer com saúde", "Quero render mais no treino", "Quero comer melhor em casa"] },
    { texto: "Como costuma ser o seu almoço?", opcoes: ["Cozinho em casa", "Levo marmita", "Como na rua"] },
    { texto: "Onde fica melhor a consulta?", opcoes: ["No consultório", "Online", "Tanto faz"] }
  ];
  var PLANOS = ["Emagrecimento", "Nutrição esportiva", "Reeducação alimentar"];
  var ALMOCO = [
    "Como você cozinha, o plano parte do que já tem na sua cozinha.",
    "Como você leva marmita, o plano já vem com o que preparar no domingo e o que congela bem.",
    "Como você come na rua, a gente começa pelo que escolher no quilo e no prato feito."
  ];
  var LUGAR = [
    "A consulta é no consultório e dura 50 minutos.",
    "A consulta é por vídeo e dura 50 minutos.",
    "Você escolhe na hora de marcar: consultório ou vídeo, 50 minutos."
  ];

  var area = document.querySelector("[data-perguntas]");
  var porcoes = document.querySelectorAll(".porcao");
  if (!area) return;
  var respostas = [];

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto) e.textContent = texto;
    return e;
  }
  function botaoVoltar(texto, acao) {
    var b = el("button", "voltar link", texto);
    b.type = "button";
    b.addEventListener("click", acao);
    return b;
  }
  function servir(n) { porcoes.forEach(function (p, i) { p.classList.toggle("servida", i < n); }); }

  function mostrar(i, focar) {
    servir(i);
    area.textContent = "";
    var bloco = i < PERGUNTAS.length ? pergunta(i) : resultado();
    if (focar) bloco.classList.add("entra");
    area.append(bloco);
    if (focar) bloco.querySelector("[tabindex='-1']").focus({ preventScroll: true });
  }

  function pergunta(i) {
    var campo = el("fieldset");
    var titulo = el("legend", "", PERGUNTAS[i].texto);
    titulo.tabIndex = -1;
    var opcoes = el("div", "opcoes");
    PERGUNTAS[i].opcoes.forEach(function (texto, n) {
      var b = el("button", "opcao", texto);
      b.type = "button";
      b.setAttribute("aria-pressed", String(respostas[i] === n));
      b.addEventListener("click", function () { respostas[i] = n; mostrar(i + 1, true); });
      opcoes.append(b);
    });
    campo.append(titulo, el("p", "passo", "Pergunta " + (i + 1) + " de " + PERGUNTAS.length), opcoes);
    if (i > 0) campo.append(botaoVoltar("Voltar", function () { mostrar(i - 1, true); }));
    return campo;
  }

  function resultado() {
    var caixa = el("div", "resultado");
    var plano = PLANOS[respostas[0]];
    var titulo = el("h3", "", "Prato servido: " + plano.toLowerCase());
    titulo.tabIndex = -1;
    var mensagem = "Olá, Marina! Respondi as perguntas do site.\n" +
      PERGUNTAS.map(function (p, i) { return p.texto + " " + p.opcoes[respostas[i]]; }).join("\n") +
      "\nQuero marcar a primeira consulta. (página de demonstração)";
    var enviar = el("a", "botao", "Mandar minhas respostas no WhatsApp");
    enviar.href = "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(mensagem);
    enviar.target = "_blank";
    enviar.rel = "noopener";
    var enviado = el("p", "enviado");
    enviado.setAttribute("role", "status");
    enviar.addEventListener("click", function () { enviado.textContent = "Suas respostas estão na conversa que abriu. Falta só apertar enviar por lá."; });
    caixa.append(titulo,
      el("p", "", ALMOCO[respostas[1]] + " " + LUGAR[respostas[2]]),
      el("p", "", "Isto é só um ponto de partida: quem define o acompanhamento é a nutricionista, na consulta."),
      enviar, enviado, botaoVoltar("Responder de novo", function () { respostas = []; mostrar(0, true); }));
    return caixa;
  }

  mostrar(0, false);
})();
