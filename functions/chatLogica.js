const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ORIGENS_PERMITIDAS = [
  "https://www.agencia24por7.com",
  "https://agencia24por7.com",
  "https://agencia-24-7.web.app",
  "https://agencia-24-7.firebaseapp.com",
];
const MAX_MENSAGEM = 1000;
const MAX_RESPOSTAS = 3;
const MAX_TEXTO_RESPOSTA = 1500;
const MAX_OPCOES = 4;
const MAX_TEXTO_OPCAO = 40;

function texto(valor, max) {
  return String(valor == null ? "" : valor)
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function telefoneValido(valor) {
  let digitos = String(valor || "").replace(/\D/g, "");
  if (digitos.length > 11 && digitos.startsWith("55")) digitos = digitos.slice(2);
  if (digitos.length !== 10 && digitos.length !== 11) return false;
  if (digitos[0] === "0" || digitos[1] === "0") return false;
  if (digitos.length === 11 && digitos[2] !== "9") return false;
  return true;
}

function origemPermitida(origem) {
  return ORIGENS_PERMITIDAS.includes(origem);
}

function validarPedido(corpo) {
  if (!corpo || typeof corpo !== "object" || Array.isArray(corpo)) return { erro: "corpo" };
  if (corpo.website) return { spam: true };
  const sessao = String(corpo.sessao || "");
  const nome = texto(corpo.nome, 80);
  const email = texto(corpo.email, 120).toLowerCase();
  const mensagem = texto(corpo.mensagem, MAX_MENSAGEM);
  const primeira = corpo.primeira === true;
  if (!UUID.test(sessao)) return { erro: "sessao" };
  if (nome.length < 2) return { erro: "nome" };
  if (!telefoneValido(corpo.whatsapp)) return { erro: "whatsapp" };
  if (!EMAIL.test(email)) return { erro: "email" };
  if (!mensagem) return { erro: "mensagem" };
  if (primeira && corpo.aceite !== true) return { erro: "aceite" };
  return { pedido: { sessao, nome, whatsapp: String(corpo.whatsapp).replace(/\D/g, "").slice(0, 15), email, mensagem, primeira } };
}

function criarLimitador() {
  const registros = new Map();
  return function permitir(chave, limite, janelaMs, agora = Date.now()) {
    const recentes = (registros.get(chave) || []).filter((momento) => agora - momento < janelaMs);
    if (recentes.length >= limite) {
      registros.set(chave, recentes);
      return false;
    }
    recentes.push(agora);
    registros.set(chave, recentes);
    if (registros.size > 5000) {
      for (const [k, v] of registros) {
        if (!v.some((momento) => agora - momento < janelaMs)) registros.delete(k);
      }
    }
    return true;
  };
}

function extrairRespostas(resposta) {
  const lista = resposta && Array.isArray(resposta.respostas) ? resposta.respostas : [];
  return lista
    .filter((item) => typeof item === "string")
    .map((item) => item.trim().slice(0, MAX_TEXTO_RESPOSTA))
    .filter(Boolean)
    .slice(0, MAX_RESPOSTAS);
}

function extrairOpcoes(resposta) {
  const lista = resposta && Array.isArray(resposta.opcoes) ? resposta.opcoes : [];
  return lista
    .filter((item) => typeof item === "string")
    .map((item) => item.trim().slice(0, MAX_TEXTO_OPCAO))
    .filter(Boolean)
    .slice(0, MAX_OPCOES);
}

module.exports = { ORIGENS_PERMITIDAS, validarPedido, criarLimitador, extrairRespostas, extrairOpcoes, origemPermitida, telefoneValido };
