import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { dealTemConsentimentoMarketing, tagsRdStation, validarCorpoDoPainel } = require('../functions/consentimento.js');

test('deal sem tag, sem dados ou com tag diferente falha fechado', () => {
  assert.equal(dealTemConsentimentoMarketing(null), false);
  assert.equal(dealTemConsentimentoMarketing({}), false);
  assert.equal(dealTemConsentimentoMarketing({ deal_tags: [{ name: 'quente' }] }), false);
  assert.equal(dealTemConsentimentoMarketing({ deal_tags: 'consentimento-marketing' }), false);
});

test('deal com a tag em deal_tags, tags ou no contato é reconhecido', () => {
  assert.equal(dealTemConsentimentoMarketing({ deal_tags: [{ name: 'consentimento-marketing' }] }), true);
  assert.equal(dealTemConsentimentoMarketing({ tags: ['consentimento-marketing'] }), true);
  assert.equal(dealTemConsentimentoMarketing({ contacts: [{ tags: [{ name: 'consentimento-marketing' }] }] }), true);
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
