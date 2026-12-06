# Site da Agência 24/7

Site institucional de uma página. HTML, CSS e JavaScript puros, sem framework.

- **Hospedagem:** Firebase Hosting (`agencia-24-7.web.app` / `www.agencia24por7.com`)
- **Cloud Functions:** `functions/` (Node.js 20) -- formulário de contato, webhook de CRM
- **Deploy:** GitHub Actions a cada merge em `main` (ver `.github/workflows/README.md`)

## Auditoria de UX e rodapé

Relatório completo em `docs/ux-audit/README.md`, com tabela de achados (A/B/C) e plano de execução.

## Pendências legais

### Consentimento de cookies (resolvido)

O aceite de cookies segue o Consent Mode v2 e vive em `assets/js/consentimento.js` e `assets/css/consentimento.css`, incluídos em todas as páginas HTML. GA4 (`G-HCG53EWM1E`), Google Ads (`AW-18456597202`), Meta Pixel (`1842425873858751`) e RD Station só carregam depois do aceite da categoria correspondente (análise ou marketing). A escolha fica em `localStorage` (`a247-consentimento`, 12 meses) e é reaberta pelo link "Preferências de cookies" do rodapé. A API de Conversões da Meta (`functions/index.js`) só recebe dados quando o formulário envia `marketingConsent: true`.

Ao criar uma página nova, inclua `consentimento.css`, `contato-flutuante.css`, `consentimento.js` (no `<head>`) e `contato-flutuante.js` (antes de `</body>`), e o link `data-a247-preferencias` no rodapé.

### Razão social, CNPJ e endereço

Ainda não constituídos. Quando disponíveis, inserir em:

1. **Rodapé** (`index.html`): descomentar o bloco `<!-- Ponto de inserção futuro: razão social, CNPJ e endereço -->` dentro do `<footer>` e preencher o `<p class="rod-empresa">`.
2. **JSON-LD** (`index.html`, `<script type="application/ld+json">`): adicionar `"taxID"` e `"address"` ao objeto Organization.
3. **Política de Privacidade** (`privacidade.html`, seção 01): substituir "representada por Bruno Abreu" pela razão social e CNPJ.

Cada inserção é um commit de uma linha por arquivo.
