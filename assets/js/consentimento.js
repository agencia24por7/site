(function () {
  const CHAVE = 'a247-consentimento';
  const VERSAO = 1;
  const VALIDADE_MS = 365 * 24 * 60 * 60 * 1000;
  const ID_GA4 = 'G-HCG53EWM1E';
  const ID_ADS = 'AW-18456597202';
  const ID_PIXEL = '1842425873858751';
  const URL_RD = 'https://d335luupugsy2.cloudfront.net/js/loader-scripts/b0f17603-1ff4-4a81-a38c-b41a90aba0b5-loader.js';
  const COOKIES_ANALYTICS = [/^_ga(_.*)?$/, /^_gid$/, /^_gat.*$/];
  const COOKIES_MARKETING = [/^_gcl_.*$/, /^_fbp$/, /^_fbc$/, /^_rdtrk$/, /^__trf\.src$/, /^rdtrk.*$/, /^_gac_.*$/];

  function escolhaVazia() {
    return { analytics: false, marketing: false };
  }

  function lerEscolha(bruto, agora) {
    if (!bruto) return null;
    let dado;
    try { dado = JSON.parse(bruto); } catch { return null; }
    if (!dado || dado.v !== VERSAO) return null;
    const quando = Date.parse(dado.data);
    if (Number.isNaN(quando)) return null;
    if (agora - quando > VALIDADE_MS || quando > agora + 60000) return null;
    return { analytics: dado.analytics === true, marketing: dado.marketing === true };
  }

  function serializarEscolha(escolha, agora) {
    return JSON.stringify({
      v: VERSAO,
      data: new Date(agora).toISOString(),
      analytics: escolha.analytics === true,
      marketing: escolha.marketing === true
    });
  }

  function estadoParaConsentMode(escolha) {
    const analytics = escolha && escolha.analytics ? 'granted' : 'denied';
    const marketing = escolha && escolha.marketing ? 'granted' : 'denied';
    return {
      analytics_storage: analytics,
      ad_storage: marketing,
      ad_user_data: marketing,
      ad_personalization: marketing
    };
  }

  function cookiesParaApagar(nomes, escolha) {
    return nomes.filter(function (nome) {
      const doAnalytics = COOKIES_ANALYTICS.some(function (re) { return re.test(nome); });
      const doMarketing = COOKIES_MARKETING.some(function (re) { return re.test(nome); });
      if (doAnalytics && !escolha.analytics) return true;
      if (doMarketing && !escolha.marketing) return true;
      return false;
    });
  }

  const logica = {
    CHAVE: CHAVE,
    VERSAO: VERSAO,
    VALIDADE_MS: VALIDADE_MS,
    lerEscolha: lerEscolha,
    serializarEscolha: serializarEscolha,
    estadoParaConsentMode: estadoParaConsentMode,
    cookiesParaApagar: cookiesParaApagar
  };

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    globalThis.a247ConsentimentoLogica = logica;
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  function lerArmazenado() {
    try { return lerEscolha(localStorage.getItem(CHAVE), Date.now()); } catch { return null; }
  }

  function gravarArmazenado(escolha) {
    try { localStorage.setItem(CHAVE, serializarEscolha(escolha, Date.now())); } catch { return; }
  }

  let escolhaAtual = lerArmazenado();
  const carregado = { gtag: false, ga4: false, ads: false, meta: false, rd: false };

  window.gtag('consent', 'default', Object.assign({ wait_for_update: 500 }, estadoParaConsentMode(null)));
  window.gtag('js', new Date());
  if (escolhaAtual) window.gtag('consent', 'update', estadoParaConsentMode(escolhaAtual));

  function injetarScript(src) {
    const el = document.createElement('script');
    el.src = src;
    el.async = true;
    document.head.appendChild(el);
  }

  function carregarGtag() {
    if (carregado.gtag) return;
    carregado.gtag = true;
    injetarScript('https://www.googletagmanager.com/gtag/js?id=' + ID_GA4);
  }

  function iniciarMeta() {
    if (carregado.meta) return;
    carregado.meta = true;
    if (!window.fbq) {
      const n = function () {
        if (n.callMethod) n.callMethod.apply(n, arguments); else n.queue.push(arguments);
      };
      window.fbq = n;
      if (!window._fbq) window._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
    }
    injetarScript('https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', ID_PIXEL);
    window.fbq('track', 'PageView');
  }

  function iniciarRd() {
    if (carregado.rd) return;
    carregado.rd = true;
    injetarScript(URL_RD);
  }

  function aplicarTrackers(escolha) {
    if (escolha.analytics || escolha.marketing) carregarGtag();
    if (escolha.analytics && !carregado.ga4) {
      carregado.ga4 = true;
      window.gtag('config', ID_GA4);
    }
    if (escolha.marketing && !carregado.ads) {
      carregado.ads = true;
      window.gtag('config', ID_ADS);
    }
    if (escolha.marketing) {
      iniciarMeta();
      iniciarRd();
    }
  }

  function agendarCarregamento() {
    let feito = false;
    function rodar() {
      if (feito) return;
      feito = true;
      if (escolhaAtual) aplicarTrackers(escolhaAtual);
    }
    ['pointerdown', 'keydown', 'scroll'].forEach(function (nome) {
      window.addEventListener(nome, rodar, { once: true, passive: true });
    });
    window.addEventListener('load', function () {
      if ('requestIdleCallback' in window) window.requestIdleCallback(rodar, { timeout: 2000 });
      else setTimeout(rodar, 2000);
    });
  }

  function apagarCookies(escolha) {
    const nomes = document.cookie.split(';').map(function (par) { return par.split('=')[0].trim(); }).filter(Boolean);
    const hostParts = location.hostname.split('.');
    const dominios = ['', location.hostname];
    for (let i = 1; i < hostParts.length - 1; i += 1) dominios.push('.' + hostParts.slice(i).join('.'));
    cookiesParaApagar(nomes, escolha).forEach(function (nome) {
      dominios.forEach(function (dominio) {
        const base = nome + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        document.cookie = dominio ? base + '; domain=' + dominio : base;
      });
    });
  }

  function permite(categoria) {
    return Boolean(escolhaAtual && escolhaAtual[categoria]);
  }

  const emitir = function (nome, detalhe) {
    document.dispatchEvent(new CustomEvent(nome, { detail: detalhe }));
  };

  let banner = null;
  let gatilhoDeFoco = null;
  let modoPreferencias = false;

  function criarElemento(tag, atributos, filhos) {
    const el = document.createElement(tag);
    Object.keys(atributos || {}).forEach(function (chave) {
      if (chave === 'texto') el.textContent = atributos[chave];
      else el.setAttribute(chave, atributos[chave]);
    });
    (filhos || []).forEach(function (filho) { el.appendChild(filho); });
    return el;
  }

  function criarInterruptor(id, titulo, descricao, marcado) {
    const input = criarElemento('input', { type: 'checkbox', id: id, class: 'a247-cookies__check' });
    input.checked = marcado;
    const rotulo = criarElemento('label', { for: id, class: 'a247-cookies__rotulo' }, [
      criarElemento('span', { class: 'a247-cookies__rotulo-titulo', texto: titulo }),
      criarElemento('span', { class: 'a247-cookies__rotulo-desc', texto: descricao })
    ]);
    return criarElemento('div', { class: 'a247-cookies__opcao' }, [input, rotulo]);
  }

  function criarCategoria(nome, selo, descricao) {
    const cabecalho = criarElemento('span', { class: 'a247-cookies__cat-topo' }, [
      criarElemento('strong', { class: 'a247-cookies__cat-nome', texto: nome }),
      criarElemento('span', { class: 'a247-cookies__selo', texto: selo })
    ]);
    return criarElemento('li', { class: 'a247-cookies__cat' }, [
      cabecalho,
      criarElemento('span', { class: 'a247-cookies__cat-desc', texto: descricao })
    ]);
  }

  function criarDetalhe(resumo, filhos) {
    return criarElemento('details', { class: 'a247-cookies__detalhe' }, [
      criarElemento('summary', { class: 'a247-cookies__resumo', texto: resumo })
    ].concat(filhos));
  }

  function criarParagrafo(partes) {
    return criarElemento('p', { class: 'a247-cookies__detalhe-texto' }, partes.map(function (parte) {
      return typeof parte === 'string' ? document.createTextNode(parte) : parte;
    }));
  }

  function montarBanner() {
    const titulo = criarElemento('h2', { id: 'a247-cookies-titulo', class: 'a247-cookies__titulo', texto: 'Sua privacidade, sua escolha' });
    const link = criarElemento('a', { href: '/privacidade#cookies', class: 'a247-cookies__link', texto: 'Política de Privacidade' });
    const texto = criarElemento('p', { id: 'a247-cookies-texto', class: 'a247-cookies__texto' }, [
      document.createTextNode('Cookies são pequenos arquivos que o navegador guarda quando você visita um site. Usamos cookies para lembrar a sua escolha, entender como o site é usado e medir a eficácia dos nossos anúncios. Sem a sua permissão, só os essenciais ficam ativos. Detalhes na '),
      link,
      document.createTextNode('.')
    ]);

    const categorias = criarElemento('ul', { class: 'a247-cookies__categorias', id: 'a247-cookies-categorias', 'aria-label': 'Categorias de cookies' }, [
      criarCategoria('Essenciais', 'Sempre ativos', 'Lembram a sua escolha e mantêm o site funcionando. Não rastreiam você.'),
      criarCategoria('Medição', 'Opcional', 'Google Analytics: ajuda a entender as visitas de forma agregada.'),
      criarCategoria('Marketing', 'Opcional', 'Google Ads e Meta Pixel medem anúncios e conversões. O RD Station entra em ação quando você preenche um formulário.')
    ]);

    const linkPrivacidade = criarElemento('a', { href: '/privacidade#cookies', class: 'a247-cookies__link', texto: 'Política de Privacidade' });
    const detalhes = criarElemento('div', { class: 'a247-cookies__detalhes', id: 'a247-cookies-detalhes' }, [
      criarDetalhe('Por quanto tempo a escolha fica salva', [
        criarParagrafo(['A sua escolha fica salva no seu navegador por 12 meses. Depois disso, perguntamos de novo.'])
      ]),
      criarDetalhe('Como mudar a escolha depois', [
        criarParagrafo(['Use o link “Preferências de cookies” no rodapé de qualquer página. Se você retirar um consentimento, os cookies correspondentes são apagados. Veja mais na ', linkPrivacidade, '.'])
      ])
    ]);

    const preferencias = criarElemento('div', { class: 'a247-cookies__preferencias', id: 'a247-cookies-preferencias', hidden: '' }, [
      criarElemento('p', { class: 'a247-cookies__essencial', texto: 'Essenciais (sempre ativos): lembram a sua escolha e o funcionamento do site no seu navegador, sem rastrear você.' }),
      criarInterruptor('a247-cookies-analytics', 'Análise de visitas', 'Google Analytics: mostra como o site é usado, de forma agregada, para melhorarmos as páginas.', Boolean(escolhaAtual && escolhaAtual.analytics)),
      criarInterruptor('a247-cookies-marketing', 'Marketing e anúncios', 'Google Ads e Meta Pixel: medem anúncios e conversões. RD Station: relaciona o contato ao anúncio de origem quando você preenche um formulário.', Boolean(escolhaAtual && escolhaAtual.marketing))
    ]);

    const aceitar = criarElemento('button', { type: 'button', class: 'a247-cookies__btn s-btn s-btn--contorno', 'data-acao': 'aceitar', texto: 'Aceitar todos' });
    const recusar = criarElemento('button', { type: 'button', class: 'a247-cookies__btn s-btn s-btn--contorno', 'data-acao': 'recusar', texto: 'Recusar' });
    const ajustar = criarElemento('button', { type: 'button', class: 'a247-cookies__btn s-btn s-btn--contorno', 'data-acao': 'preferencias', 'aria-expanded': 'false', 'aria-controls': 'a247-cookies-preferencias', texto: 'Preferências' });
    const salvar = criarElemento('button', { type: 'button', class: 'a247-cookies__btn a247-cookies__btn--salvar s-btn s-btn--primario', 'data-acao': 'salvar', hidden: '', texto: 'Salvar preferências' });
    const acoes = criarElemento('div', { class: 'a247-cookies__acoes' }, [aceitar, recusar, ajustar, salvar]);

    const corpo = criarElemento('div', { class: 'a247-cookies__corpo' }, [titulo, texto, categorias, detalhes, preferencias]);

    const el = criarElemento('section', {
      class: 'a247-cookies',
      role: 'dialog',
      'aria-modal': 'false',
      'aria-labelledby': 'a247-cookies-titulo',
      'aria-describedby': 'a247-cookies-texto',
      tabindex: '-1'
    }, [corpo, acoes]);

    el.addEventListener('click', function (ev) {
      const botao = ev.target.closest('button[data-acao]');
      if (!botao) return;
      tratarAcao(botao.getAttribute('data-acao'));
    });
    el.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      if (modoPreferencias) {
        ev.preventDefault();
        alternarPreferencias(false);
        banner.querySelector('[data-acao="preferencias"]').focus();
        return;
      }
      if (escolhaAtual) { ev.preventDefault(); fecharBanner(); }
    });
    return el;
  }

  function alternarPreferencias(abrir) {
    modoPreferencias = abrir;
    banner.querySelector('.a247-cookies__preferencias').hidden = !abrir;
    banner.querySelector('.a247-cookies__categorias').hidden = abrir;
    banner.querySelector('.a247-cookies__detalhes').hidden = abrir;
    banner.querySelector('[data-acao="salvar"]').hidden = !abrir;
    banner.querySelector('[data-acao="preferencias"]').setAttribute('aria-expanded', String(abrir));
    publicarAltura();
  }

  function publicarAltura() {
    const altura = banner && !banner.hidden ? Math.ceil(banner.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--a247-banner-altura', altura + 'px');
  }

  function abrirBanner() {
    if (!banner) {
      banner = montarBanner();
      document.body.appendChild(banner);
      window.addEventListener('resize', publicarAltura);
    }
    gatilhoDeFoco = document.activeElement;
    banner.querySelector('#a247-cookies-analytics').checked = Boolean(escolhaAtual && escolhaAtual.analytics);
    banner.querySelector('#a247-cookies-marketing').checked = Boolean(escolhaAtual && escolhaAtual.marketing);
    banner.hidden = false;
    alternarPreferencias(false);
    document.documentElement.classList.add('a247-banner-aberto');
    publicarAltura();
    emitir('a247:banner', { aberto: true });
    banner.focus({ preventScroll: true });
  }

  function fecharBanner() {
    if (!banner) return;
    banner.hidden = true;
    document.documentElement.classList.remove('a247-banner-aberto');
    publicarAltura();
    emitir('a247:banner', { aberto: false });
    const alvo = gatilhoDeFoco;
    gatilhoDeFoco = null;
    if (alvo && document.contains(alvo) && typeof alvo.focus === 'function') alvo.focus({ preventScroll: true });
  }

  function aplicarEscolha(nova) {
    const anterior = escolhaAtual || escolhaVazia();
    const revogou = (anterior.analytics && !nova.analytics) || (anterior.marketing && !nova.marketing);
    escolhaAtual = nova;
    gravarArmazenado(nova);
    window.gtag('consent', 'update', estadoParaConsentMode(nova));
    if (carregado.meta && window.fbq && !nova.marketing) window.fbq('consent', 'revoke');
    apagarCookies(nova);
    emitir('a247:consentimento', { analytics: nova.analytics, marketing: nova.marketing });
    if (revogou && (carregado.gtag || carregado.meta || carregado.rd)) {
      gatilhoDeFoco = null;
      fecharBanner();
      location.reload();
      return;
    }
    aplicarTrackers(nova);
    fecharBanner();
  }

  function tratarAcao(acao) {
    if (acao === 'aceitar') aplicarEscolha({ analytics: true, marketing: true });
    else if (acao === 'recusar') aplicarEscolha({ analytics: false, marketing: false });
    else if (acao === 'preferencias') alternarPreferencias(!modoPreferencias);
    else if (acao === 'salvar') {
      aplicarEscolha({
        analytics: banner.querySelector('#a247-cookies-analytics').checked,
        marketing: banner.querySelector('#a247-cookies-marketing').checked
      });
    }
  }

  function ligarGatilhos() {
    document.addEventListener('click', function (ev) {
      const gatilho = ev.target.closest('[data-a247-preferencias]');
      if (!gatilho) return;
      ev.preventDefault();
      abrirBanner();
      alternarPreferencias(true);
    });
  }

  function iniciar() {
    ligarGatilhos();
    if (!escolhaAtual) abrirBanner();
  }

  window.a247Consentimento = {
    permite: permite,
    bannerAberto: function () { return Boolean(banner && !banner.hidden); },
    abrirPreferencias: function () { abrirBanner(); alternarPreferencias(true); },
    escolha: function () { return escolhaAtual ? { analytics: escolhaAtual.analytics, marketing: escolhaAtual.marketing } : null; }
  };

  if (escolhaAtual) agendarCarregamento();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}());
