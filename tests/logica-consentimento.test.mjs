import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function carregar(arquivo, nomeGlobal) {
  const contexto = vm.createContext({});
  vm.runInContext(readFileSync(new URL(`../assets/js/${arquivo}`, import.meta.url), 'utf8'), contexto);
  return contexto[nomeGlobal];
}

const consentimento = carregar('consentimento.js', 'a247ConsentimentoLogica');
const contato = carregar('contato-flutuante.js', 'a247ContatoLogica');
const AGORA = Date.parse('2026-12-06T12:00:00Z');
const DIA = 24 * 60 * 60 * 1000;

test('escolha gravada volta igual dentro da validade', () => {
  const bruto = consentimento.serializarEscolha({ analytics: true, marketing: false }, AGORA);
  assert.deepEqual({ ...consentimento.lerEscolha(bruto, AGORA + 30 * DIA) }, { analytics: true, marketing: false });
});

test('escolha com mais de 12 meses expira', () => {
  const bruto = consentimento.serializarEscolha({ analytics: true, marketing: true }, AGORA);
  assert.equal(consentimento.lerEscolha(bruto, AGORA + 366 * DIA), null);
  assert.notEqual(consentimento.lerEscolha(bruto, AGORA + 364 * DIA), null);
});

test('versão diferente, JSON inválido e vazio contam como sem escolha', () => {
  assert.equal(consentimento.lerEscolha(JSON.stringify({ v: 99, data: new Date(AGORA).toISOString(), analytics: true }), AGORA), null);
  assert.equal(consentimento.lerEscolha('{quebrado', AGORA), null);
  assert.equal(consentimento.lerEscolha(null, AGORA), null);
  assert.equal(consentimento.lerEscolha(JSON.stringify({ v: 1, data: 'ontem', analytics: true }), AGORA), null);
});

test('valores que não são true literal nunca concedem', () => {
  const bruto = JSON.stringify({ v: 1, data: new Date(AGORA).toISOString(), analytics: 'true', marketing: 1 });
  assert.deepEqual({ ...consentimento.lerEscolha(bruto, AGORA) }, { analytics: false, marketing: false });
});

test('consent mode: sem escolha tudo negado, categorias separadas', () => {
  assert.deepEqual({ ...consentimento.estadoParaConsentMode(null) }, {
    analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  });
  assert.deepEqual({ ...consentimento.estadoParaConsentMode({ analytics: true, marketing: false }) }, {
    analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  });
  assert.deepEqual({ ...consentimento.estadoParaConsentMode({ analytics: false, marketing: true }) }, {
    analytics_storage: 'denied', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted'
  });
});

test('cookies a apagar respeitam a categoria negada', () => {
  const nomes = ['_ga', '_ga_ABC', '_fbp', '_gcl_au', 'tema', 'sessao'];
  assert.deepEqual([...consentimento.cookiesParaApagar(nomes, { analytics: false, marketing: false })], ['_ga', '_ga_ABC', '_fbp', '_gcl_au']);
  assert.deepEqual([...consentimento.cookiesParaApagar(nomes, { analytics: true, marketing: false })], ['_fbp', '_gcl_au']);
  assert.deepEqual([...consentimento.cookiesParaApagar(nomes, { analytics: true, marketing: true })], []);
});

test('máscara de telefone brasileira', () => {
  assert.equal(contato.mascararTelefone(''), '');
  assert.equal(contato.mascararTelefone('8'), '(8');
  assert.equal(contato.mascararTelefone('81'), '(81');
  assert.equal(contato.mascararTelefone('819929'), '(81) 9929');
  assert.equal(contato.mascararTelefone('8199294433'), '(81) 9929-4433');
  assert.equal(contato.mascararTelefone('81992944339'), '(81) 99294-4339');
  assert.equal(contato.mascararTelefone('5581992944339'), '(81) 99294-4339');
  assert.equal(contato.mascararTelefone('(81) 99294-4339999'), '(81) 99294-4339');
});

test('validação do telefone', () => {
  assert.equal(contato.telefoneValido('(81) 99294-4339'), true);
  assert.equal(contato.telefoneValido('(81) 3294-4339'), true);
  assert.equal(contato.telefoneValido('(81) 8294-43391'), false);
  assert.equal(contato.telefoneValido('(01) 99294-4339'), false);
  assert.equal(contato.telefoneValido('(81) 9929'), false);
  assert.equal(contato.telefoneValido(''), false);
});

const valido = { nome: 'Maria Silva', telefone: '(81) 99294-4339', email: 'maria@empresa.com', solucao: 'CRM e automação', aceite: true };

test('contato válido não gera erros', () => {
  assert.deepEqual({ ...contato.validarContato(valido) }, {});
});

test('cada campo inválido gera a sua mensagem', () => {
  const erros = contato.validarContato({ nome: ' ', telefone: '123', email: 'sem-arroba', solucao: '', aceite: false });
  assert.deepEqual(Object.keys(erros).sort(), ['aceite', 'email', 'nome', 'solucao', 'telefone']);
  assert.match(erros.email, /e-mail válido/);
  assert.match(erros.aceite, /Política de Privacidade/);
});

test('solução fora das quatro do site é recusada', () => {
  assert.ok(contato.validarContato({ ...valido, solucao: 'Outra coisa' }).solucao);
  contato.SOLUCOES.forEach((solucao) => assert.deepEqual({ ...contato.validarContato({ ...valido, solucao }) }, {}));
});

test('aceite só vale com true literal', () => {
  assert.ok(contato.validarContato({ ...valido, aceite: 'on' }).aceite);
});

test('link do WhatsApp leva texto inicial, página e UTM', () => {
  const link = contato.montarLinkWhatsApp({ utm_source: 'google', utm_campaign: 'verao', gclid: 'XYZ' }, '/crm');
  assert.ok(link.startsWith('https://wa.me/5581992944339?text='));
  const texto = decodeURIComponent(link.split('?text=')[1]);
  assert.match(texto, /Vim pelo site da 24por7/);
  assert.match(texto, /página: \/crm/);
  assert.match(texto, /utm_source=google, utm_campaign=verao/);
  assert.doesNotMatch(texto, /gclid/);
});

test('carga do formulário só leva dígitos no telefone e marca o consentimento', () => {
  const carga = contato.montarCarga(valido, { utm_source: 'meta' }, { eventId: 'e1', pagina: 'https://x/', marketing: false });
  assert.equal(carga.telefone, '81992944339');
  assert.equal(carga.marketingConsent, false);
  assert.equal(carga.consentimentoContato, true);
  assert.equal(carga.utm_source, 'meta');
  assert.match(carga.mensagem, /interesse: CRM e automação/);
});

test('UTM no texto do WhatsApp: só letras, números, espaço, hífen, underline e ponto, até 60', () => {
  assert.equal(contato.sanitizarUtm('google<script>alert(1)</script>'), 'googlescriptalert1script');
  assert.equal(contato.sanitizarUtm('promo verão_2026-a.b'), 'promo verão_2026-a.b');
  assert.equal(contato.sanitizarUtm('x'.repeat(100)).length, 60);
  const texto = contato.montarTextoWhatsApp({ utm_source: 'a&b=c%20', utm_campaign: 'y'.repeat(80) }, '/');
  assert.doesNotMatch(texto, /[&%=]c/);
  assert.match(texto, new RegExp('utm_campaign=y{60}\\)'));
});
