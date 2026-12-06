import { test } from 'node:test';
import assert from 'node:assert/strict';

await import('../assets/js/chat-site.js');
const logica = globalThis.a247ChatLogica;

const valido = { nome: 'Ana Souza', telefone: '(81) 99141-2770', email: 'ana@exemplo.com', mensagem: 'Quero saber mais', aceite: true };

test('formulário do chat valida os cinco campos', () => {
  assert.deepEqual(logica.validarFormulario(valido), {});
  const erros = logica.validarFormulario({ nome: 'A', telefone: '1', email: 'x', mensagem: ' ', aceite: false });
  assert.deepEqual(Object.keys(erros).sort(), ['aceite', 'email', 'mensagem', 'nome', 'telefone']);
  assert.ok(logica.validarFormulario({ ...valido, aceite: 'true' }).aceite);
});

test('máscara e validação do WhatsApp aceitam o formato brasileiro', () => {
  assert.equal(logica.mascararTelefone('81991412770'), '(81) 99141-2770');
  assert.equal(logica.telefoneValido('(81) 99141-2770'), true);
  assert.equal(logica.telefoneValido('+55 81 99141-2770'), true);
  assert.equal(logica.telefoneValido('(81) 89141-2770'), false);
});

test('pedido ao chat só leva o aceite na primeira mensagem e nunca o honeypot preenchido', () => {
  const estado = { sessao: '123e4567-e89b-42d3-a456-426614174000', nome: ' Ana ', telefone: '(81) 99141-2770', email: ' ana@exemplo.com ' };
  const primeiro = logica.montarPedidoChat(estado, ' oi ', true);
  assert.equal(primeiro.aceite, true);
  assert.equal(primeiro.primeira, true);
  assert.equal(primeiro.whatsapp, '81991412770');
  assert.equal(primeiro.mensagem, 'oi');
  assert.equal(primeiro.website, '');
  const seguinte = logica.montarPedidoChat(estado, 'e o preço?', false);
  assert.equal('aceite' in seguinte, false);
});

test('lead do chat usa a origem própria, o consentimento de contato e só leva ids de anúncio com marketing', () => {
  const estado = { nome: 'Ana', telefone: '(81) 99141-2770', email: 'ana@exemplo.com' };
  const carga = logica.montarCargaLead(estado, { eventId: 'e1', pagina: 'https://x/', origem: { gclid: 'G1', utm_source: 'g' }, marketing: false, fbc: '', fbp: '' });
  assert.equal(carga.origem, 'chat-do-site');
  assert.equal(carga.consentimentoContato, true);
  assert.equal(carga.marketingConsent, false);
  assert.equal(carga.telefone, '81991412770');
  assert.equal(carga.fbp, undefined);
});

test('o histórico guardado no navegador é limitado', () => {
  const muitas = Array.from({ length: 200 }, (_, i) => ({ de: 'voce', texto: String(i) }));
  assert.equal(logica.podarMensagens(muitas).length, 60);
  assert.equal(logica.podarMensagens(muitas)[59].texto, '199');
});
