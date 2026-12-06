(function () {
  const ENDPOINT_CHAT = '/api/chat';
  const ENDPOINT_LEAD = 'https://us-central1-agencia-24-7.cloudfunctions.net/submitLead';
  const NUMERO_WHATSAPP = '5581992944339';
  const CHAVE_ESTADO = 'a247-chat-estado';
  const CAMPOS_ORIGEM = ['gclid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const MAX_MENSAGENS_GUARDADAS = 60;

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
    let d = apenasDigitos(valor);
    if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
    if (d.length !== 10 && d.length !== 11) return false;
    if (d[0] === '0' || d[1] === '0') return false;
    if (d.length === 11 && d[2] !== '9') return false;
    return true;
  }

  function emailValido(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(valor || '').trim());
  }

  function validarFormulario(dados) {
    const erros = {};
    const nome = String(dados.nome || '').trim();
    if (nome.length < 2) erros.nome = 'Informe seu nome.';
    if (!telefoneValido(dados.telefone)) erros.telefone = 'Informe seu WhatsApp com DDD, por exemplo (81) 99999-9999.';
    if (!emailValido(dados.email)) erros.email = 'Informe um e-mail válido, como nome@empresa.com.';
    if (!String(dados.mensagem || '').trim()) erros.mensagem = 'Escreva sua mensagem.';
    if (dados.aceite !== true) erros.aceite = 'Para conversar, é preciso concordar com o atendimento e com a Política de Privacidade.';
    return erros;
  }

  function montarPedidoChat(estado, mensagem, primeira) {
    const pedido = {
      sessao: estado.sessao,
      nome: String(estado.nome).trim(),
      whatsapp: apenasDigitos(estado.telefone),
      email: String(estado.email).trim(),
      mensagem: String(mensagem).trim(),
      primeira: primeira === true,
      website: ''
    };
    if (primeira) pedido.aceite = true;
    return pedido;
  }

  function montarCargaLead(estado, extras) {
    const carga = {
      nome: String(estado.nome).trim(),
      email: String(estado.email).trim(),
      telefone: apenasDigitos(estado.telefone),
      mensagem: 'Chat do site · página: ' + extras.pagina,
      origem: 'chat-do-site',
      eventId: extras.eventId,
      fbc: extras.fbc || undefined,
      fbp: extras.fbp || undefined,
      consentimentoContato: true,
      marketingConsent: extras.marketing === true
    };
    CAMPOS_ORIGEM.forEach(function (campo) { carga[campo] = (extras.origem && extras.origem[campo]) || ''; });
    return carga;
  }

  function podarMensagens(mensagens) {
    return mensagens.slice(-MAX_MENSAGENS_GUARDADAS);
  }

  const logica = {
    mascararTelefone: mascararTelefone,
    telefoneValido: telefoneValido,
    emailValido: emailValido,
    validarFormulario: validarFormulario,
    montarPedidoChat: montarPedidoChat,
    montarCargaLead: montarCargaLead,
    podarMensagens: podarMensagens
  };

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    globalThis.a247ChatLogica = logica;
    return;
  }

  function consentimento() {
    return window.a247Consentimento || { permite: function () { return false; } };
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

  function capturarOrigem() {
    const params = new URLSearchParams(window.location.search);
    const atual = {};
    CAMPOS_ORIGEM.forEach(function (campo) { atual[campo] = String(params.get(campo) || '').slice(0, 120); });
    try {
      if (CAMPOS_ORIGEM.some(function (campo) { return atual[campo]; })) return atual;
      const salvo = sessionStorage.getItem('origem_247');
      if (salvo) return JSON.parse(salvo);
    } catch { return atual; }
    return atual;
  }

  function lerEstado() {
    try {
      const bruto = sessionStorage.getItem(CHAVE_ESTADO);
      const estado = bruto ? JSON.parse(bruto) : null;
      if (estado && typeof estado.sessao === 'string' && Array.isArray(estado.mensagens)) return estado;
    } catch { return null; }
    return null;
  }

  function limparListaOpcoes(lista) {
    if (!Array.isArray(lista)) return [];
    return lista.filter(function (item) { return typeof item === 'string' && item.trim(); }).map(function (item) { return item.trim().slice(0, 40); }).slice(0, 4);
  }

  function guardarEstado(estado) {
    try {
      estado.mensagens = podarMensagens(estado.mensagens);
      sessionStorage.setItem(CHAVE_ESTADO, JSON.stringify(estado));
    } catch { return; }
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

  function campo(id, rotulo, controle) {
    const erro = el('p', { class: 'a247-chatbox__erro', id: id + '-erro', hidden: '' });
    controle.id = id;
    controle.setAttribute('aria-describedby', id + '-erro');
    return el('div', { class: 'a247-chatbox__campo' }, [el('label', { class: 'a247-chatbox__rotulo', for: id, texto: rotulo }), controle, erro]);
  }

  let estado = lerEstado();
  let caixa = null;
  let aberta = false;
  let enviando = false;
  let gatilho = null;
  const origem = capturarOrigem();

  function linkWhatsApp() {
    return 'https://wa.me/' + NUMERO_WHATSAPP + '?text=' + encodeURIComponent('Oi! Vim pelo chat do site da 24por7 e quero conversar.');
  }

  function montarCaixa() {
    const fechar = el('button', { class: 'a247-chatbox__fechar', type: 'button', 'aria-label': 'Fechar o chat', texto: '×' });
    fechar.addEventListener('click', fecharChat);
    const cabecalho = el('div', { class: 'a247-chatbox__topo' }, [
      el('div', {}, [el('p', { class: 'a247-chatbox__titulo', id: 'a247-chatbox-titulo', texto: 'Fale com a 24por7' }), el('p', { class: 'a247-chatbox__sub', texto: 'Atendimento por IA, com o time por trás.' })]),
      fechar
    ]);

    const nome = el('input', { type: 'text', name: 'nome', autocomplete: 'name', maxlength: '80' });
    const telefone = el('input', { type: 'tel', name: 'telefone', autocomplete: 'tel-national', inputmode: 'tel', placeholder: '(81) 99999-9999', maxlength: '16' });
    const email = el('input', { type: 'email', name: 'email', autocomplete: 'email', maxlength: '120' });
    const mensagem = el('textarea', { name: 'mensagem', rows: '3', maxlength: '1000', placeholder: 'Como podemos ajudar?' });
    const aceite = el('input', { type: 'checkbox', name: 'aceite', id: 'a247-chat-aceite' });
    const erroAceite = el('p', { class: 'a247-chatbox__erro', id: 'a247-chat-aceite-erro', hidden: '' });
    aceite.setAttribute('aria-describedby', 'a247-chat-aceite-erro');
    const armadilha = el('input', { type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });
    const avisoLgpd = el('label', { class: 'a247-chatbox__aceite', for: 'a247-chat-aceite' }, [
      aceite,
      el('span', {}, [
        document.createTextNode('Concordo em ser atendido por este chat (um assistente de IA, com o time da 24por7) e com a '),
        el('a', { href: '/privacidade', target: '_blank', rel: 'noopener', texto: 'Política de Privacidade' }),
        document.createTextNode('.')
      ])
    ]);
    const enviar = el('button', { class: 'a247-chatbox__enviar', type: 'submit', texto: 'Iniciar conversa' });
    const formulario = el('form', { class: 'a247-chatbox__form', novalidate: '', 'aria-labelledby': 'a247-chatbox-titulo' }, [
      campo('a247-chat-nome', 'Nome', nome),
      campo('a247-chat-telefone', 'WhatsApp', telefone),
      campo('a247-chat-email', 'E-mail', email),
      campo('a247-chat-mensagem', 'Mensagem', mensagem),
      el('div', { class: 'a247-chatbox__armadilha' }, [armadilha]),
      avisoLgpd,
      erroAceite,
      enviar
    ]);
    telefone.addEventListener('input', function () { telefone.value = mascararTelefone(telefone.value); });
    formulario.addEventListener('submit', function (ev) {
      ev.preventDefault();
      iniciarConversa(formulario);
    });

    const lista = el('div', { class: 'a247-chatbox__lista', role: 'log', 'aria-live': 'polite', 'aria-label': 'Conversa', hidden: '' });
    const aviso = el('p', { class: 'a247-chatbox__status', role: 'status', hidden: '' });
    const entrada = el('input', { type: 'text', name: 'resposta', maxlength: '1000', placeholder: 'Escreva sua mensagem', autocomplete: 'off', 'aria-label': 'Sua mensagem' });
    const enviarResposta = el('button', { class: 'a247-chatbox__enviar-mini', type: 'submit', 'aria-label': 'Enviar', texto: '→' });
    const rodape = el('form', { class: 'a247-chatbox__rodape', hidden: '' }, [entrada, enviarResposta]);
    rodape.addEventListener('submit', function (ev) {
      ev.preventDefault();
      const texto = entrada.value.trim();
      if (!texto || enviando) return;
      entrada.value = '';
      enviarMensagem(texto);
    });

    const caixaEl = el('section', { class: 'a247-chatbox', role: 'dialog', 'aria-labelledby': 'a247-chatbox-titulo', hidden: '' }, [cabecalho, formulario, lista, aviso, rodape]);
    caixaEl.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') fecharChat();
    });
    return caixaEl;
  }

  function parte(seletor) {
    return caixa.querySelector(seletor);
  }

  function mostrarConversa() {
    parte('.a247-chatbox__form').hidden = true;
    parte('.a247-chatbox__lista').hidden = false;
    parte('.a247-chatbox__rodape').hidden = false;
  }

  function bolha(tipo, texto) {
    const lista = parte('.a247-chatbox__lista');
    lista.appendChild(el('p', { class: 'a247-chatbox__bolha a247-chatbox__bolha--' + tipo, texto: texto }));
    lista.scrollTop = lista.scrollHeight;
  }

  function status(texto, comLinks) {
    const aviso = parte('.a247-chatbox__status');
    aviso.textContent = '';
    aviso.hidden = !texto;
    if (!texto) return;
    aviso.appendChild(document.createTextNode(texto));
    if (comLinks) {
      aviso.appendChild(document.createTextNode(' Tente de novo ou '));
      aviso.appendChild(el('a', { href: linkWhatsApp(), target: '_blank', rel: 'noopener', texto: 'chame no WhatsApp' }));
      aviso.appendChild(document.createTextNode('.'));
    }
  }

  function pausar(ms) {
    return new Promise(function (resolver) { window.setTimeout(resolver, ms); });
  }

  function limparOpcoes() {
    const atuais = caixa.querySelector('.a247-chatbox__opcoes');
    if (atuais) atuais.remove();
    estado.opcoes = [];
  }

  function mostrarOpcoes(opcoes) {
    const lista = parte('.a247-chatbox__lista');
    const grupo = el('div', { class: 'a247-chatbox__opcoes', role: 'group', 'aria-label': 'Horários sugeridos' });
    opcoes.forEach(function (texto) {
      const botao = el('button', { class: 'a247-chatbox__opcao', type: 'button', texto: texto });
      botao.addEventListener('click', function () {
        if (enviando) return;
        enviarMensagem(texto);
      });
      grupo.appendChild(botao);
    });
    lista.appendChild(grupo);
    lista.scrollTop = lista.scrollHeight;
  }

  async function mostrarRespostas(respostas, opcoes) {
    for (let i = 0; i < respostas.length; i++) {
      if (i > 0) await pausar(700);
      bolha('agente', respostas[i]);
      estado.mensagens.push({ de: 'agente', texto: respostas[i] });
    }
    estado.opcoes = opcoes;
    if (opcoes.length) mostrarOpcoes(opcoes);
    guardarEstado(estado);
  }

  async function enviarMensagem(texto) {
    const primeira = estado.entregue !== true;
    enviando = true;
    const botao = parte('.a247-chatbox__enviar-mini');
    botao.disabled = true;
    limparOpcoes();
    bolha('voce', texto);
    estado.mensagens.push({ de: 'voce', texto: texto });
    guardarEstado(estado);
    status('Digitando…');
    try {
      const resposta = await fetch(ENDPOINT_CHAT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(montarPedidoChat(estado, texto, primeira))
      });
      if (resposta.status === 429) {
        status('Muitas mensagens em pouco tempo. Aguarde um instante.');
        return false;
      }
      if (!resposta.ok) throw new Error('http ' + resposta.status);
      const dados = await resposta.json();
      status('');
      if (primeira) {
        estado.entregue = true;
        guardarEstado(estado);
        registrarLead(novoId());
      }
      await mostrarRespostas(Array.isArray(dados.respostas) ? dados.respostas : [], limparListaOpcoes(dados.opcoes));
      return true;
    } catch {
      status('Não consegui responder agora.', true);
      return false;
    } finally {
      enviando = false;
      botao.disabled = false;
      const entrada = parte('.a247-chatbox__rodape input');
      if (entrada && aberta) entrada.focus({ preventScroll: true });
    }
  }

  function registrarLead(eventId) {
    const c = consentimento();
    const carga = montarCargaLead(estado, {
      eventId: eventId,
      pagina: location.origin + location.pathname,
      origem: origem,
      marketing: c.permite('marketing'),
      fbc: c.permite('marketing') ? lerCookie('_fbc') : '',
      fbp: c.permite('marketing') ? lerCookie('_fbp') : ''
    });
    fetch(ENDPOINT_LEAD, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(carga), keepalive: true })
      .then(function (resposta) {
        if (!resposta.ok) return;
        if (c.permite('analytics') && window.gtag) window.gtag('event', 'generate_lead', { lead_source: 'chat-do-site' });
        if (c.permite('marketing') && window.fbq) window.fbq('track', 'Lead', { content_name: 'chat-do-site' }, { eventID: eventId });
      })
      .catch(function () { return undefined; });
  }

  const MAPA_ERROS = { nome: 'a247-chat-nome', telefone: 'a247-chat-telefone', email: 'a247-chat-email', mensagem: 'a247-chat-mensagem', aceite: 'a247-chat-aceite' };

  function mostrarErros(erros) {
    let primeiro = null;
    Object.keys(MAPA_ERROS).forEach(function (chave) {
      const controle = document.getElementById(MAPA_ERROS[chave]);
      const aviso = document.getElementById(MAPA_ERROS[chave] + '-erro');
      if (erros[chave]) {
        aviso.textContent = erros[chave];
        aviso.hidden = false;
        controle.setAttribute('aria-invalid', 'true');
        if (!primeiro) primeiro = controle;
      } else {
        aviso.hidden = true;
        controle.removeAttribute('aria-invalid');
      }
    });
    if (primeiro) primeiro.focus();
  }

  async function iniciarConversa(formulario) {
    if (enviando) return;
    if (formulario.elements.website.value) return;
    const dados = {
      nome: formulario.elements.nome.value,
      telefone: formulario.elements.telefone.value,
      email: formulario.elements.email.value,
      mensagem: formulario.elements.mensagem.value,
      aceite: formulario.elements.aceite.checked
    };
    const erros = validarFormulario(dados);
    mostrarErros(erros);
    if (Object.keys(erros).length) return;
    estado = { sessao: novoId(), nome: dados.nome.trim(), telefone: dados.telefone, email: dados.email.trim(), mensagens: [] };
    guardarEstado(estado);
    mostrarConversa();
    await enviarMensagem(dados.mensagem);
  }

  function restaurarConversa() {
    mostrarConversa();
    estado.mensagens.forEach(function (item) { bolha(item.de === 'voce' ? 'voce' : 'agente', item.texto); });
    const opcoes = limparListaOpcoes(estado.opcoes);
    if (opcoes.length) mostrarOpcoes(opcoes);
  }

  function abrirChat() {
    if (aberta) return;
    if (!caixa) {
      caixa = montarCaixa();
      document.body.appendChild(caixa);
      if (estado) restaurarConversa();
    }
    gatilho = document.activeElement;
    caixa.hidden = false;
    aberta = true;
    if (window.a247Contato && window.a247Contato.fecharPainel) window.a247Contato.fecharPainel();
    const alvo = estado ? parte('.a247-chatbox__rodape input') : parte('.a247-chatbox__form input');
    if (alvo) alvo.focus({ preventScroll: true });
  }

  function fecharChat() {
    if (!caixa || !aberta) return;
    caixa.hidden = true;
    aberta = false;
    const alvo = gatilho;
    gatilho = null;
    if (alvo && alvo !== document.body && document.contains(alvo) && typeof alvo.focus === 'function') alvo.focus({ preventScroll: true });
  }

  function assumirBotao() {
    const botao = document.querySelector('.a247-chat');
    if (!botao) return false;
    botao.setAttribute('aria-label', 'Abrir o chat com a 24por7');
    botao.setAttribute('aria-haspopup', 'dialog');
    botao.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (aberta) fecharChat();
      else abrirChat();
    });
    return true;
  }

  function iniciar() {
    if (assumirBotao()) return;
    const observador = new MutationObserver(function () {
      if (assumirBotao()) observador.disconnect();
    });
    observador.observe(document.body, { childList: true });
  }

  window.a247Chat = { abrir: abrirChat, fechar: fecharChat };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}());
