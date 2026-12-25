// Demonstração: os botões abrem o WhatsApp do Nickolas.
const WHATS = "5511910465371";
const linkWhats = (texto) => `https://wa.me/${WHATS}?text=${encodeURIComponent(`${texto} (página de demonstração)`)}`;

document.querySelectorAll("[data-whats]").forEach((a) => {
  a.href = linkWhats(a.dataset.whats);
  a.target = "_blank";
  a.rel = "noopener";
});

// Hodometro: cada digito vira uma fita de 0 a 9 que gira ate o valor.
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hodometros = document.querySelectorAll("[data-odo]");

hodometros.forEach((dd) => {
  const valor = dd.dataset.odo;
  dd.setAttribute("aria-label", valor);
  dd.textContent = "";
  [...valor].forEach((ch) => {
    if (!/\d/.test(ch)) {
      const sep = document.createElement("span");
      sep.className = "odo-sep";
      sep.setAttribute("aria-hidden", "true");
      sep.textContent = ch;
      dd.append(sep);
      return;
    }
    const col = document.createElement("span");
    col.className = "odo-col";
    col.setAttribute("aria-hidden", "true");
    const fita = document.createElement("span");
    fita.className = "odo-fita";
    for (let n = 0; n <= 9; n++) {
      const d = document.createElement("span");
      d.textContent = n;
      fita.append(d);
    }
    fita.dataset.alvo = ch;
    col.append(fita);
    dd.append(col);
  });
});

const girar = (dd) => {
  dd.querySelectorAll(".odo-fita").forEach((fita, i) => {
    fita.style.transitionDelay = `${i * 90}ms`;
    fita.style.transform = `translateY(-${Number(fita.dataset.alvo)}em)`;
  });
};

if (semMovimento || !("IntersectionObserver" in window)) {
  hodometros.forEach(girar);
} else {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        girar(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.6 });
  hodometros.forEach((dd) => obs.observe(dd));
}

// Painel: luz escolhida mostra se da pra rodar.
const LUZES = {
  motor: {
    nome: "Injeção eletrônica",
    nivel: "semana", veredito: "Dá pra rodar com calma",
    texto: "Luz fixa: o computador do carro achou uma falha, como vela, bobina ou sensor. Venha nesta semana pro scanner. Se ela estiver piscando, diminua a velocidade e venha hoje: pode estragar o catalisador.",
  },
  oleo: {
    nome: "Pressão do óleo",
    nivel: "parar", veredito: "Pare assim que for seguro",
    texto: "O motor está sem pressão de óleo. Desligue o carro e não ande mais com ele: em poucos minutos o motor pode fundir. Chame a gente que vamos até você.",
  },
  bateria: {
    nome: "Bateria e carga",
    nivel: "semana", veredito: "Venha hoje, direto pra cá",
    texto: "O alternador parou de carregar a bateria. O carro anda com a carga que sobrou, às vezes menos de uma hora. Desligue o rádio e o ar e venha sem parar no caminho.",
  },
  temperatura: {
    nome: "Temperatura do motor",
    nivel: "parar", veredito: "Pare e desligue o motor",
    texto: "O motor está esquentando demais. Pare num lugar seguro e espere esfriar. Não abra o reservatório de água quente: ele está sob pressão e pode queimar.",
  },
  freio: {
    nome: "Sistema de freio",
    nivel: "parar", veredito: "Confira antes de sair",
    texto: "Primeiro veja se o freio de mão está puxado. Se ele estiver solto e a luz continuar acesa, o fluido de freio pode estar baixo. Não rode assim: chame a gente.",
  },
  pneu: {
    nome: "Pressão dos pneus",
    nivel: "olho", veredito: "Pode rodar até o posto",
    texto: "Um dos pneus está mais vazio que os outros. Calibre no próximo posto. Se a luz voltar em poucos dias, pode ser um furo lento, e o reparo é rápido.",
  },
};

const botoesLuz = document.querySelectorAll(".luz");
const vazia = document.querySelector("[data-vazia]");
const cheia = document.querySelector("[data-cheia]");
const campoVeredito = document.querySelector("[data-veredito]");
const campoNome = document.querySelector("[data-nome]");
const campoTexto = document.querySelector("[data-texto]");
const botaoLuz = document.querySelector("[data-whats-luz]");

botoesLuz.forEach((botao) => {
  botao.addEventListener("click", () => {
    const luz = LUZES[botao.dataset.luz];
    if (!luz) return;
    botoesLuz.forEach((b) => b.setAttribute("aria-pressed", String(b === botao)));
    campoVeredito.textContent = luz.veredito;
    campoVeredito.dataset.nivel = luz.nivel;
    campoNome.textContent = luz.nome;
    campoTexto.textContent = luz.texto;
    botaoLuz.href = linkWhats(`Oi! Acendeu a luz de ${luz.nome.toLowerCase()} no painel do meu carro. Vou mandar a foto.`);
    botaoLuz.target = "_blank";
    botaoLuz.rel = "noopener";
    vazia.hidden = true;
    cheia.hidden = false;
    // reinicia a animacao de entrada da leitura
    cheia.style.animation = "none";
    void cheia.offsetWidth;
    cheia.style.animation = "";
  });
});
