import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { validarPedido, criarLimitador, extrairRespostas, extrairOpcoes, origemPermitida } = require('../functions/chatLogica.js');

const base = {
  sessao: '123e4567-e89b-42d3-a456-426614174000',
  nome: ' Ana  Souza ',
  whatsapp: '(81) 99141-2770',
  email: 'Ana@Exemplo.com',
  mensagem: 'Quero saber mais',
  primeira: true,
  aceite: true,
};

test('pedido válido sai normalizado', () => {
  const { pedido } = validarPedido(base);
  assert.equal(pedido.nome, 'Ana Souza');
  assert.equal(pedido.email, 'ana@exemplo.com');
  assert.equal(pedido.whatsapp, '81991412770');
});

test('campos inválidos recebem o motivo certo', () => {
  assert.equal(validarPedido({ ...base, sessao: 'x' }).erro, 'sessao');
  assert.equal(validarPedido({ ...base, nome: 'A' }).erro, 'nome');
  assert.equal(validarPedido({ ...base, whatsapp: '123' }).erro, 'whatsapp');
  assert.equal(validarPedido({ ...base, email: 'sem-arroba' }).erro, 'email');
  assert.equal(validarPedido({ ...base, mensagem: '  ' }).erro, 'mensagem');
  assert.equal(validarPedido(null).erro, 'corpo');
  assert.equal(validarPedido([]).erro, 'corpo');
});

test('primeira mensagem exige o aceite de contato; as seguintes não', () => {
  assert.equal(validarPedido({ ...base, aceite: undefined }).erro, 'aceite');
  assert.equal(validarPedido({ ...base, aceite: 'true' }).erro, 'aceite');
  assert.equal(validarPedido({ ...base, aceite: undefined, primeira: false }).pedido.primeira, false);
});

test('honeypot preenchido vira spam e a mensagem é limitada a 1000 caracteres', () => {
  assert.equal(validarPedido({ ...base, website: 'robo' }).spam, true);
  assert.equal(validarPedido({ ...base, mensagem: 'x'.repeat(5000) }).pedido.mensagem.length, 1000);
});

test('limitador barra o excesso dentro da janela e libera depois', () => {
  const permitir = criarLimitador();
  for (let i = 0; i < 3; i++) assert.equal(permitir('ip', 3, 1000, 100), true);
  assert.equal(permitir('ip', 3, 1000, 200), false);
  assert.equal(permitir('outro', 3, 1000, 200), true);
  assert.equal(permitir('ip', 3, 1000, 1500), true);
});

test('respostas do n8n são filtradas, cortadas e limitadas a três', () => {
  assert.deepEqual(extrairRespostas({ respostas: ['a', ' ', 3, 'b', 'c', 'd'] }), ['a', 'b', 'c']);
  assert.equal(extrairRespostas({ respostas: ['y'.repeat(4000)] })[0].length, 1500);
  assert.deepEqual(extrairRespostas(null), []);
});

test('opções de horário são filtradas, cortadas e limitadas a quatro', () => {
  assert.deepEqual(extrairOpcoes({ opcoes: ['Segunda, 07/12 às 10h', ' ', 3, 'b', 'c', 'd', 'e'] }), ['Segunda, 07/12 às 10h', 'b', 'c', 'd']);
  assert.equal(extrairOpcoes({ opcoes: ['y'.repeat(200)] })[0].length, 40);
  assert.deepEqual(extrairOpcoes({}), []);
  assert.deepEqual(extrairOpcoes(null), []);
});

test('só as origens do site são aceitas', () => {
  assert.equal(origemPermitida('https://www.agencia24por7.com'), true);
  assert.equal(origemPermitida('https://evil.example'), false);
  assert.equal(origemPermitida(undefined), false);
});
