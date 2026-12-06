/**
 * Cloud Function: submitLead
 * Agência 24/7 — recebe o formulário de contato da landing page e:
 *  1) Envia o evento "Lead" pra API de Conversões do Meta (server-side), com
 *     e-mail/telefone hasheados (SHA-256), deduplicado com o Pixel do navegador
 *     via o mesmo event_id.
 *  2) (Opcional, ativa quando RD_STATION_TOKEN estiver configurado) Envia o
 *     lead pra RD Station.
 *  3) (Opcional, ativa quando GMAIL_USER/GMAIL_APP_PASSWORD estiverem
 *     configurados) Manda um e-mail de notificação pra contato@agencia24por7.com.
 *
 * Nenhuma dessas três integrações derruba a função se falhar — cada uma roda
 * em try/catch isolado, e a resposta ao navegador não espera todas terminarem
 * com sucesso (best-effort).
 */

const { onRequest } = require("firebase-functions/v2/https");
const { defineString } = require("firebase-functions/params");
const crypto = require("crypto");
const { tagsRdStation, validarCorpoDoPainel } = require("./consentimento");

exports.crmDealWebhook = require("./crmDealWebhook").crmDealWebhook;
exports.chat = require("./chat").chat;

// --- Parâmetros de configuração (definidos no deploy via --set-params ou .env) ---
const META_PIXEL_ID = defineString("META_PIXEL_ID", { default: "1842425873858751" });
const META_ACCESS_TOKEN = defineString("META_ACCESS_TOKEN");
const RD_STATION_TOKEN = defineString("RD_STATION_TOKEN", { default: "" });
const GMAIL_USER = defineString("GMAIL_USER", { default: "" });
const GMAIL_APP_PASSWORD = defineString("GMAIL_APP_PASSWORD", { default: "" });
const NOTIFY_TO = defineString("NOTIFY_TO", { default: "contato@agencia24por7.com" });

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function onlyDigits(str) {
  return (str || "").replace(/\D/g, "");
}

async function sendMetaConversion({ nome, email, telefone, eventId, eventSourceUrl, clientIp, userAgent, fbc, fbp }) {
  const token = META_ACCESS_TOKEN.value();
  if (!token) {
    console.warn("META_ACCESS_TOKEN não configurado — pulando envio à API de Conversões.");
    return;
  }

  const userData = {};
  let phoneDigits;
  if (email) userData.em = [sha256(email.trim().toLowerCase())];
  if (telefone) {
    const digits = onlyDigits(telefone);
    // Assume Brasil (+55) se vier sem DDI, e remove um zero-trunk (0DDD...) se houver
    const semZeroTrunk = digits.length > 10 && digits.startsWith("0") ? digits.slice(1) : digits;
    phoneDigits = semZeroTrunk.startsWith("55") ? semZeroTrunk : `55${semZeroTrunk}`;
    userData.ph = [sha256(phoneDigits)];
  }
  if (clientIp) userData.client_ip_address = clientIp;
  if (userAgent) userData.client_user_agent = userAgent;
  if (fbc) userData.fbc = fbc;
  if (fbp) userData.fbp = fbp;
  if (nome) {
    const partes = nome.trim().split(/\s+/);
    userData.fn = [sha256(partes[0].toLowerCase())];
    if (partes.length > 1) userData.ln = [sha256(partes.slice(1).join(" ").toLowerCase())];
  }
  // external_id: identificador estável do lead pro Meta reforçar a correspondência
  // entre eventos (navegador + servidor) — usamos o e-mail (ou telefone) já hasheado.
  if (email) userData.external_id = [sha256(email.trim().toLowerCase())];
  else if (phoneDigits) userData.external_id = [sha256(phoneDigits)];
  // Toda a base é de leads brasileiros (site e formulário só atendem o Brasil) —
  // dado real, não estimado, então é seguro enviar pra ajudar na correspondência.
  userData.country = [sha256("br")];

  const body = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        action_source: "website",
        event_source_url: eventSourceUrl,
        user_data: userData,
        custom_data: { content_name: "Formulário — Landing Page", lead_nome: nome || undefined },
      },
    ],
    access_token: token,
  };

  const pixelId = META_PIXEL_ID.value();
  const resp = await fetch(`https://graph.facebook.com/v21.0/${pixelId}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    console.error("Erro na API de Conversões do Meta:", resp.status, json);
  } else {
    console.log("Evento Lead enviado à API de Conversões do Meta:", json);
  }
}

async function sendToRDStation({ nome, email, telefone, mensagem, marketingConsent, gclid, fbclid, utm_source, utm_medium, utm_campaign, utm_content, utm_term }) {
  const token = RD_STATION_TOKEN.value();
  if (!token) {
    console.log("RD_STATION_TOKEN não configurado — pulando envio ao RD Station.");
    return;
  }
  // API clássica de conversões do RD Station Marketing (token público, plano gratuito).
  // Confirmado funcionando em 17/09/2026 via teste manual (curl).
  const tags = tagsRdStation({ gclid, fbclid, utm_content, utm_term, marketingConsent });

  const payload = {
    token_rdstation: token,
    identificador: "formulario-site-agencia247",
    email,
    nome,
    telefone,
    mobile_phone: telefone,
    tags,
  };
  if (utm_source) payload.traffic_source = utm_source;
  if (utm_medium) payload.traffic_medium = utm_medium;
  if (utm_campaign) payload.traffic_campaign = utm_campaign;
  // RD não tem campo nativo pra "mensagem" na API de conversões — por ora
  // ela vai só no e-mail de notificação (ver sendEmailNotification abaixo).

  try {
    const resp = await fetch("https://www.rdstation.com.br/api/1.3/conversions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const text = await resp.text();
    if (!resp.ok) console.error("Erro ao enviar lead pro RD Station:", resp.status, text);
    else console.log("Lead enviado ao RD Station:", text);
  } catch (err) {
    console.error("Falha ao enviar lead pro RD Station:", err);
  }
}

async function sendEmailNotification({ nome, email, telefone, mensagem }) {
  const user = GMAIL_USER.value();
  const pass = GMAIL_APP_PASSWORD.value();
  if (!user || !pass) {
    console.log("GMAIL_USER/GMAIL_APP_PASSWORD não configurados — pulando e-mail de notificação.");
    return;
  }
  const nodemailer = require("nodemailer");
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
  await transporter.sendMail({
    from: `"Site Agência 24/7" <${user}>`,
    to: NOTIFY_TO.value(),
    subject: `Novo lead do site: ${nome || "sem nome"}`,
    text: `Nome: ${nome || "-"}\nE-mail: ${email || "-"}\nTelefone: ${telefone || "-"}\nMensagem: ${mensagem || "-"}`,
  });
}

exports.submitLead = onRequest({ cors: true, region: "us-central1" }, async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  const { nome, email, telefone, mensagem, eventId, marketingConsent, fbc, fbp, gclid, fbclid, utm_source, utm_medium, utm_campaign, utm_content, utm_term } = req.body || {};

  const rejeitado = validarCorpoDoPainel(req.body);
  if (rejeitado) {
    res.status(400).json({ ok: false, error: rejeitado });
    return;
  }

  if (!email && !telefone) {
    res.status(400).json({ ok: false, error: "informe ao menos e-mail ou telefone" });
    return;
  }

  const clientIp = (req.headers["x-forwarded-for"] || req.ip || "").toString().split(",")[0].trim();
  const userAgent = req.headers["user-agent"];
  const eventSourceUrl = req.headers.referer || "https://www.agencia24por7.com/";
  const finalEventId = eventId || crypto.randomUUID();
  // Se o cookie _fbc ainda não existia (Pixel carregou depois do clique), monta a
  // partir do fbclid da URL, no mesmo formato que o Pixel usaria.
  const finalFbc = fbc || (fbclid ? `fb.1.${Math.floor(Date.now() / 1000)}.${fbclid}` : undefined);

  const results = await Promise.allSettled([
    marketingConsent === true
      ? sendMetaConversion({ nome, email, telefone, eventId: finalEventId, eventSourceUrl, clientIp, userAgent, fbc: finalFbc, fbp })
      : Promise.resolve(),
    sendToRDStation({ nome, email, telefone, mensagem, marketingConsent, gclid, fbclid, utm_source, utm_medium, utm_campaign, utm_content, utm_term }),
    sendEmailNotification({ nome, email, telefone, mensagem }),
  ]);

  results.forEach((r, i) => {
    if (r.status === "rejected") {
      console.error(`Etapa ${i} falhou:`, r.reason);
    }
  });

  res.json({ ok: true, eventId: finalEventId });
});

// --- POST /erro: recebe erros de JS do navegador ---
// Grava com console.error estruturado (Cloud Logging, sem custo extra de Firestore).
// Limite: ≤ 4 KB, 30 req/min por IP (best-effort via mapa em memória).
const erroLimite = new Map();
exports.erro = onRequest({ cors: true, region: "us-central1" }, async (req, res) => {
  if (req.method !== "POST") { res.status(405).end(); return; }
  const contentLength = parseInt(req.headers["content-length"] || "0", 10);
  if (contentLength > 4096) { res.status(413).end(); return; }
  const ip = (req.headers["x-forwarded-for"] || req.ip || "").toString().split(",")[0].trim();
  const agora = Date.now();
  const hist = erroLimite.get(ip) || [];
  const recente = hist.filter(function (t) { return agora - t < 60000; });
  if (recente.length >= 30) { res.status(429).end(); return; }
  recente.push(agora);
  erroLimite.set(ip, recente);
  try {
    const dados = req.body || {};
    console.error("[24por7-erro]", JSON.stringify({
      msg: dados.msg, src: dados.src, linha: dados.linha, col: dados.col,
      modulo: dados.modulo, tema: dados.tema, largura: dados.largura,
      url: dados.url, stack: (dados.stack || "").slice(0, 500),
      ip: ip, ts: dados.ts
    }));
  } catch (_) { /* best-effort */ }
  res.status(204).end();
});
