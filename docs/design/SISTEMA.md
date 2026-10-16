# Sistema visual · Agência 24por7 · v2

Fonte da verdade do redesign. Se o código e este arquivo discordarem, o código está errado.

**Em texto, a marca se escreve 24por7.** Nunca "24/7" em título, parágrafo, alt, legenda ou código. O logotipo é a única exceção até a marca nova entrar (Etapa 2).

| Arquivo | O que é |
|---|---|
| `assets/css/tokens.css` | Os valores: cor, luz, vidro, tipografia, espaço, raio, movimento. Único lugar onde pode existir `px`, `#hex`, `rgba()` ou `ms`. |
| `assets/css/components.css` | Os blocos de montar (prefixo `.s-`). Usa só tokens. |
| `assets/fotos/` | Fotos já tratadas na paleta (WebP). Só estas entram no site. |
| `scripts/design-check.mjs` | O teste do designer. Roda antes de todo PR. |
| `docs/design/exemplo-sistema.html` | Amostra viva do sistema (também publicada como artifact durante o projeto). |
| `docs/design/wireframes/` | Telas aprovadas, bloco a bloco (Etapa 2). |
| `docs/design/CONTEUDO.md` | Textos aprovados (Etapa 3). |

## 1. O material: vidro sobre luz

A 24por7 é noturna, transparente e luminosa. Três camadas, sempre nesta ordem:

1. **Atmosfera** (`.s-atmosfera`): um por página, primeiro filho do `body`. Fundo da marca mais três luzes nas cores do tema, derivando em 48 segundos, com grão fino. É o que o vidro refrata. Sem foto atrás da página.
2. **Vidro** (`.s-painel`): todo painel, card, nav, formulário e botão secundário usa a mesma receita: blur 28px com saturação 160%, fundo a 18 a 20% de opacidade, borda hairline clara, linha de luz no topo, reflexo no canto, sombra longa. Não existe segundo vidro. Quem precisa de mais contraste usa `.s-painel--forte`.
3. **Conteúdo**: texto, foto, 3D, feed.

Regras:
- Diferença entre seções vem de espaço e tipografia. `.s-secao--veu` é o único degrau permitido, e no máximo uma seção por página usa.
- Nem tudo é painel. Pelo menos uma seção por página é só texto e hairline (ex.: "Como funciona"). O vidro vale pelo contraste com área aberta.
- Vidro mais transparente lê como mais tecnológico. Quando a leitura do texto sofrer, a resposta é `--painel--forte`, nunca um fundo sólido.

## 2. Cor e luz por função

| Token | Serve para | Dia | Noite |
|---|---|---|---|
| `--fundo` | base da atmosfera | `#1d2a24` | `#070f26` |
| `--luz-1/2/3` | as três luzes da atmosfera | menta, sol, petróleo | neon, água, azul |
| `--veu` | degrau de uma seção | preto-verde 28% | preto-azul 30% |
| `--vidro` / `--vidro-forte` | o painel | 18% / 36% | 20% / 40% |
| `--vidro-borda` / `--vidro-luz` / `--vidro-reflexo` | borda, linha de luz, reflexo | branco 22 / 50 / 9% | branco 20 / 40%, neon 8% |
| `--texto` / `--texto-2` / `--texto-3` | título / parágrafo / legenda | 100 / 78 / 56% | idem |
| `--acento` | hover, foco, status vivo, um destaque por seção | `#8BFFA9` | `#00ff9d` |
| `--cta-fundo` / `--cta-texto` | botão primário | branco / verde escuro | gradiente neon / verde escuro |
| `--exemplo`, `--exemplo-suave` | **só** a tag "exemplo" | rosa | rosa |
| `--erro` | **só** mensagem de erro de formulário | `#ff7a7a` | idem |

Rosa não é acento. Não existe quarto nível de texto. Nenhum valor bruto fora de `tokens.css`.

## 3. Tipografia

Nunito para tudo que se lê. Space Mono **só** para o logotipo, o feed "operação de hoje" e `.s-status`. Sem rótulo em caixa alta, sem monoespaçada em formulário.

| Token | Tamanho | Peso | Onde |
|---|---|---|---|
| `--t-display` | 40 → 68px | 800 | H1, um por página |
| `--t-titulo` | 30 → 44px | 800 | H2, um por seção |
| `--t-sub` | 20px | 700 | H3, título de card |
| `--t-corpo` | 17px | 400 | parágrafo |
| `--t-pequeno` | 15px | 400 / 700 | nav, botão, apoio |
| `--t-legenda` | 13px | 400 / 700 | tag, rodapé, feed |

Seis tamanhos, três pesos (400, 700, 800). Os pesos 300 e 600 e a IBM Plex saem da URL do Google Fonts no PR de limpeza. Sem destacar uma palavra do título com cor. Parágrafo até `--medida` (58ch).

## 4. Espaço, raio, movimento

- Espaço em múltiplos de 8; o nome do token é o px (`--esp-8` … `--esp-128`). `--secao-y`: 64 / 96 / 128 por breakpoint (768, 1024). `--margem`: 20 / 32 / 48. Container 1200px.
- Três raios: `--raio-s` 10 (input, tag), `--raio-m` 24 (painel, foto), `--raio-pilula` (botão, nav, status).
- Borda sempre `--borda` (1px).
- Movimento: `--dur-curta` 160ms (hover, foco), `--dur-media` 320ms (abrir, entrada do hero), `--dur-deriva` 48s (atmosfera). Uma curva, `--suave`. `prefers-reduced-motion` zera tudo. As seções **não** fazem fade ao rolar. O que se move na página: a luz, o ponto de status, a linha viva do feed e a entrada do hero. Só.

## 5. Imagens

| Tipo | Onde | Regra |
|---|---|---|
| **3D da clínica no mapa** | hero, dentro de `.s-painel`, com o card de validação sobreposto | É o visual principal da página e o único momento "só a 24por7 tem". Loop curto, mudo, com poster para `reduzir movimento`. Nunca sai do projeto. |
| **Foto de pessoa** | ao lado do conteúdo, em `.s-foto`, uma por seção | Nunca atrás de texto, nunca de página inteira. Tratamento verde-petróleo obrigatório (só `assets/fotos/`). Legenda em `.s-foto__legenda` com `.s-status` e uma frase. |
| **Cena dia/noite** (`cena-dia.webp`, `cena-noite.webp`) | sai do fundo | Pode voltar como foto em `.s-foto` se um bloco pedir; não é mais fundo. |
| Ícones | SVG inline, stroke fino, cor do texto, 1.25em em botão | Sem ícone colorido, sem círculo atrás, sem emoji como ícone. |

Fotos aprovadas e seus lugares:

| Arquivo | Onde |
|---|---|
| `06-cliente-lendo-relatorio.webp` | Como funciona: "o relatório chega no seu WhatsApp" |
| `03-clinica-recepcao.webp` | Soluções: o nicho (clínica), lado a lado com os quatro painéis |
| `02-especialista-laptop.webp` | Contato: "quem valida a estratégia é quem responde você" |
| `01-escritorio-fim-de-dia.webp` | reserva para o fechamento "enquanto você dorme" |
| `04`, `05`, `07` | reserva: feed do Instagram, variações mobile |

Tratamento (o mesmo para toda foto nova): brilho médio levado a ~0,45; saturação dos tons quentes (15° a 55°) reduzida a 55%; sombras tingidas de verde-petróleo `#0F5A4E` (20%), luzes de menta clara `#D4FFE4` (7%); véu de `--fundo` a 6%; grão fino. Pessoa sempre real, nunca 3D.

## 6. Componentes

| Classe | Quando usar | Nunca |
|---|---|---|
| `.s-atmosfera` | um por página | dois |
| `.s-container` | envolve o conteúdo de toda seção | largura própria |
| `.s-secao` / `--veu` | toda seção / no máximo uma | fundo sólido |
| `.s-cabecalho` + `.s-h2` + `.s-p` | abertura de seção: título + uma linha, à esquerda | centralizar |
| `.s-h1`, `.s-h2`, `.s-h3` | 1 H1 por página, 1 H2 por seção | pular nível |
| `.s-p`, `--pequeno`, `--forte`, `.s-legenda` | texto | parágrafo acima de 22 palavras |
| `.s-mono`, `.s-status` | feed, status vivo | rótulo, formulário |
| `.s-btn--primario` | **a** ação da tela, uma por tela | duas juntas |
| `.s-btn--secundario` | segunda ação, em vidro | mais de uma por seção |
| `.s-btn--link` | terciária, em texto | seta "→" |
| `.s-btn--icone` | tema, menu, com `aria-label` | ícone sem rótulo |
| `.s-painel` / `--forte` / `--link` | todo vidro | sombra extra, hover decorativo |
| `.s-foto` / `--paisagem` / `--baixo` | foto ao lado do conteúdo | foto atrás de texto |
| `.s-tag--exemplo` | em **todo** número inventado | número sem tag |
| `.s-tag--acento` | um destaque por seção | mais de um |
| `.s-campo` (+ `__rotulo`, `__input`, `__ajuda`, `__erro`) | formulário | label em caixa alta |
| `.s-grade--2/3/4`, `.s-pilha` | layout e ritmo | margin manual |

Estados obrigatórios em tudo que é clicável: hover, `:focus-visible`, `:active`. Alvo mínimo `--alvo-toque` (48px). **O que não é clicável não pode parecer clicável**: botão dentro de interface simulada vira `.s-tag` ou texto.

## 7. Regras de página

1. Um CTA primário por tela. No site: hero, contato. Soluções usa links em texto.
2. Links em texto não terminam com seta.
3. Todo número é fictício e leva `.s-tag--exemplo`. Nunca promete venda ou resultado.
4. Sem travessão no texto. Tom de parceiro, caixa normal. Marca escrita "24por7".
5. Nenhum texto entra que não esteja em `docs/design/CONTEUDO.md`. Texto já fixado: "Quatro frentes que se conversam. Comece por etapas ou monte toda sua estrutura de uma vez."
6. Uma foto por seção, no máximo. Nenhuma foto de banco de imagem fora de `assets/fotos/`.

## 8. Migração do CSS antigo

Os tokens antigos (`--deserto-*`, `--ground`, `--ink`, `--green`…) vivem até o último bloco migrar. Cada PR de bloco troca o que o bloco usa. O PR de limpeza apaga o resto.

| Antigo | Novo |
|---|---|
| `--deserto-fundo` | `--fundo` |
| `--deserto-txt` / `-txt-2` / `-txt-3` | `--texto` / `--texto-2` / `--texto-3` |
| `--deserto-vidro` / `-vidro-forte` / `-borda` | `--vidro` / `--vidro-forte` / `--vidro-borda` |
| `--deserto-linha` / `-sombra` | `--linha` / `--sombra-card` |
| `--deserto-destaque`, `--deserto-neon-a/b/txt` | `--acento`, `--acento-texto` |
| `--deserto-cta` / `-cta-txt` / `-cta-brilho` | `--cta-fundo` / `--cta-texto` / `--cta-sombra` |
| `--deserto-rosa-a/b/txt` | `--exemplo-suave` / `--exemplo` / `--exemplo-texto` |
| `--deserto-pilula` | `.s-tag` |
| `--deserto-cena-dia/noite`, `--foto-*`, `--hero-gap`, `--pin-*` | somem com o hero novo |
| `--ground` / `--surface` / `--rule` / `--ink*` / `--green` (widget) | `--fundo` / `--vidro-forte` / `--linha` / `--texto*` / `--acento` |

Toda classe nova leva prefixo `.s-`. As antigas são apagadas no PR do bloco que as usava.

## 9. Tetos do teste (`scripts/design-check.mjs`)

| Métrica | Teto |
|---|---|
| Tamanhos de fonte distintos | 8 |
| Famílias | 2 |
| Pesos | 3 |
| Raios | 3 |
| Fundos de seção/nav/rodapé | 2 |
| Fundos no total | 10 |
| Paddings de seção distintos | 2 |
| Clicáveis fora de nav e rodapé | 10 |
| Clicáveis na nav | 7 |
| Botões primários | 3 |
| Links com seta | 0 |

Sem `--strict`, nada pode piorar em relação a `docs/qa/design-baseline.json`. O PR de limpeza roda com `--strict` e precisa passar.

## 10. Checklist de PR

- [ ] Nenhum `px`, `#hex`, `rgba()` ou `ms` fora de `tokens.css`
- [ ] Só classes `.s-` no bloco tocado; classes antigas do bloco apagadas
- [ ] Bloco igual ao wireframe em desktop e celular (print lado a lado)
- [ ] Um primário por tela; nada falso parece clicável
- [ ] Textos iguais ao `CONTEUDO.md`; marca escrita "24por7"
- [ ] Fotos só de `assets/fotos/`, uma por seção, em `.s-foto`
- [ ] `node scripts/design-check.mjs` sem falha; tabela colada no PR
- [ ] Tema dia e noite conferidos
- [ ] Teclado: Tab percorre tudo, foco visível
- [ ] Nenhum outro bloco mudou

