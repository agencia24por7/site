import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { decidirEnviosDoNegocio, tagsRdStation, validarCorpoDoPainel } = require('../functions/consentimento.js');

test('sem fbclid nem fbp a Meta é pulada com motivo claro', () => {
  const d = decidirEnviosDoNegocio({ gclid: undefined, fbclid: undefined, fbp: undefined });
  assert.deepEqual({ ...d }, { googleAds: false, meta: false, motivoMeta: 'sem_identificador_de_anuncio' });
});

test('com fbclid ou fbp a Meta envia', () => {
  assert.equal(decidirEnviosDoNegocio({ fbclid: 'F1' }).meta, true);
  assert.equal(decidirEnviosDoNegocio({ fbp: 'fb.1.x' }).meta, true);
  assert.equal(decidirEnviosDoNegocio({ fbclid: 'F1' }).motivoMeta, null);
});

test('negócio antigo só com gclid continua indo ao Google Ads e não à Meta', () => {
  const d = decidirEnviosDoNegocio({ gclid: 'G1' });
  assert.equal(d.googleAds, true);
  assert.equal(d.meta, false);
});

test('tags do RD só levam gclid e fbclid com consentimento de marketing', () => {
  const base = { gclid: 'G1', fbclid: 'F1', utm_content: 'c', utm_term: 't' };
  const sem = tagsRdStation({ ...base, marketingConsent: false });
  assert.deepEqual(sem, ['site-agencia247', 'formulario-contato', 'utm_content:c', 'utm_term:t']);
  assert.deepEqual(tagsRdStation({ ...base }), sem);
  const com = tagsRdStation({ ...base, marketingConsent: true });
  assert.ok(com.includes('consentimento-marketing') && com.includes('gclid:G1') && com.includes('fbclid:F1'));
  assert.equal(tagsRdStation({ ...base, marketingConsent: 'true' }).includes('gclid:G1'), false);
});

test('painel: honeypot e consentimento de contato são exigidos; outras origens passam', () => {
  assert.equal(validarCorpoDoPainel({ origem: 'painel-fim-de-pagina', consentimentoContato: true }), null);
  assert.equal(validarCorpoDoPainel({ origem: 'painel-fim-de-pagina', consentimentoContato: true, site: 'robo' }), 'spam');
  assert.equal(validarCorpoDoPainel({ origem: 'painel-fim-de-pagina' }), 'consentimento_contato_obrigatorio');
  assert.equal(validarCorpoDoPainel({ origem: 'painel-fim-de-pagina', consentimentoContato: 'true' }), 'consentimento_contato_obrigatorio');
  assert.equal(validarCorpoDoPainel({ nome: 'x', email: 'a@b.co' }), null);
  assert.equal(validarCorpoDoPainel(undefined), null);
});

test('chat do site exige o consentimento de contato como o painel', () => {
  assert.equal(validarCorpoDoPainel({ origem: 'chat-do-site', consentimentoContato: true }), null);
  assert.equal(validarCorpoDoPainel({ origem: 'chat-do-site' }), 'consentimento_contato_obrigatorio');
  assert.equal(validarCorpoDoPainel({ origem: 'chat-do-site', consentimentoContato: true, site: 'robo' }), 'spam');
});
