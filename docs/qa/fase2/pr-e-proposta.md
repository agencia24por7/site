# PR-E: Protecao da Cloud Function submitLead

## Estado atual
- Endpoint publico sem autenticacao, rate limit ou CORS restrito
- Qualquer pessoa pode enviar leads falsos via POST
- Sem validacao de formato (email, tamanho de campos)
- CORS: `true` (aceita qualquer origem)

## Proposta

### 1. Firebase App Check com reCAPTCHA Enterprise (invisivel)

**Frontend (index.html):**
- Inicializar Firebase App Check com provider reCAPTCHA Enterprise
- Obter token antes do fetch e enviar no header `X-Firebase-AppCheck`
- Fallback: se App Check falhar, enviar sem token (a function aceita mas loga)

**Backend (functions/index.js):**
- Validar o token App Check via `firebase-admin/app-check`
- Rejeitar requisicoes sem token valido com 401
- Modo gradual: logar invalidos por 1 semana antes de bloquear

**Impacto no formulario:**
- Invisivel para o usuario (sem checkbox)
- Adiciona ~50ms ao primeiro envio (obter token)
- Requer SDK do Firebase no frontend (~15 KB gzip)

### 2. Rate limit por IP

**Backend:**
- Usar `firebase-functions-rate-limiter` ou implementar com Firestore
- Limite: 5 requests por IP por minuto, 20 por hora
- Resposta 429 com `Retry-After` header

**Impacto:**
- Nenhum para uso normal (1 envio por visita)
- Bloqueia scripts automatizados

### 3. CORS restrito

**Backend (functions/index.js L165):**
Trocar `cors: true` por:
```js
cors: [
  "https://www.agencia24por7.com",
  "https://agencia24por7.com",
  /^https:\/\/agencia-24-7--.*\.web\.app$/
]
```

**Impacto:**
- Nenhum para o site publicado
- Previews continuam funcionando (regex)
- Bloqueia chamadas de outros dominios

### 4. Honeypot field

**Frontend:**
- Campo oculto `<input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px">`
- CSS: `display:none` para screen readers tambem ignorarem

**Backend:**
- Se `req.body.website` tiver valor, rejeitar silenciosamente (200 OK sem processar)

**Impacto:**
- Zero para usuarios reais (campo invisivel)
- Bloqueia bots simples que preenchem todos os campos

### 5. Validacao e sanitizacao

**Backend:**
- Email: regex basico `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, max 254 chars
- Nome: max 200 chars, strip HTML tags
- Telefone: 8-15 digitos apos limpeza
- Mensagem: max 2000 chars, strip HTML tags
- UTMs: max 100 chars cada

**Impacto:**
- Rejeita dados invalidos com 400 e mensagem clara
- Previne injection no email de notificacao

## Plano de teste

1. **Unitarios:** validacao de cada campo (formato, tamanho, caracteres especiais)
2. **Integracao:** Firebase Emulator com App Check mockado
3. **Rate limit:** enviar 6 requests em sequencia, confirmar 429 na 6a
4. **CORS:** tentar fetch de outro dominio, confirmar bloqueio
5. **Honeypot:** enviar com campo website preenchido, confirmar rejeicao silenciosa
6. **Regressao:** formulario do site no preview com todos os campos, confirmar lead no RD Station e evento na Meta

## Ordem de implementacao

1. Validacao/sanitizacao no servidor (bloqueia payloads invalidos imediatamente)
2. Honeypot field (bloqueia bots simples, zero impacto para usuarios)
3. Rate limit por IP (bloqueia automacao, requer Firestore)
4. App Check com reCAPTCHA invisivel (bloqueia bots sofisticados, requer SDK)
5. CORS restrito (ultimo porque NAO bloqueia requisicoes fora do navegador;
   curl, Postman e scripts ignoram CORS. Util apenas como camada extra.)

Justificativa da ordem: CORS e frequentemente superestimado como protecao.
Ele so afeta chamadas via fetch/XHR em navegadores. Um atacante usa curl ou
um script server-side e ignora CORS completamente. As camadas anteriores
(validacao, honeypot, rate limit, App Check) protegem contra ataques reais.

## Estimativa: 4-5 commits no PR-E
