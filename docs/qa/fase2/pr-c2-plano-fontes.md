# PR C2 -- Plano de fontes (self-host Nunito + limpeza)

Data da analise: 2026-10-09
Arquivo principal: `index.html` (CSS inline no `<style>`)
Arquivos secundarios: `legal.css`, `privacidade.html`, `exclusao-de-dados.html`

---

## 1. Inventario completo de fontes

### 1.1 Google Fonts -- link externo

| Pagina | URL | Familias / pesos |
|--------|-----|-------------------|
| `index.html` (linha 45) | `https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700;800&family=Space+Mono:wght@400;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap` | Nunito 300 400 600 700 800, Space Mono 400 700, IBM Plex Sans 400 500 600 |
| `privacidade.html` (linha 9) | `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap` | IBM Plex Sans 400 500 600, Space Mono 400 700 |
| `exclusao-de-dados.html` (linha 9) | mesma URL de privacidade | IBM Plex Sans 400 500 600, Space Mono 400 700 |

Preconnects em `index.html` (linhas 43-44):
```
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

### 1.2 Declaracoes `font-family` no CSS

| Seletor | Linha | Familia declarada | Fallback |
|---------|-------|-------------------|----------|
| `body` | 108 | `"Nunito"` | `system-ui, -apple-system, sans-serif` |
| `.btn` | 154 | `"Nunito"` (via shorthand `font:`) | `sans-serif` |
| `.mk` (logotipo) | 126 | `"Space Mono"` | `ui-monospace, monospace` |
| `.feed .line` | 229 | `"Space Mono"` | `ui-monospace, monospace` |
| `.p-num` | 363 | `"Space Mono"` | `ui-monospace, monospace` |
| `.lead-form label` | 525 | `"Space Mono"` | `ui-monospace, monospace` |
| `.wa-zap-link` | 566 | `"Space Mono"` | `ui-monospace, monospace` |
| `.et-bt` | 288 | `font: inherit` (herda Nunito do body) | -- |
| `.feed-mais` | 369 | `font: inherit` (herda Nunito do body) | -- |
| `.lead-form input/textarea` | 526 | `font: inherit` (herda Nunito do body) | -- |

Em `legal.css` (paginas legais):

| Seletor | Linha | Familia declarada | Fallback |
|---------|-------|-------------------|----------|
| `body` | 10 | `"IBM Plex Sans"` | `system-ui, -apple-system, sans-serif` |
| `.brand` | 18 | `"Space Mono"` | `ui-monospace, monospace` |
| `.back` | 21 | `"Space Mono"` | `ui-monospace, monospace` |
| `.lbl` | 26 | `"Space Mono"` | `ui-monospace, monospace` |
| `h2 span` | 33 | `"Space Mono"` | `ui-monospace, monospace` |
| `th` | 48 | `"Space Mono"` | `ui-monospace, monospace` |
| `footer` | 54 | `"Space Mono"` | `ui-monospace, monospace` |

### 1.3 Resumo por familia

| Familia | Onde e usada | Observacao |
|---------|-------------|------------|
| **Nunito** | `index.html` -- corpo inteiro (body, botoes, titulos, paragrafos) | Fonte principal do site |
| **Space Mono** | `index.html` -- logotipo `.mk`, feed de logs, numeracao de principios, labels do formulario, link do WhatsApp. `legal.css` -- brand, labels, headers, tabelas, footer | Fonte de apoio monospacada |
| **IBM Plex Sans** | Somente nas paginas legais (`privacidade.html`, `exclusao-de-dados.html`) via `legal.css` body. **Nao e usada em `index.html`** apesar de ser carregada la. | Peso morto no `index.html` |

---

## 2. Nunito -- detalhamento

### 2.1 Pesos em uso

| Peso | Onde |
|------|------|
| **300** (Light) | `h1` (linha 176: `font-weight:300`), `h2` nos paineis (linha 221, 264: `font-weight:300`), `h2` do fechamento (linha 264: `font-weight:300`) |
| **400** (Regular) | Body (linha 108: sem peso explicito = 400), paragrafos, sub-textos |
| **600** (SemiBold) | `.links a` (linha 146), `.rod-contato a` / `.rod-legal a` / `.rod-links a` (linhas 270-273, 396) |
| **700** (Bold) | `.btn` (linha 154), `.feed .line b` (linha 232), varios `font-weight:700` em cards e notificacoes |
| **800** (ExtraBold) | `h1 strong` (linha 177), `.status b` (linha 214), `.card h3` (linha 258), `.et-nome` (linha 294), varios destaques |

### 2.2 Subset e caracteres

O link do Google Fonts nao especifica subset -- o padrao e `latin`. Para portugues brasileiro, `latin` cobre todos os caracteres necessarios (incluindo acentuados: a-c-e-i-o-u com diacriticos, c-cedilha, til).

O subset `latin-ext` nao e necessario para pt-BR.

### 2.3 Tamanho estimado por peso (woff2, subset latin)

Valores aproximados para Nunito v26+ em woff2, subset latin:

| Peso | Tamanho estimado |
|------|-----------------|
| 300 | ~18 KB |
| 400 | ~18 KB |
| 600 | ~18 KB |
| 700 | ~18 KB |
| 800 | ~18 KB |
| **Total** | **~90 KB** |

> Nota: cada peso de Nunito em woff2 latin fica entre 16-20 KB. O total e comparavel
> ao custo atual com Google Fonts, mas sem as requisicoes extras de DNS e CSS.

---

## 3. Plano de self-host

### 3.1 Estrategia

| Familia | Acao | Motivo |
|---------|------|--------|
| **Nunito** | Self-host (5 pesos, subset latin) | Fonte principal; elimina dependencia do Google Fonts na pagina principal; melhora LCP e privacidade |
| **Space Mono** | Manter no Google Fonts | Pouco peso (~2 arquivos woff2), usada em elementos pequenos (logo, labels mono); custo de latencia irrelevante. Nas paginas legais ja e carregada junto com IBM Plex Sans. |
| **IBM Plex Sans** | Remover do `index.html` | Nao e referenciada em nenhum seletor CSS do `index.html`. Peso morto (~54 KB de woff2 inutilizados). Manter somente nas paginas legais onde e usada. |

### 3.2 Estrutura de arquivos

```
/assets/fonts/
  nunito-v26-latin-300.woff2
  nunito-v26-latin-400.woff2
  nunito-v26-latin-600.woff2
  nunito-v26-latin-700.woff2
  nunito-v26-latin-800.woff2
```

Fonte dos arquivos: [google-webfonts-helper](https://gwfh.mranftl.com/fonts/nunito?subsets=latin)
ou download direto do repositorio [google/fonts](https://github.com/google/fonts/tree/main/ofl/nunito).

### 3.3 @font-face com font-display: swap

```css
@font-face {
  font-family: "Nunito";
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url("/assets/fonts/nunito-v26-latin-300.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6,
    U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122,
    U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: "Nunito";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("/assets/fonts/nunito-v26-latin-400.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6,
    U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122,
    U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: "Nunito";
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url("/assets/fonts/nunito-v26-latin-600.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6,
    U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122,
    U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: "Nunito";
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url("/assets/fonts/nunito-v26-latin-700.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6,
    U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122,
    U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: "Nunito";
  font-style: normal;
  font-weight: 800;
  font-display: swap;
  src: url("/assets/fonts/nunito-v26-latin-800.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6,
    U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122,
    U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
```

### 3.4 Preload do peso critico

O `h1` usa `font-weight: 300` (Light). O `h1 strong` usa `font-weight: 800` (ExtraBold).
Ambos aparecem acima da dobra. O peso 300 ocupa mais area visual no titulo, entao
deve ser priorizado. O 800 tambem aparece no h1 (a palavra "crescer"), entao merece
preload tambem.

```html
<link rel="preload" href="/assets/fonts/nunito-v26-latin-300.woff2"
      as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/nunito-v26-latin-800.woff2"
      as="font" type="font/woff2" crossorigin>
```

> Nota: `crossorigin` e obrigatorio mesmo para same-origin, pois fontes sao
> fetched em modo anonymous por padrao.

### 3.5 Fallback com metricas calibradas

Para reduzir CLS (Cumulative Layout Shift) durante o swap, declarar um fallback
com `size-adjust`, `ascent-override` e `descent-override` que aproxime as metricas
do `system-ui` das metricas da Nunito:

```css
@font-face {
  font-family: "Nunito Fallback";
  src: local("Arial"), local("Helvetica Neue"), local("Helvetica");
  size-adjust: 101.5%;
  ascent-override: 103%;
  descent-override: 29%;
  line-gap-override: 0%;
}
```

Atualizar o fallback stack no body:

```css
body {
  font-family: "Nunito", "Nunito Fallback", system-ui, -apple-system, sans-serif;
}
```

> Valores calibrados com [Fontaine](https://github.com/unjs/fontaine) ou
> [next/font metrics](https://nextjs.org/docs/app/api-reference/components/font).
> Ajustar apos testes visuais reais.

### 3.6 Alteracao no link do Google Fonts (`index.html`)

**Antes:**
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700;800&family=Space+Mono:wght@400;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap">
```

**Depois (opcao A -- manter Space Mono no Google Fonts):**
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap">
```

**Depois (opcao B -- self-host tudo, eliminar Google Fonts do index):**
Remover o `<link rel="stylesheet">` e os dois `<link rel="preconnect">` (linhas 43-45).
Self-host tambem Space Mono (2 pesos, ~22 KB woff2 total).

---

## 4. Impacto e projecao

### 4.1 Desempenho

| Metrica | Antes | Depois (opcao A) | Depois (opcao B) |
|---------|-------|-------------------|-------------------|
| Conexoes externas para fontes | 2 (googleapis + gstatic) | 2 (mesmas, so Space Mono) | 0 |
| CSS externo de fontes | 1 req (~3 KB gzip) | 1 req (~1 KB gzip) | 0 |
| woff2 via gstatic | ~7 arquivos (~130 KB) | ~2 arquivos (~22 KB) | 0 |
| woff2 self-hosted | 0 | ~90 KB (Nunito) | ~112 KB (Nunito + Space Mono) |
| Preload beneficio LCP | nenhum | h1 renderiza sem esperar CSS externo | idem |

### 4.2 Privacidade

Com a **opcao B** (self-host completo), nenhuma requisicao e feita ao Google Fonts
a partir do `index.html`. As paginas legais (`privacidade.html`, `exclusao-de-dados.html`)
ainda carregam IBM Plex Sans + Space Mono do Google Fonts -- se desejado, podem
ser migradas tambem.

---

## 5. Nota sobre privacidade (`privacidade.html`)

Na tabela de fornecedores (secao 04, linha 59 de `privacidade.html`), consta:

> **Google (Firebase, Analytics 4, Ads, Fonts, Workspace)**

Se a **opcao B** for adotada e o Google Fonts tambem for removido das paginas legais,
a celula deve ser atualizada para:

> **Google (Firebase, Analytics 4, Ads, Workspace)**

Se a opcao A for adotada (Space Mono ainda via Google Fonts), a menção a "Fonts"
permanece correta.

Independentemente da opcao, **IBM Plex Sans deve ser removida do link em `index.html`**
pois nao e usada la -- isso ja reduz transferencia desnecessaria sem impacto visual.

---

## 6. Checklist de implementacao

- [ ] Baixar woff2 da Nunito (5 pesos, latin) e colocar em `/assets/fonts/`
- [ ] Adicionar bloco `@font-face` no `<style>` do `index.html`
- [ ] Adicionar fallback `"Nunito Fallback"` com metricas calibradas
- [ ] Adicionar `<link rel="preload">` para pesos 300 e 800
- [ ] Remover `Nunito` e `IBM+Plex+Sans` do link do Google Fonts em `index.html`
- [ ] (Opcao B) Self-host Space Mono e remover Google Fonts inteiro do `index.html`
- [ ] (Opcao B) Remover `<link rel="preconnect">` para googleapis/gstatic do `index.html`
- [ ] Testar CLS com Lighthouse e ajustar metricas do fallback
- [ ] Se opcao B incluir paginas legais: atualizar `privacidade.html` linha 59
- [ ] Verificar `exclusao-de-dados.html` -- mesma logica de privacidade
