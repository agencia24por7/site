(function () {
  const figura = document.querySelector('.crescimento');
  if (!figura) return;

  const NS = 'http://www.w3.org/2000/svg';
  const BASE = 96;
  const ESCALA = 0.82;
  const META = 60;
  const INICIO_X = 24;
  const UNIDADES_POR_PX = 1.2;
  const DURACAO = 7000;
  const PAUSA = 2600;

  const MODELOS = {
    anuncios: { alturas: [56, 42, 31, 23, 17, 14, 12, 11, 10, 10, 10, 10], verba: [0] },
    comunidade: { alturas: [8, 12, 16, 20, 25, 30, 35, 40, 45, 50, 55, 60], verba: [], duracao: 9500 },
    juntos: { alturas: [12, 16, 21, 27, 34, 42, 51, 61, 72, 84, 94, 108], verba: [0, 4, 8], terminaSubindo: true },
  };

  function criar(tag, atributos, pai) {
    const el = document.createElementNS(NS, tag);
    Object.entries(atributos).forEach(([k, v]) => el.setAttribute(k, v));
    if (pai) pai.appendChild(el);
    return el;
  }

  function montar(svg, modelo) {
    const { alturas, verba } = modelo;
    const escala = svg.clientWidth < 600 ? UNIDADES_POR_PX * 1.35 : UNIDADES_POR_PX;
    const LARGURA = Math.round(Math.max(300, svg.clientWidth) * escala);
    const FIM_X = LARGURA - INICIO_X;
    svg.setAttribute('viewBox', `0 0 ${LARGURA} 120`);
    svg.replaceChildren();
    const passo = (FIM_X - INICIO_X) / alturas.length;
    const yMeta = BASE - META * ESCALA;
    criar('line', { class: 'crescimento__meta', x1: 0, x2: LARGURA, y1: yMeta, y2: yMeta }, svg);
    const rotulo = criar('text', { class: 'crescimento__texto crescimento__meta-rotulo', x: 0, y: yMeta - 8 }, svg);
    rotulo.textContent = 'meta';
    criar('line', { class: 'crescimento__base', x1: 0, x2: LARGURA, y1: BASE, y2: BASE }, svg);

    let d = `M ${INICIO_X} ${BASE}`;
    alturas.forEach((h, i) => {
      const x = INICIO_X + i * passo;
      if (modelo.terminaSubindo && i === alturas.length - 1) {
        d += ` Q ${x + passo * 0.15} ${BASE - h * ESCALA * 0.7} ${x + passo} ${BASE - h * ESCALA}`;
        return;
      }
      d += ` Q ${x + passo / 2} ${BASE - 2 * h * ESCALA} ${x + passo} ${BASE}`;
    });
    const caminho = criar('path', { class: 'crescimento__arco', d }, svg);

    const marcas = verba.map((i) => {
      const t = criar('text', { class: 'crescimento__texto crescimento__verba', x: INICIO_X + i * passo, y: BASE + 19 }, svg);
      t.textContent = '+ R$';
      return { el: t, fracao: i / alturas.length };
    });

    const primeiraAcima = alturas.findIndex((h) => h > META);
    let bandeira = null;
    if (primeiraAcima >= 0) {
      const x = INICIO_X + (primeiraAcima + 0.5) * passo;
      const y = BASE - alturas[primeiraAcima] * ESCALA;
      bandeira = criar('g', { class: 'crescimento__bandeira', transform: `translate(${x} ${y - 6})` }, svg);
      criar('line', { x1: 0, y1: 0, x2: 0, y2: -22 }, bandeira);
      criar('path', { d: 'M 0 -22 L 14 -17 L 0 -12 Z' }, bandeira);
    }

    const bola = criar('circle', { class: 'crescimento__bola', r: 7, cx: INICIO_X, cy: BASE }, svg);
    const total = caminho.getTotalLength();
    caminho.style.strokeDasharray = `${total}`;

    return {
      duracao: modelo.duracao || DURACAO,
      desenhar(p) {
        caminho.style.strokeDashoffset = `${total * (1 - p)}`;
        const ponto = caminho.getPointAtLength(total * p);
        bola.setAttribute('cx', ponto.x);
        bola.setAttribute('cy', ponto.y);
        marcas.forEach((m) => m.el.classList.toggle('visivel', p >= m.fracao));
        if (bandeira) bandeira.classList.toggle('visivel', p >= (primeiraAcima + 0.5) / alturas.length);
      },
    };
  }

  const faixas = [...figura.querySelectorAll('.crescimento__faixa')].filter((faixa) => MODELOS[faixa.dataset.modelo]);
  let graficos = [];
  let ultimoP = 0;
  function construir() {
    graficos = faixas.map((faixa) => montar(faixa.querySelector('svg'), MODELOS[faixa.dataset.modelo]));
    graficos.forEach((g) => g.desenhar(ultimoP));
  }
  construir();
  let espera = null;
  let larguraAnterior = figura.clientWidth;
  window.addEventListener('resize', () => {
    window.clearTimeout(espera);
    espera = window.setTimeout(() => {
      if (figura.clientWidth === larguraAnterior) return;
      larguraAnterior = figura.clientWidth;
      construir();
    }, 200);
  });

  const desenharTodos = (p) => { ultimoP = p; graficos.forEach((g) => g.desenhar(p)); };
  const maiorDuracao = () => Math.max(...graficos.map((g) => g.duracao));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    desenharTodos(1);
    return;
  }

  let inicio = null;
  let quadro = null;
  let visivel = false;
  const suavizar = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  function animar(agora) {
    if (inicio === null) inicio = agora;
    const decorrido = agora - inicio;
    if (decorrido > maiorDuracao() + PAUSA) {
      inicio = agora;
      desenharTodos(0);
    } else {
      graficos.forEach((g) => g.desenhar(suavizar(Math.min(1, decorrido / g.duracao))));
    }
    quadro = visivel ? window.requestAnimationFrame(animar) : null;
  }

  desenharTodos(0);
  new IntersectionObserver((entradas) => {
    visivel = entradas[0].isIntersecting;
    if (visivel && quadro === null) quadro = window.requestAnimationFrame(animar);
  }, { rootMargin: '0px 0px 25% 0px' }).observe(figura);
})();
