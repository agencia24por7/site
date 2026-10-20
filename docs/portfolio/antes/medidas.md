# Portfolio · Medidas do site antes do redesign

Commit medido: `5815001` (main, Merge PR #23)
URL: https://www.agencia24por7.com/
Data: 2026-10-20 (medição final)

## Lighthouse (rodada com Performance mediana, sem misturar rodadas)

| Métrica | Mobile (rodada #2 de 4) | Desktop (rodada #1 de 3) |
|---------|------------------------|--------------------------|
| Performance | **69** | **50** |
| LCP | 3.00s | 4.08s |
| TBT | 1001ms | 390ms |
| CLS | 0.0415 | 0.0247 |
| Speed Index | 3.48s | 2.25s |

Detalhes por rodada em lighthouse.md.

## Altura da página e seções

### Desktop 1440x900

| Elemento | Top (px) | Altura (px) |
|----------|----------|-------------|
| Nav | 77 | 65 |
| #topo | 77 | 828 |
| #solucoes | 905 | 773 |
| #operacao | 1678 | 1016 |
| #comecar | 2694 | 332 |
| #contato | 3025 | 861 |
| Footer | 3887 | 117 |
| **Total** | | **4032** |

### Mobile 390x844

| Elemento | Top (px) | Altura (px) |
|----------|----------|-------------|
| Nav | 77 | 65 |
| #topo | 77 | 1286 |
| #solucoes | 1363 | 1608 |
| #operacao | 2971 | 1995 |
| #comecar | 4966 | 769 |
| #contato | 5735 | 1222 |
| Footer | 6957 | 256 |
| **Total** | | **7241** |

**Vãos entre seções**: o site antigo não usa --secao-y; as seções encostam umas nas outras (0px de vão). O método de medição de vãos da v4.3 (que usa o token --secao-y) não se aplica a esta versão.

## Prints (8 arquivos)

| Arquivo | Viewport | Tema | Tipo |
|---------|----------|------|------|
| viewport-dia-1440x900.png | 1440x900 | dia | viewport |
| viewport-noite-1440x900.png | 1440x900 | noite | viewport |
| fullpage-dia-1440x900.png | 1440x900 | dia | full page |
| fullpage-noite-1440x900.png | 1440x900 | noite | full page |
| viewport-dia-390x844.png | 390x844 | dia | viewport |
| viewport-noite-390x844.png | 390x844 | noite | viewport |
| fullpage-dia-390x844.png | 390x844 | dia | full page |
| fullpage-noite-390x844.png | 390x844 | noite | full page |
