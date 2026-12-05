// Sem JavaScript a página funciona: os botões abrem o WhatsApp sem texto e o celular mostra o salão.
(function () {
  var NUMERO = "5511910465371";
  function linkWhats(texto) { return "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(texto); }

  document.querySelectorAll("[data-whats]").forEach(function (a) {
    a.href = linkWhats(a.dataset.whats);
    a.target = "_blank";
    a.rel = "noopener";
  });

  // "Cada negócio pede uma página diferente": o nicho escolhido troca a lista e o visual do celular.
  var NEGOCIOS = {
    salao: {
      titulo: "Salão de beleza", nome: "um salão de beleza",
      mini: "Seu cabelo do jeito que você imaginou.", ferramenta: "Prévia da cor",
      itens: ["Agenda em poucos toques, com a mensagem pronta no WhatsApp", "Prévia da cor antes de sentar na cadeira", "Serviços com preço e tempo à vista", "Plano mensal de escova e tratamento"]
    },
    oficina: {
      titulo: "Oficina mecânica", nome: "uma oficina mecânica",
      mini: "Você vê a peça antes da troca.", ferramenta: "Luz no painel",
      itens: ["Painel com as luzes de alerta: o cliente toca e vê se dá pra rodar", "Foto de cada peça conferida, mandada no WhatsApp", "Preço de partida dos serviços mais pedidos", "Busca do carro em casa, agendada pelo site"]
    },
    confeitaria: {
      titulo: "Confeitaria", nome: "uma confeitaria",
      mini: "Encomende o bolo do seu jeito.", ferramenta: "Monte seu bolo",
      itens: ["Cardápio com fotos e preço por quilo", "Monte o bolo (massa, recheio, tamanho) e mande o pedido", "Datas que ainda têm vaga pra encomenda", "Retirada ou entrega, com o endereço no mapa"]
    },
    nutricionista: {
      titulo: "Nutricionista", nome: "um consultório de nutrição",
      mini: "Comer bem sem dieta da moda.", ferramenta: "Qual plano é pra você",
      itens: ["Teste rápido que indica o tipo de acompanhamento", "Consulta presencial ou online, com agenda", "Depoimentos de pacientes com o antes e depois", "Perguntas que todo mundo faz antes da 1ª consulta"]
    },
    dentista: {
      titulo: "Dentista", nome: "um consultório odontológico",
      mini: "Sorrir sem medo da cadeira.", ferramenta: "Qual tratamento",
      itens: ["Página clara e calma, sem susto", "Guia de tratamentos: o que é, quanto tempo leva", "Convênios aceitos e formas de pagamento", "Horário de emergência em destaque"]
    },
    academia: {
      titulo: "Academia", nome: "uma academia",
      mini: "Treine bem. Volte amanhã.", ferramenta: "Monte seu plano",
      itens: ["Aula grátis marcada direto pelo WhatsApp", "Planos lado a lado, com o preço por mês", "Grade de aulas por dia e horário", "Fotos da estrutura e dos professores"]
    }
  };

  var chips = document.querySelectorAll(".chip");
  var tela = document.querySelector(".celular__tela");
  var leitura = document.querySelector(".negocio__leitura");
  if (!chips.length || !tela || !leitura) return;
  var campo = function (raiz, nome) { return raiz.querySelector('[data-campo="' + nome + '"]'); };

  function mostrar(chave) {
    var n = NEGOCIOS[chave];
    if (!n) return;
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.negocio === chave)); });
    tela.dataset.tema = chave;
    campo(tela, "mini").textContent = n.mini;
    campo(tela, "ferramenta").textContent = n.ferramenta;
    campo(leitura, "titulo").textContent = n.titulo;
    var lista = campo(leitura, "itens");
    lista.textContent = "";
    n.itens.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; lista.append(li); });
    var botao = campo(leitura, "botao");
    botao.href = linkWhats("Olá Nickolas! Tenho " + n.nome + " e quero uma página assim.");
    botao.target = "_blank";
    botao.rel = "noopener";
    leitura.classList.remove("troca");
    void leitura.offsetWidth;
    leitura.classList.add("troca");
  }

  chips.forEach(function (c) { c.addEventListener("click", function () { mostrar(c.dataset.negocio); }); });
  mostrar("salao");
  leitura.classList.remove("troca");
})();
