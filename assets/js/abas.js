(function () {
  const pq = document.querySelector('.pq2');
  const abas = document.querySelector('.pq2__abas');
  const indicador = document.querySelector('.pq2__indicador');
  if (!pq || !abas || !indicador) return;

  function mover() {
    const ativo = abas.querySelector('[aria-selected="true"]');
    if (!ativo) return;
    const caixa = abas.getBoundingClientRect();
    const alvo = ativo.getBoundingClientRect();
    const esquerda = alvo.left - caixa.left + abas.scrollLeft - abas.clientLeft;
    indicador.style.width = `${alvo.width}px`;
    indicador.style.transform = `translateX(${esquerda}px)`;
    const fora = esquerda < abas.scrollLeft || esquerda + alvo.width > abas.scrollLeft + abas.clientWidth;
    if (fora) abas.scrollTo({ left: esquerda - 16, behavior: 'smooth' });
  }

  function marcarBordas() {
    const fim = abas.scrollLeft + abas.clientWidth >= abas.scrollWidth - 4;
    abas.classList.toggle('pq2__abas--mais', !fim);
    abas.classList.toggle('pq2__abas--voltar', abas.scrollLeft > 4);
  }

  pq.addEventListener('pq:troca', mover);
  abas.addEventListener('scroll', marcarBordas, { passive: true });
  window.addEventListener('resize', marcarBordas);
  marcarBordas();
  window.addEventListener('resize', mover);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(mover);
  mover();
  abas.classList.add('pq2__abas--pronto');
})();

(function () {
  const fluxo = document.querySelector('.fluxo');
  const detalhes = document.querySelector('.fluxo__detalhes');
  if (!fluxo || !detalhes) return;
  const botoes = [...fluxo.querySelectorAll('.fluxo__abrir')];
  const passos = botoes.map((b) => b.closest('.fluxo__passo'));
  const paineis = botoes.map((b) => document.getElementById(b.getAttribute('aria-controls')));

  let aberto = -1;

  function abrir(n) {
    aberto = n;
    botoes.forEach((b, k) => b.setAttribute('aria-expanded', k === n ? 'true' : 'false'));
    passos.forEach((p, k) => p.classList.toggle('fluxo__passo--ativo', k === n));
    paineis.forEach((p, k) => { p.classList.toggle('ativo', k === n); p.inert = k !== n; });
    detalhes.classList.toggle('fluxo__detalhes--aberto', n >= 0);
  }

  botoes.forEach((b, k) => b.addEventListener('click', () => abrir(aberto === k ? -1 : k)));
  fluxo.classList.add('fluxo--interativo');
  detalhes.classList.add('fluxo__detalhes--interativo');
  abrir(-1);
})();

(function () {
  const diagrama = document.querySelector('.trilha');
  const frentes = [...document.querySelectorAll('.frente[data-frente]')];
  if (!diagrama || !frentes.length) return;
  const marcar = (n) => { if (n) diagrama.dataset.ativo = n; else delete diagrama.dataset.ativo; };
  frentes.forEach((f) => {
    f.addEventListener('mouseenter', () => marcar(f.dataset.frente));
    f.addEventListener('focusin', () => marcar(f.dataset.frente));
    f.addEventListener('mouseleave', () => marcar(null));
  });
})();

(function () {
  const trilha = document.querySelector('.trilha');
  const ponto = trilha && trilha.querySelector('.trilha__ponto');
  if (!trilha || !ponto || !window.CSS || !CSS.supports('offset-path', 'path("M 0 0 H 1")')) return;
  const RAIO = 16;
  const FOLGA_BASE = 24;

  function tracar() {
    if (window.innerWidth < 1024) { trilha.classList.remove('trilha--viva'); return; }
    const caixa = trilha.getBoundingClientRect();
    const etapas = trilha.querySelectorAll('.trilha__etapa a');
    const primeira = etapas[0].getBoundingClientRect();
    const ultima = etapas[etapas.length - 1].getBoundingClientRect();
    const x1 = primeira.left + primeira.width / 2 - caixa.left;
    const x4 = ultima.left + ultima.width / 2 - caixa.left;
    const yTopo = primeira.top + primeira.height / 2 - caixa.top;
    const yBase = caixa.height - FOLGA_BASE;
    trilha.style.setProperty('--u-esq', `${x1}px`);
    trilha.style.setProperty('--u-dir', `${caixa.width - x4}px`);
    const caminho = `M ${x1} ${yTopo} H ${x4} V ${yBase - RAIO} Q ${x4} ${yBase} ${x4 - RAIO} ${yBase} H ${x1 + RAIO} Q ${x1} ${yBase} ${x1} ${yBase - RAIO} Z`;
    ponto.style.offsetPath = `path("${caminho}")`;
    trilha.classList.add('trilha--viva');
  }

  window.addEventListener('resize', tracar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(tracar);
  tracar();
})();

(function () {
  const lista = document.querySelector('.solucoes');
  if (!lista) return;
  const itens = [...lista.querySelectorAll('.solucao')];
  const botoes = itens.map((item) => item.querySelector('.solucao__cabeca'));
  if (botoes.some((b) => !b)) return;

  function alternar(n) {
    const abrir = botoes[n].getAttribute('aria-expanded') !== 'true';
    itens.forEach((item, k) => {
      const aberto = abrir && k === n;
      item.classList.toggle('solucao--aberta', aberto);
      botoes[k].setAttribute('aria-expanded', aberto ? 'true' : 'false');
      item.querySelector('.solucao__detalhe').inert = !aberto;
    });
  }

  botoes.forEach((b, k) => b.addEventListener('click', () => alternar(k)));
  itens.forEach((item) => { item.querySelector('.solucao__detalhe').inert = true; });
  lista.classList.add('solucoes--interativa');
})();
