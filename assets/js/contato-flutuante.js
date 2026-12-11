(function () {
  const NUMERO_WHATSAPP = '5581992944339';
  const ENDPOINT = 'https://us-central1-agencia-24-7.cloudfunctions.net/submitLead';
  const CHAVE_SESSAO = 'a247-painel-visto';
  const CHAVE_ORIGEM = 'origem_247';
  const SOLUCOES = ['Tráfego pago', 'Sites e landing pages', 'Agentes de atendimento', 'CRM e automação'];
  const CAMPOS_ORIGEM = ['gclid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  function apenasDigitos(valor) {
    return String(valor || '').replace(/\D/g, '');
  }

  function mascararTelefone(valor) {
    let d = apenasDigitos(valor);
    if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
    d = d.slice(0, 11);
    if (!d) return '';
    if (d.length <= 2) return '(' + d;
    const ddd = d.slice(0, 2);
    if (d.length <= 6) return '(' + ddd + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + ddd + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + ddd + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }

  function telefoneValido(valor) {
    const d = apenasDigitos(valor);
    if (d.length !== 10 && d.length !== 11) return false;
    if (d[0] === '0' || d[1] === '0') return false;
    if (d.length === 11 && d[2] !== '9') return false;
    return true;
  }

  function emailValido(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(valor || '').trim());
  }

  function validarContato(dados) {
    const erros = {};
    const nome = String(dados.nome || '').trim();
    if (!nome) erros.nome = 'Informe seu nome.';
    else if (nome.length < 2) erros.nome = 'Informe seu nome completo.';
    if (!telefoneValido(dados.telefone)) erros.telefone = 'Informe seu WhatsApp com DDD, por exemplo (81) 99999-9999.';
    if (!emailValido(dados.email)) erros.email = 'Informe um e-mail válido, como nome@empresa.com.';
    if (SOLUCOES.indexOf(dados.solucao) === -1) erros.solucao = 'Escolha o que você precisa.';
    if (dados.aceite !== true) erros.aceite = 'Para enviar, é preciso concordar com o contato e com a Política de Privacidade.';
    return erros;
  }

  function sanitizarUtm(valor) {
    return String(valor || '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 60);
  }

  function textoOrigem(origem) {
    const partes = CAMPOS_ORIGEM
      .filter(function (campo) { return origem && campo.indexOf('utm_') === 0 && sanitizarUtm(origem[campo]); })
      .map(function (campo) { return campo + '=' + sanitizarUtm(origem[campo]); });
    return partes.join(', ');
  }

  function montarTextoWhatsApp(origem, caminho, interesse) {
    let texto = 'Oi! Vim pelo site da 24por7 e quero conversar';
    if (interesse) texto += ' sobre ' + interesse;
    texto += '.';
    const utm = textoOrigem(origem);
    texto += ' (página: ' + (caminho || '/') + (utm ? '; ' + utm : '') + ')';
    return texto;
  }

  function montarLinkWhatsApp(origem, caminho, interesse) {
    return 'https://wa.me/' + NUMERO_WHATSAPP + '?text=' + encodeURIComponent(montarTextoWhatsApp(origem, caminho, interesse));
  }

  function montarCarga(dados, origem, extras) {
    const carga = {
      nome: String(dados.nome).trim(),
      email: String(dados.email).trim(),
      telefone: apenasDigitos(dados.telefone),
      mensagem: 'Painel de contato · interesse: ' + dados.solucao + ' · página: ' + extras.pagina,
      origem: 'painel-fim-de-pagina',
      eventId: extras.eventId,
      fbc: extras.fbc || undefined,
      fbp: extras.fbp || undefined,
      consentimentoContato: true,
      marketingConsent: extras.marketing === true
    };
    CAMPOS_ORIGEM.forEach(function (campo) { carga[campo] = (origem && origem[campo]) || ''; });
    return carga;
  }

  const logica = {
    SOLUCOES: SOLUCOES,
    sanitizarUtm: sanitizarUtm,
    mascararTelefone: mascararTelefone,
    telefoneValido: telefoneValido,
    emailValido: emailValido,
    validarContato: validarContato,
    montarTextoWhatsApp: montarTextoWhatsApp,
    montarLinkWhatsApp: montarLinkWhatsApp,
    montarCarga: montarCarga
  };

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    globalThis.a247ContatoLogica = logica;
    return;
  }
  window.a247ContatoLogica = logica;

  function consentimento() {
    return window.a247Consentimento || { permite: function () { return false; }, bannerAberto: function () { return false; } };
  }

  function capturarOrigem() {
    const params = new URLSearchParams(window.location.search);
    const atual = {};
    CAMPOS_ORIGEM.forEach(function (campo) { atual[campo] = params.get(campo) || ''; });
    const temAlgo = CAMPOS_ORIGEM.some(function (campo) { return atual[campo]; });
    try {
      if (temAlgo) {
        sessionStorage.setItem(CHAVE_ORIGEM, JSON.stringify(atual));
        return atual;
      }
      const salvo = sessionStorage.getItem(CHAVE_ORIGEM);
      if (salvo) return JSON.parse(salvo);
    } catch { return atual; }
    return atual;
  }

  function lerCookie(nome) {
    const par = document.cookie.split('; ').find(function (item) { return item.indexOf(nome + '=') === 0; });
    return par ? decodeURIComponent(par.slice(nome.length + 1)) : '';
  }

  function novoId() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = Math.floor(Math.random() * 16);
      return (c === 'x' ? r : (r & 3) | 8).toString(16);
    });
  }

  function el(tag, atributos, filhos) {
    const no = document.createElement(tag);
    Object.keys(atributos || {}).forEach(function (chave) {
      if (chave === 'texto') no.textContent = atributos[chave];
      else no.setAttribute(chave, atributos[chave]);
    });
    (filhos || []).forEach(function (filho) { no.appendChild(filho); });
    return no;
  }

  function campo(id, rotulo, controle, extra) {
    const erro = el('p', { class: 'a247-painel__erro', id: id + '-erro', hidden: '' });
    controle.id = id;
    controle.setAttribute('aria-describedby', id + '-erro');
    const filhos = [el('label', { class: 'a247-painel__rotulo', for: id, texto: rotulo }), controle, erro];
    if (extra) filhos.push(extra);
    return el('div', { class: 'a247-painel__campo' }, filhos);
  }

  const TEXTO_ENVIAR = 'Quero conversar';

  const origem = capturarOrigem();
  let painel = null;
  let formulario = null;
  let gatilhoDeFoco = null;
  let aberto = false;

  function jaVisto() {
    try { return sessionStorage.getItem(CHAVE_SESSAO) === '1'; } catch { return false; }
  }

  function marcarVisto() {
    try { sessionStorage.setItem(CHAVE_SESSAO, '1'); } catch { return; }
  }

  function montarPainel() {
    const solucao = el('select', { class: 'a247-painel__controle', name: 'solucao', required: '' },
      [el('option', { value: '', texto: 'Selecione uma opção' })].concat(
        SOLUCOES.map(function (nome) { return el('option', { value: nome, texto: nome }); })
      ));
    const nome = el('input', { class: 'a247-painel__controle', type: 'text', name: 'nome', autocomplete: 'name', required: '' });
    const telefone = el('input', { class: 'a247-painel__controle', type: 'tel', name: 'telefone', autocomplete: 'tel-national', inputmode: 'tel', placeholder: '(81) 99999-9999', required: '' });
    const email = el('input', { class: 'a247-painel__controle', type: 'email', name: 'email', autocomplete: 'email', required: '' });

    const aceite = el('input', { class: 'a247-painel__check', type: 'checkbox', name: 'aceite', id: 'a247-aceite', required: '', 'aria-describedby': 'a247-aceite-erro' });
    const aceiteErro = el('p', { class: 'a247-painel__erro', id: 'a247-aceite-erro', hidden: '' });
    const aceiteBloco = el('div', { class: 'a247-painel__campo' }, [
      el('div', { class: 'a247-painel__aceite' }, [
        aceite,
        el('label', { for: 'a247-aceite' }, [
          document.createTextNode('Concordo em ser contatado por e-mail e WhatsApp e com a '),
          el('a', { href: '/privacidade', target: '_blank', rel: 'noopener', class: 'a247-painel__link', texto: 'Política de Privacidade' }),
          document.createTextNode('.')
        ])
      ]),
      aceiteErro
    ]);

    const honeypot = el('div', { class: 'a247-painel__armadilha', 'aria-hidden': 'true' }, [
      el('label', { for: 'a247-site', texto: 'Não preencha este campo' }),
      el('input', { type: 'text', id: 'a247-site', name: 'site', tabindex: '-1', autocomplete: 'off' })
    ]);

    const enviar = el('button', { type: 'submit', class: 'a247-painel__enviar s-btn s-btn--primario', texto: TEXTO_ENVIAR });
    const status = el('p', { class: 'a247-painel__status', role: 'status', 'aria-live': 'polite' });

    formulario = el('form', { class: 'a247-painel__form', novalidate: '' }, [
      campo('a247-nome', 'Nome', nome),
      campo('a247-telefone', 'WhatsApp', telefone),
      campo('a247-email', 'E-mail', email),
      campo('a247-solucao', 'O que você precisa?', solucao),
      aceiteBloco,
      honeypot,
      enviar,
      status
    ]);

    const sucesso = el('div', { class: 'a247-painel__sucesso', role: 'status', hidden: '' }, [
      el('p', { class: 'a247-painel__sucesso-texto', texto: 'Recebemos seu contato. Uma pessoa do time responde em horário comercial.' }),
      el('a', { class: 'a247-painel__zap s-btn s-btn--contorno', href: montarLinkWhatsApp(origem, location.pathname), target: '_blank', rel: 'noopener', texto: 'Adiantar pelo WhatsApp' })
    ]);

    const fechar = el('button', { type: 'button', class: 'a247-painel__fechar', 'aria-label': 'Fechar painel de contato', texto: '×' });
    const raiz = el('section', {
      class: 'a247-painel',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'a247-painel-titulo',
      'aria-describedby': 'a247-painel-apoio',
      tabindex: '-1',
      hidden: ''
    }, [
      fechar,
      el('figure', { class: 'a247-painel__midia' }, [
        el('img', { class: 'a247-painel__foto', src: '/assets/fotos/02-especialista-laptop.webp', width: '1289', height: '1600', alt: 'Profissional trabalhando no notebook diante de uma janela com vista da cidade', decoding: 'async' }),
        el('figcaption', { class: 'a247-painel__legenda' }, [
          el('span', { class: 'a247-painel__frase', texto: 'Sua mídia não dorme.' })
        ])
      ]),
      el('div', { class: 'a247-painel__conteudo' }, [
        el('h2', { class: 'a247-painel__titulo', id: 'a247-painel-titulo', texto: 'Uma conversa de 20 minutos.' }),
        el('p', { class: 'a247-painel__apoio', id: 'a247-painel-apoio', texto: 'Você sai com um plano claro do que fazer primeiro. Quem responde é quem cuida da sua estratégia.' }),
        formulario,
        sucesso
      ])
    ]);

    document.addEventListener('keydown', function (ev) {
      if (!aberto) return;
      if (ev.key === 'Escape') fecharPainel();
      else if (ev.key === 'Tab') prenderTab(ev);
    });
    fechar.addEventListener('click', fecharPainel);
    raiz.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); fecharPainel(); }
    });
    telefone.addEventListener('input', function () { telefone.value = mascararTelefone(telefone.value); });
    formulario.addEventListener('submit', tratarEnvio);
    return raiz;
  }

  function focaveis() {
    return Array.prototype.filter.call(
      painel.querySelectorAll('a[href], button, input, select, textarea'),
      function (item) { return !item.disabled && item.tabIndex >= 0 && item.offsetParent !== null; }
    );
  }

  function prenderTab(ev) {
    const itens = focaveis();
    if (!itens.length) return;
    const primeiro = itens[0];
    const ultimo = itens[itens.length - 1];
    const atual = document.activeElement;
    if (!painel.contains(atual)) {
      ev.preventDefault();
      (ev.shiftKey ? ultimo : primeiro).focus();
    } else if (ev.shiftKey && (atual === primeiro || atual === painel)) {
      ev.preventDefault();
      ultimo.focus();
    } else if (!ev.shiftKey && atual === ultimo) {
      ev.preventDefault();
      primeiro.focus();
    }
  }

  function lerFormulario() {
    return {
      nome: formulario.elements.nome.value,
      telefone: formulario.elements.telefone.value,
      email: formulario.elements.email.value,
      solucao: formulario.elements.solucao.value,
      aceite: formulario.elements.aceite.checked
    };
  }

  const MAPA_ERROS = {
    nome: 'a247-nome',
    telefone: 'a247-telefone',
    email: 'a247-email',
    solucao: 'a247-solucao',
    aceite: 'a247-aceite'
  };

  function mostrarErros(erros) {
    let primeiro = null;
    Object.keys(MAPA_ERROS).forEach(function (chave) {
      const controle = document.getElementById(MAPA_ERROS[chave]);
      const caixa = document.getElementById(MAPA_ERROS[chave] + '-erro');
      if (erros[chave]) {
        caixa.textContent = erros[chave];
        caixa.hidden = false;
        controle.setAttribute('aria-invalid', 'true');
        if (!primeiro) primeiro = controle;
      } else {
        caixa.textContent = '';
        caixa.hidden = true;
        controle.removeAttribute('aria-invalid');
      }
    });
    return primeiro;
  }

  function registrarConversao(dados, eventId) {
    const c = consentimento();
    try {
      if (c.permite('analytics') && window.gtag) window.gtag('event', 'generate_lead', { origem: 'painel-fim-de-pagina', solucao: dados.solucao });
      if (c.permite('marketing') && window.gtag) window.gtag('event', 'conversion', { send_to: 'AW-18456597202/hLl8CK7V1vscENKl5eBE' });
      if (c.permite('marketing') && window.fbq) window.fbq('track', 'Lead', { content_name: 'Painel de contato' }, { eventID: eventId });
    } catch { return; }
  }

  function tratarEnvio(ev) {
    ev.preventDefault();
    const status = formulario.querySelector('.a247-painel__status');
    const botao = formulario.querySelector('.a247-painel__enviar');
    const dados = lerFormulario();
    const primeiroInvalido = mostrarErros(validarContato(dados));
    if (primeiroInvalido) {
      status.textContent = 'Revise os campos destacados.';
      primeiroInvalido.focus();
      return;
    }
    status.textContent = '';

    if (formulario.elements.site.value) {
      mostrarSucesso();
      return;
    }

    const c = consentimento();
    const eventId = novoId();
    const carga = montarCarga(dados, origem, {
      eventId: eventId,
      pagina: location.origin + location.pathname,
      marketing: c.permite('marketing'),
      fbc: c.permite('marketing') ? lerCookie('_fbc') : '',
      fbp: c.permite('marketing') ? lerCookie('_fbp') : ''
    });

    botao.disabled = true;
    botao.textContent = 'Enviando…';
    status.textContent = 'Enviando seu contato…';
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(carga) })
      .then(function (resposta) {
        if (!resposta.ok) throw new Error('http ' + resposta.status);
        registrarConversao(dados, eventId);
        mostrarSucesso();
      })
      .catch(function () {
        status.textContent = '';
        status.appendChild(document.createTextNode('Não deu para enviar agora. Tente de novo ou '));
        status.appendChild(el('a', { class: 'a247-painel__link', href: montarLinkWhatsApp(origem, location.pathname, dados.solucao), target: '_blank', rel: 'noopener', texto: 'chame no WhatsApp' }));
        status.appendChild(document.createTextNode('.'));
      })
      .finally(function () {
        botao.disabled = false;
        botao.textContent = TEXTO_ENVIAR;
      });
  }

  function mostrarSucesso() {
    formulario.hidden = true;
    const sucesso = painel.querySelector('.a247-painel__sucesso');
    sucesso.hidden = false;
    painel.querySelector('.a247-painel__apoio').hidden = true;
    painel.focus({ preventScroll: true });
  }

  function anunciar(texto) {
    let aviso = document.getElementById('a247-aviso');
    if (!aviso) {
      aviso = el('p', { id: 'a247-aviso', class: 'a247-sr-only', role: 'status', 'aria-live': 'polite' });
      document.body.appendChild(aviso);
    }
    aviso.textContent = '';
    window.setTimeout(function () { aviso.textContent = texto; }, 100);
  }

  function abrirPainel(porAcaoDoUsuario) {
    if (aberto || jaVisto()) return;
    if (!painel) {
      painel = montarPainel();
      document.body.appendChild(painel);
    }
    marcarVisto();
    gatilhoDeFoco = document.activeElement;
    painel.hidden = false;
    aberto = true;
    document.documentElement.classList.add('a247-painel-aberto');
    if (porAcaoDoUsuario === true) painel.focus({ preventScroll: true });
    else anunciar('Painel de contato aberto. Pressione Esc para fechar.');
  }

  function fecharPainel() {
    if (!painel || !aberto) return;
    painel.hidden = true;
    aberto = false;
    document.documentElement.classList.remove('a247-painel-aberto');
    const alvo = gatilhoDeFoco;
    gatilhoDeFoco = null;
    if (alvo && alvo !== document.body && document.contains(alvo) && typeof alvo.focus === 'function') alvo.focus({ preventScroll: true });
  }

  function criarBotaoChat() {
    const icone = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icone.setAttribute('viewBox', '0 0 24 24');
    icone.setAttribute('aria-hidden', 'true');
    icone.setAttribute('focusable', 'false');
    const caminho = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    caminho.setAttribute('d', 'M4 12a8 8 0 1 1 3.6 6.7L4 20l1.3-3.6A8 8 0 0 1 4 12z');
    icone.appendChild(caminho);
    const link = el('a', {
      class: 'a247-chat',
      href: montarLinkWhatsApp(origem, location.pathname),
      target: '_blank',
      rel: 'noopener',
      'aria-label': 'Falar com a gente pelo WhatsApp'
    });
    link.appendChild(icone);
    document.body.appendChild(link);
    ocultarSobreOTopo(link);
  }

  function ocultarSobreOTopo(link) {
    const topo = document.getElementById('topo');
    if (!topo || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entradas) {
      link.classList.toggle('a247-chat--sobre-topo', entradas[0].isIntersecting);
    }, { rootMargin: '0px 0px -35% 0px' }).observe(topo);
  }

  function paginaTemFormulario() {
    return Boolean(document.getElementById('lead-form'));
  }

  function alvoDoGatilho() {
    return criarSentinela();
  }

  function criarSentinela() {
    const sentinela = el('div', { class: 'a247-sentinela', 'aria-hidden': 'true' });
    document.body.appendChild(sentinela);
    return sentinela;
  }

  function observarFimDaPagina() {
    if (!('IntersectionObserver' in window) || jaVisto() || paginaTemFormulario()) return;
    const sentinela = alvoDoGatilho();
    let rolou = window.scrollY > 0;
    let agendado = false;
    function chegouAoFim() {
      return sentinela.getBoundingClientRect().top <= window.innerHeight + 2;
    }
    function tentar() {
      if (!rolou || aberto || jaVisto() || !chegouAoFim()) return;
      if (consentimento().bannerAberto()) return;
      abrirPainel();
    }
    window.addEventListener('scroll', function () {
      if (window.scrollY > 0) rolou = true;
      if (agendado) return;
      agendado = true;
      window.requestAnimationFrame(function () {
        agendado = false;
        tentar();
      });
    }, { passive: true });
    document.addEventListener('a247:banner', function (ev) {
      if (ev.detail && ev.detail.aberto === false) tentar();
    });
    new IntersectionObserver(tentar).observe(sentinela);
  }

  function iniciar() {
    criarBotaoChat();
    observarFimDaPagina();
  }

  window.a247Contato = { abrirPainel: function () { abrirPainel(true); }, fecharPainel: fecharPainel };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}());
