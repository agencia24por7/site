const { onRequest } = require("firebase-functions/v2/https");
const { defineString } = require("firebase-functions/params");
const { validarPedido, criarLimitador, extrairRespostas, extrairOpcoes, origemPermitida } = require("./chatLogica");

const SDR_CHAT_URL = defineString("SDR_CHAT_URL", { default: "" });
const SDR_CHAT_SEGREDO = defineString("SDR_CHAT_SEGREDO", { default: "" });

const permitir = criarLimitador();
const DEZ_MINUTOS = 10 * 60 * 1000;
const UMA_HORA = 60 * 60 * 1000;
const LIMITE_POR_IP = 20;
const LIMITE_POR_SESSAO = 30;
const LIMITE_GLOBAL = 600;
const TEMPO_MAXIMO_N8N_MS = 55000;

function responder(res, status, corpo) {
  res.set("Cache-Control", "no-store");
  res.status(status).json(corpo);
}

exports.chat = onRequest({ region: "us-central1", timeoutSeconds: 60, maxInstances: 1, concurrency: 40, memory: "256MiB" }, async (req, res) => {
  if (req.method !== "POST") return responder(res, 405, { ok: false, erro: "metodo" });
  if (!origemPermitida(req.get("origin"))) return responder(res, 403, { ok: false, erro: "origem" });

  const validado = validarPedido(req.body);
  if (validado.spam) return responder(res, 200, { ok: true, respostas: [] });
  if (validado.erro) return responder(res, 400, { ok: false, erro: validado.erro });
  const { pedido } = validado;

  const ip = req.ip || "desconhecido";
  const dentroDoLimite =
    permitir(`ip:${ip}`, LIMITE_POR_IP, DEZ_MINUTOS) &&
    permitir(`sessao:${pedido.sessao}`, LIMITE_POR_SESSAO, UMA_HORA) &&
    permitir("global", LIMITE_GLOBAL, UMA_HORA);
  if (!dentroDoLimite) return responder(res, 429, { ok: false, erro: "limite" });

  const url = SDR_CHAT_URL.value();
  const segredo = SDR_CHAT_SEGREDO.value();
  if (!url || !segredo) {
    console.error("chat: SDR_CHAT_URL ou SDR_CHAT_SEGREDO não configurados");
    return responder(res, 503, { ok: false, erro: "indisponivel" });
  }

  try {
    const resposta = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", "X-API-Key": segredo },
      body: JSON.stringify(pedido),
      signal: AbortSignal.timeout(TEMPO_MAXIMO_N8N_MS),
    });
    if (resposta.status === 400) return responder(res, 400, { ok: false, erro: "pedido" });
    if (!resposta.ok) {
      console.error("chat: n8n respondeu", resposta.status);
      return responder(res, 502, { ok: false, erro: "indisponivel" });
    }
    const dados = await resposta.json();
    const respostas = extrairRespostas(dados);
    if (!respostas.length) return responder(res, 502, { ok: false, erro: "indisponivel" });
    return responder(res, 200, { ok: true, respostas, opcoes: extrairOpcoes(dados) });
  } catch (erro) {
    console.error("chat: falha ao falar com o n8n", erro && erro.name);
    return responder(res, 502, { ok: false, erro: "indisponivel" });
  }
});
