const TAG_CONSENTIMENTO_MARKETING = "consentimento-marketing";
const ORIGENS_COM_CONSENTIMENTO_DE_CONTATO = ["painel-fim-de-pagina", "chat-do-site"];

function decidirEnviosDoNegocio({ gclid, fbclid, fbp }) {
  return {
    googleAds: Boolean(gclid),
    meta: Boolean(fbclid || fbp),
    motivoMeta: fbclid || fbp ? null : "sem_identificador_de_anuncio",
  };
}

function tagsRdStation({ gclid, fbclid, utm_content, utm_term, marketingConsent }) {
  const tags = ["site-agencia247", "formulario-contato"];
  if (marketingConsent === true) {
    tags.push(TAG_CONSENTIMENTO_MARKETING);
    if (gclid) tags.push(`gclid:${gclid}`);
    if (fbclid) tags.push(`fbclid:${fbclid}`);
  }
  if (utm_content) tags.push(`utm_content:${utm_content}`);
  if (utm_term) tags.push(`utm_term:${utm_term}`);
  return tags;
}

function validarCorpoDoPainel(corpo) {
  if (!corpo || !ORIGENS_COM_CONSENTIMENTO_DE_CONTATO.includes(corpo.origem)) return null;
  if (corpo.site) return "spam";
  if (corpo.consentimentoContato !== true) return "consentimento_contato_obrigatorio";
  return null;
}

module.exports = { TAG_CONSENTIMENTO_MARKETING, decidirEnviosDoNegocio, tagsRdStation, validarCorpoDoPainel };
