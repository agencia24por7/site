# Site da Agência 24/7

Site institucional de uma página. HTML, CSS e JavaScript puros, sem framework.

- **Hospedagem:** Firebase Hosting (`agencia-24-7.web.app` / `www.agencia24por7.com`)
- **Cloud Functions:** `functions/` (Node.js 20) -- formulário de contato, webhook de CRM
- **Deploy:** GitHub Actions a cada merge em `main` (ver `.github/workflows/README.md`)

## Auditoria de UX e rodapé

Relatório completo em `docs/ux-audit/README.md`, com tabela de achados (A/B/C) e plano de execução.

## Sistema visual

O site usa um sistema visual definido em:
- `assets/css/tokens.css` — valores de cor, tipografia, espaço, raio e movimento
- `assets/css/components.css` — blocos reutilizáveis (prefixo `.s-`)
- `docs/design/SISTEMA.md` — regras e tetos
- `docs/design/CONTEUDO.md` — textos aprovados

Para verificar: `node scripts/design-check.mjs --strict`

Regra: nenhum valor bruto (px, hex, rgba, ms) fora de tokens.css.

## Pendências legais

### Banner de cookies (PR separado)

Os seguintes scripts de rastreamento disparam **antes de qualquer consentimento do visitante**:

| Script | ID | Onde |
|--------|----|------|
| Google Analytics 4 (gtag.js) | `G-HCG53EWM1E` | `<head>`, carrega incondicionalmente |
| Google Ads | `AW-18456597202` | Mesma tag gtag.js + conversion no formulário |
| Meta Pixel | `1842425873858751` | `<head>`, dispara `PageView` ao carregar e `Lead` no formulário |

**Ação necessária:** implementar banner de cookies com opt-in que condicione o carregamento desses scripts ao aceite. A Política de Privacidade (`/privacidade`, seção 08) já menciona cookies mas não há mecanismo de consentimento prévio.

### Razão social, CNPJ e endereço

Ainda não constituídos. Quando disponíveis, inserir em:

1. **Rodapé** (`index.html`): descomentar o bloco `<!-- Ponto de inserção futuro: razão social, CNPJ e endereço -->` dentro do `<footer>` e preencher o `<p class="rod-empresa">`.
2. **JSON-LD** (`index.html`, `<script type="application/ld+json">`): adicionar `"taxID"` e `"address"` ao objeto Organization.
3. **Política de Privacidade** (`privacidade.html`, seção 01): substituir "representada por Bruno Abreu" pela razão social e CNPJ.

Cada inserção é um commit de uma linha por arquivo.
