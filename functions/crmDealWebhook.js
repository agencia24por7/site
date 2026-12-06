const { onRequest } = require("firebase-functions/v2/https");
const { defineString } = require("firebase-functions/params");
const crypto = require("crypto");
const { dealTemConsentimentoMarketing } = require("./consentimento");

const RD_CRM_TOKEN = defineString("RD_CRM_TOKEN", { default: "" });
const CRM_WEBHOOK_SECRET = defineString("CRM_WEBHOOK_SECRET", { default: "" });
const GOOGLE_ADS_CUSTOMER_ID = defineString("GOOGLE_ADS_CUSTOMER_ID", { default: "3466336997" });
const GOOGLE_ADS_LOGIN_CUSTOMER_ID = defineString("GOOGLE_ADS_LOGIN_CUSTOMER_ID", { default: "6027801803" });
const GOOGLE_ADS_DEVELOPER_TOKEN = defineString("GOOGLE_ADS_DEVELOPER_TOKEN", { default: "" });
const GOOGLE_ADS_OAUTH_CLIENT_ID = defineString("GOOGLE_ADS_OAUTH_CLIENT_ID", { default: "" });
const GOOGLE_ADS_OAUTH_CLIENT_SECRET = defineString("GOOGLE_ADS_OAUTH_CLIENT_SECRET", { default: "" });
const GOOGLE_ADS_REFRESH_TOKEN = defineString("GOOGLE_ADS_REFRESH_TOKEN", { default: "" });
const GOOGLE_ADS_CONVERSION_ACTION_VENDA_ID = defineString("GOOGLE_ADS_CONVERSION_ACTION_VENDA_ID", { default: "7776980376" });
const META_PIXEL_ID = defineString("META_PIXEL_ID", { default: "1842425873858751" });
const META_ACCESS_TOKEN = defineString("META_ACCESS_TOKEN", { default: "" });

const RD_CRM_FIELD_GCLID = defineString("RD_CRM_FIELD_GCLID", { default: "" });
const RD_CRM_FIELD_FBCLID = defineString("RD_CRM_FIELD_FBCLID", { default: "" });
const RD_CRM_FIELD_FBP = defineString("RD_CRM_FIELD_FBP", { default: "" });

const GOOGLE_ADS_API_VERSION = "v22";

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function normalizePhone(telefone) {
  const digits = (telefone || "").replace(/\D/g, "");
  if (!digits) return "";
  const semZeroTrunk = digits.length > 10 && digits.startsWith("0") ? digits.slice(1) : digits;
  return semZeroTrunk.startsWith("55") ? semZeroTrunk : `55${semZeroTrunk}`;
}

function toGoogleAdsDateTime(isoDate) {
  const date = isoDate ? new Date(isoDate) : new Date();
  const offsetMinutes = -180;
  const shifted = new Date(date.getTime() + offsetMinutes * 60000);
  const pad = (n) => String(n).padStart(2, "0");
  const ymd = `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}`;
  const hms = `${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}:${pad(shifted.getUTCSeconds())}`;
  return `${ymd} ${hms}-03:00`;
}

function readCustomField(deal, fieldId) {
  if (!fieldId) return undefined;
  const campos = deal.deal_custom_fields || [];
  const achado = campos.find((c) => c.custom_field_id === fieldId || (c.custom_field || {}).id === fieldId);
  const valor = achado && achado.value;
  return valor === null || valor === "" ? undefined : valor;
}

function firstContactIdentity(deal) {
  const contatos = deal.contacts || [];
  for (const contato of contatos) {
    const email = ((contato.emails || [])[0] || {}).email;
    const telefone = ((contato.phones || [])[0] || {}).phone;
    if (email || telefone) return { email, telefone, nome: contato.name };
  }
  return {};
}

async function fetchDeal(dealId) {
  const token = RD_CRM_TOKEN.value();
  if (!token) throw new Error("RD_CRM_TOKEN não configurado");
  const resp = await fetch(`https://crm.rdstation.com/api/v1/deals/${dealId}?token=${token}`);
  if (!resp.ok) throw new Error(`GET deal ${dealId} devolveu ${resp.status}`);
  return resp.json();
}

async function googleAdsAccessToken() {
  const body = new URLSearchParams({
    client_id: GOOGLE_ADS_OAUTH_CLIENT_ID.value(),
    client_secret: GOOGLE_ADS_OAUTH_CLIENT_SECRET.value(),
    refresh_token: GOOGLE_ADS_REFRESH_TOKEN.value(),
    grant_type: "refresh_token",
  });
  const resp = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const json = await resp.json();
  if (!resp.ok || !json.access_token) {
    throw new Error(`Renovação do token do Google Ads falhou: ${resp.status} ${JSON.stringify(json)}`);
  }
  return json.access_token;
}

async function uploadGoogleAdsConversion({ gclid, valor, quandoFechou, dealId }) {
  if (!gclid) {
    console.log(`Deal ${dealId} sem gclid — nada a enviar ao Google Ads.`);
    return;
  }
  const customerId = GOOGLE_ADS_CUSTOMER_ID.value();
  const accessToken = await googleAdsAccessToken();
  const payload = {
    conversions: [
      {
        gclid,
        conversionAction: `customers/${customerId}/conversionActions/${GOOGLE_ADS_CONVERSION_ACTION_VENDA_ID.value()}`,
        conversionDateTime: toGoogleAdsDateTime(quandoFechou),
        conversionValue: Number(valor) || 0,
        currencyCode: "BRL",
        orderId: `rdcrm_${dealId}`,
      },
    ],
    partialFailure: true,
  };
  const resp = await fetch(
    `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers/${customerId}:uploadClickConversions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "developer-token": GOOGLE_ADS_DEVELOPER_TOKEN.value(),
        "login-customer-id": GOOGLE_ADS_LOGIN_CUSTOMER_ID.value(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );
  const json = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    console.error("Upload de conversão ao Google Ads falhou:", resp.status, JSON.stringify(json));
    return;
  }
  if (json.partialFailureError) {
    console.error("Google Ads aceitou a chamada mas rejeitou a conversão:", JSON.stringify(json.partialFailureError));
    return;
  }
  console.log(`Conversão do deal ${dealId} enviada ao Google Ads:`, JSON.stringify(json.results || json));
}

async function sendMetaPurchase({ fbclid, fbp, email, telefone, nome, valor, quandoFechou, dealId }) {
  const token = META_ACCESS_TOKEN.value();
  if (!token) {
    console.log("META_ACCESS_TOKEN não configurado — pulando Purchase no Meta.");
    return;
  }
  const userData = {};
  if (email) {
    userData.em = [sha256(email.trim().toLowerCase())];
    userData.external_id = [sha256(email.trim().toLowerCase())];
  }
  const telefoneNormalizado = normalizePhone(telefone);
  if (telefoneNormalizado) {
    userData.ph = [sha256(telefoneNormalizado)];
    if (!userData.external_id) userData.external_id = [sha256(telefoneNormalizado)];
  }
  if (nome) {
    const partes = nome.trim().split(/\s+/);
    userData.fn = [sha256(partes[0].toLowerCase())];
    if (partes.length > 1) userData.ln = [sha256(partes.slice(1).join(" ").toLowerCase())];
  }
  if (fbp) userData.fbp = fbp;
  if (fbclid) userData.fbc = `fb.1.${Math.floor(new Date(quandoFechou || Date.now()).getTime() / 1000)}.${fbclid}`;
  userData.country = [sha256("br")];

  if (!userData.em && !userData.ph && !userData.fbc) {
    console.log(`Deal ${dealId} sem identificador utilizável — pulando Purchase no Meta.`);
    return;
  }

  const body = {
    data: [
      {
        event_name: "Purchase",
        event_time: Math.floor(new Date(quandoFechou || Date.now()).getTime() / 1000),
        event_id: `rdcrm_${dealId}`,
        action_source: "other",
        user_data: userData,
        custom_data: { currency: "BRL", value: Number(valor) || 0 },
      },
    ],
    access_token: token,
  };
  const resp = await fetch(`https://graph.facebook.com/v21.0/${META_PIXEL_ID.value()}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    console.error("Purchase no Meta falhou:", resp.status, JSON.stringify(json));
    return;
  }
  console.log(`Purchase do deal ${dealId} enviado ao Meta:`, JSON.stringify(json));
}

exports.crmDealWebhook = onRequest({ region: "us-central1" }, async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  const segredoEsperado = CRM_WEBHOOK_SECRET.value();
  const segredoRecebido = req.headers["x-agencia-webhook-secret"] || req.query.s;
  if (segredoEsperado && segredoRecebido !== segredoEsperado) {
    console.warn("Webhook do CRM recusado: segredo ausente ou incorreto.");
    res.status(401).json({ ok: false, error: "unauthorized" });
    return;
  }

  const corpo = req.body || {};
  const dealId = (corpo.document || {}).id || corpo.id || (corpo.data || {}).id;
  if (!dealId) {
    console.error("Webhook do CRM sem id de negociação. Payload bruto:", JSON.stringify(corpo).slice(0, 2000));
    res.status(200).json({ ok: true, ignored: "sem_deal_id" });
    return;
  }

  try {
    const deal = await fetchDeal(dealId);
    if (deal.win !== true) {
      res.status(200).json({ ok: true, ignored: "deal_nao_ganho", dealId });
      return;
    }

    const gclid = readCustomField(deal, RD_CRM_FIELD_GCLID.value());
    const fbclid = readCustomField(deal, RD_CRM_FIELD_FBCLID.value());
    const fbp = readCustomField(deal, RD_CRM_FIELD_FBP.value());
    const { email, telefone, nome } = firstContactIdentity(deal);
    const valor = deal.amount_total;
    const quandoFechou = deal.closed_at;

    if (!gclid && !fbclid && !email && !telefone) {
      console.warn(`Deal ${dealId} ganho mas sem origem nem contato. Payload do deal:`, JSON.stringify(deal).slice(0, 2000));
    }

    if (!dealTemConsentimentoMarketing(deal)) {
      console.log(`Deal ${dealId} sem a tag consentimento-marketing — Google Ads e Meta não recebem a conversão.`);
      res.status(200).json({ ok: true, ignored: "sem_consentimento_marketing", dealId });
      return;
    }

    const resultados = await Promise.allSettled([
      uploadGoogleAdsConversion({ gclid, valor, quandoFechou, dealId }),
      sendMetaPurchase({ fbclid, fbp, email, telefone, nome, valor, quandoFechou, dealId }),
    ]);
    resultados.forEach((r) => {
      if (r.status === "rejected") console.error(`Deal ${dealId}:`, r.reason);
    });

    res.status(200).json({ ok: true, dealId, valor });
  } catch (err) {
    console.error(`Falha ao processar deal ${dealId}:`, err);
    res.status(200).json({ ok: true, error: "processado_com_falha", dealId });
  }
});
