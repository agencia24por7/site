const TAG_CONSENTIMENTO_MARKETING = "consentimento-marketing";

function nomesDeTags(lista) {
  if (!Array.isArray(lista)) return [];
  return lista.map((t) => (typeof t === "string" ? t : t && t.name)).filter(Boolean);
}

function dealTemConsentimentoMarketing(deal) {
  if (!deal) return false;
  const contatos = Array.isArray(deal.contacts) ? deal.contacts : [];
  const todas = [].concat(nomesDeTags(deal.deal_tags), nomesDeTags(deal.tags), ...contatos.map((c) => nomesDeTags(c && c.tags)));
  return todas.includes(TAG_CONSENTIMENTO_MARKETING);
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
  if (!corpo || corpo.origem !== "painel-fim-de-pagina") return null;
  if (corpo.site) return "spam";
  if (corpo.consentimentoContato !== true) return "consentimento_contato_obrigatorio";
  return null;
}

module.exports = { TAG_CONSENTIMENTO_MARKETING, dealTemConsentimentoMarketing, tagsRdStation, validarCorpoDoPainel };
