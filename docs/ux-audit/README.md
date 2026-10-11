# Auditoria UX + Footer + Codigo -- Site Agencia 24/7

Data: 2026-10-10 | Branch: `feat/ux-footer-polish`

## Screenshots

- `before/` e `after/`: gerar via preview do PR no Firebase Hosting (link no PR #9).
  Breakpoints: 1440px desktop e 390px mobile, temas dia e noite.
  Comando sugerido: `npx playwright screenshot --viewport-size=1440,900 <url> before/desktop-dia.png`

---

## Tabela consolidada de achados

| ID | Secao | Papel | Achado | Evidencia (linha) | Sev | Proposta | Esforco |
|----|-------|-------|--------|--------------------|-----|----------|---------|
| A01 | Hero | A | Subtitulo repete a meta description quase literalmente | L13, L573 | P1 | Reescrever o sub para complementar o titulo | S |
| A02 | Solucoes+Hero | A | Mini-cards nos paineis repetem texto exato das notificacoes vivas (4x) | L629-702 vs L950-954 | P1 | Mini-cards devem mostrar exemplos diferentes | M |
| A03 | Solucoes | A | "O agente nesta etapa" repetido 4x identico como rotulo | L627, L650, L673, L696 | P2 | Variar por etapa | S |
| A04 | Global | A | 15 pontos de contato WhatsApp/chat -- excesso dilui urgencia | L559-L1367 | P0 | Reduzir: nav(1), hero(1), sol-fim(1), contato(1+escolhas), rodape(1), FAB condicional | M |
| A05 | Hero | A | 3 CTAs primarios visiveis ao mesmo tempo no primeiro viewport | L559, L575, L1367 | P0 | FAB escondido via IntersectionObserver quando CTA big visivel; nav CTA pode ser .btn.sec | S |
| A06 | Hero | A | 3 animacoes de loop continuo competem (notifs, particulas, pin-video) | L947-1245 | P1 | Pin-video pode ser estatico ou mover para Solucoes | L |
| A07 | Operacao | A | Email simulado sem selo "exemplo" | L739-752 | P1 | Adicionar chip "exemplo" no header do email | S |
| A08 | Global | A | Brilho de borda (vidro::before) aplicado a TODOS os .vidro | L266 | P1 | Restringir a notificacao e hero card | S |
| A09 | Ritmo | A | Espacamento entre secoes sem escala (10/20/30 top, 26/40/60 bottom) | L174, L217, L227, L318 | P2 | Adotar escala padrao com variavel --secao-gap | S |
| A10 | Mobile | A | Canvas de particulas antes do titulo (order:-1) no mobile | L361 | P1 | Esconder canvas ou mover para depois do card no mobile | S |
| A11 | Microcopy | A | 4 familias de verbos nos CTAs (Falar, Conhecer, Conversar, Montar) | L575-710 | P2 | Padronizar em 2 familias | S |
| A12 | Conversao | A | FAB abre chat com 3 interacoes ate conversar | L1367-1554 | P1 | Oferecer opcao "Ir direto pro WhatsApp" no pre-chat | S |
| A13 | Contato | A | Secao contato com excesso de opcoes (2 caminhos + 5 escolhas + formulario) | L792-830 | P1 | CTA principal + formulario colapsado, escolhas ja resolvidas em Solucoes | M |
| B01 | HTML | B | `data-design="deserto-digital"` sem uso funcional | L2 | P1 | Remover atributo | S |
| B02 | HTML | B | Comentario "DESERTO DIGITAL" no topo | L3-8 | P2 | Remover ou mover para doc | S |
| B03 | CSS | B | Prefixo `--deserto-*` em ~40 variaveis | L30-64 | P2 | Renomear para prefixo neutro (ex: `--t-*`) | M |
| B04 | CSS | B | `color-scheme:dark` duplicado (dia e noite) | L50, L63 | P2 | Remover da L63 | S |
| B05 | CSS | B | `.agente canvas` declarado duas vezes com sobreposicao | L157, L159 | P1 | Unificar | S |
| B06 | CSS | B | `.agente{justify-self:center}` duplicado no mesmo media query | L361, L369 | P2 | Remover L369 | S |
| B07 | CSS | B | `.fecho{grid-template-columns:1fr}` duplicado no mesmo media query | L363, L367 | P2 | Remover L367 | S |
| B08 | CSS | B | Tres blocos `@media (max-width:760px)` separados | L83, L381, L424 | P2 | Consolidar | S |
| B09 | CSS | B | Dois blocos `:root` separados (variaveis + chat legado) | L30, L448 | P2 | Documentar ou consolidar | S |
| B10 | CSS | B | `.pin-video .rever` estiliza elemento inexistente | L303 | P1 | Remover regra morta | S |
| B11 | HTML | B | HTML estatico da notificacao repete AVISOS[0] do JS | L590-604 vs L951 | P1 | Adicionar comentario fallback | S |
| B12 | JS | B | setInterval do feed sem `document.hidden` | L902 | P1 | Adicionar guarda | S |
| B13 | JS | B | Duas implementacoes de UUID (formulario + chat) | L1289, L1408 | P2 | Extrair funcao unica | S |
| B14 | JS | B | rAF do agente roda indefinidamente mesmo fora da viewport | L1238 | P2 | Parar rAF quando inativo | M |
| C01 | Formulario | C | Sem texto de consentimento LGPD junto ao botao de envio | L818 | P0 | Adicionar frase com link para /privacidade | S |
| C02 | Cookies | C | GA4 + Google Ads + Meta Pixel ativos sem banner de cookies | L512-538 | P0 | Implementar banner de cookies com opt-in | M |
| C03 | Rodape | C | Instagram oculto (variavel INSTAGRAM vazia) | L852 | P1 | Preencher com https://www.instagram.com/sou24por7 | S |
| C04 | HEAD | C | Sem `<link rel="canonical">` | - | P1 | Adicionar canonical para www.agencia24por7.com | S |
| C05 | HEAD | C | Sem favicon | - | P1 | Adicionar favicon | S |
| C06 | HEAD | C | Sem Open Graph tags | - | P1 | Adicionar og:title, og:description, og:image, og:url, og:type | S |
| C07 | HEAD | C | Sem JSON-LD Organization | - | P1 | Adicionar schema Organization | S |
| C08 | HEAD | C | Sem `<meta name="theme-color">` | - | P2 | Adicionar para os dois temas | S |
| C09 | HEAD | C | Sem Twitter Card tags | - | P2 | Adicionar twitter:card, twitter:title, etc. | S |
| C10 | Rodape | C | Copyright com ano hardcoded 2026 | L843 | P2 | Trocar por ano dinamico via JS | S |

---

## Proposta do rodape

**Texto final:**

```
24/7
Sua midia paga trabalhando enquanto voce dorme.

WhatsApp  ·  contato@agencia24por7.com  ·  @sou24por7

Solucoes  ·  Como funciona  ·  Contato

(c) {ano dinamico} Agencia 24/7  ·  Politica de Privacidade  ·  Exclusao de dados

<!-- Ponto de insercao: razao social, CNPJ, endereco (PR separado) -->
```

**Frase de consentimento no formulario:**
> Ao enviar, voce concorda com a nossa Politica de Privacidade e autoriza o contato pelo e-mail e WhatsApp informados.

**JSON-LD Organization:**
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Agencia 24/7",
  "url": "https://www.agencia24por7.com",
  "sameAs": ["https://www.instagram.com/sou24por7"],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+55-81-99294-4339",
    "contactType": "sales",
    "areaServed": "BR",
    "availableLanguage": "Portuguese"
  }
}
```
Nota: campo `logo` omitido porque nao existe arquivo de logo em `assets/`. Adicionar quando disponivel.

---

## Perguntas abertas

1. **Logo**: Existe um arquivo de logo da 24/7 (PNG/SVG) para usar no JSON-LD `logo` e eventualmente no rodape? Se nao, deixamos sem.
2. **Banner de cookies (C02)**: A implementacao de um banner de cookies com opt-in que bloqueia GA4/Ads/Pixel antes do aceite e um esforco medio. Deseja implementar agora neste PR ou em PR separado?
3. **Favicon (C05)**: Existe um favicon ou devo gerar um a partir do logotipo "24/7" em Space Mono?
4. **OG Image (C06)**: Existe uma imagem 1200x630 para Open Graph ou devo usar a `cena-dia.webp` existente (2560px, precisaria de crop)?
5. **Reducao de CTAs (A04)**: A proposta e remover os CTAs individuais dos 4 paineis de Solucoes (manter apenas o "Montar minha operacao" no sol-fim). Confirma?
6. **Pin-video no hero (A06)**: Mover o pin-video para a secao Solucoes > Converter ou torna-lo estatico? Qual prefere?

---

## Plano de execucao (apos aprovacao)

| Ordem | Commit | Achados | Arquivos |
|-------|--------|---------|----------|
| 1 | `fix(site): adiciona consentimento LGPD no formulario` | C01 | index.html |
| 2 | `feat(site): redesenha rodape com contato, legal e ano dinamico` | C03, C10, rodape | index.html |
| 3 | `fix(site): adiciona canonical, OG, theme-color, JSON-LD e favicon` | C04, C05, C06, C07, C08, C09 | index.html, assets/ |
| 4 | `refactor(site): remove resquicios Deserto Digital e CSS morto` | B01, B02, B05, B10 | index.html |
| 5 | `refactor(site): consolida media queries e remove duplicacoes` | B06, B07, B08 | index.html |
| 6 | `fix(site): adiciona document.hidden ao feed e comenta fallback notif` | B11, B12 | index.html |
| 7 | `refactor(site): adiciona selo exemplo no email e ajusta hierarquia do vidro` | A07, A08 | index.html |
| 8 | `feat(site): FAB condicional via IntersectionObserver` | A05 | index.html |
| 9 | `feat(site): banner de cookies com opt-in` | C02 | index.html |
| 10 | `refactor(site): ajustes de microcopy, espacamento e mobile` | A01, A03, A09, A10, A11 | index.html |
