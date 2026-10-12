# Auditoria da Cloud Function submitLead

Arquivo: functions/index.js (linhas 1-199)
Endpoint: https://us-central1-agencia-24-7.cloudfunctions.net/submitLead

## Validacao e sanitizacao

| Item | Estado | Risco |
|------|--------|-------|
| Metodo HTTP | Valida POST, rejeita outros com 405 | OK |
| Campos obrigatorios | Exige email OU telefone (L173-176) | OK |
| Sanitizacao de email | Apenas trim+lowercase para hash (L48) | MEDIO: nao valida formato |
| Sanitizacao de telefone | Remove nao-digitos (L36, L50-53) | OK |
| Sanitizacao de nome | Apenas trim+split (L60-63) | MEDIO: nao limita tamanho |
| Sanitizacao de mensagem | Nenhuma (vai direto pro email) | ALTO: HTML injection no email |
| Campos UTM/gclid/fbclid | Passados diretamente para RD Station | MEDIO: nao validados |

## Limite de requisicoes (rate limiting)

**NAO EXISTE.** A function usa `onRequest({ cors: true })` sem rate limit.
Qualquer pessoa pode fazer milhares de POSTs/segundo, gerando:
- Spam de emails para contato@agencia24por7.com
- Leads falsos no RD Station
- Eventos falsos na Meta Conversions API e no Google Ads
- Custo de Cloud Function (invocacoes + egress)

Risco: **CRITICO**

## CORS

`cors: true` aceita qualquer origem. Deveria ser restrito a:
- `https://www.agencia24por7.com`
- `https://agencia-24-7.web.app`
- `https://agencia-24-7--*.web.app` (previews)

Risco: **ALTO**

## Protecao contra spam

| Mecanismo | Presente? |
|-----------|-----------|
| Honeypot field | NAO |
| reCAPTCHA | NAO |
| Firebase App Check | NAO |
| Rate limiting | NAO |
| IP blocking | NAO |

Risco: **CRITICO** (endpoint publico sem nenhuma protecao)

## Tratamento de erro

| Item | Estado |
|------|--------|
| Resposta de sucesso | `{ ok: true, eventId }` (L198) | OK |
| Resposta de erro de validacao | `{ ok: false, error: "..." }` com status 400/405 | OK |
| Erro interno | Promise.allSettled nao derruba a function (L186-196) | OK |
| Exposicao de detalhes | console.error com dados internos (L96, L138, L193-195) | BAIXO (logs, nao resposta) |
| Resposta sempre 200 apos validacao | Mesmo se TODAS as integracoes falharem, retorna 200 OK | MEDIO |

## Recomendacoes (PR separado, nao alterar a function neste PR)

1. **CRITICO: Adicionar Firebase App Check** ou reCAPTCHA v3 para bloquear bots
2. **CRITICO: Rate limiting** via Cloud Functions rate limiter ou middleware
3. **ALTO: Restringir CORS** ao dominio canonico e previews
4. **MEDIO: Validar formato de email** (regex basico)
5. **MEDIO: Limitar tamanho dos campos** (nome max 200, mensagem max 2000)
6. **MEDIO: Sanitizar mensagem** para o corpo do email (escapar HTML)
7. **BAIXO: Honeypot field** como camada adicional anti-spam
