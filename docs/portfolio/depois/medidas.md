# Portfolio · Medidas do site depois do redesign (v4.3)

Commit medido: `f4242a4` (main, Merge PR #34 redesign → main)
URL: https://www.agencia24por7.com/
Data: 2026-10-20

## Lighthouse (rodada com Performance mediana, sem misturar rodadas)

| Métrica | Mobile (#3 de 4) | Desktop (#1 de 3) |
|---------|-----------------|-------------------|
| Performance | **78** | **43** |
| LCP | 1.99s | 3.08s |
| TBT | 867ms | 537ms |
| CLS | 0.0007 | 0.0020 |
| Speed Index | 2.32s | 3.54s |

## Comparação antes → depois

| Métrica | Mobile antes | Mobile depois | Δ |
|---------|-------------|--------------|---|
| Performance | 69 | **78** | **+9** |
| LCP | 3.00s | **1.99s** | **-1.01s** |
| TBT | 1001ms | 867ms | -134ms |
| CLS | 0.0415 | **0.0007** | **-0.0408** |
| SI | 3.48s | **2.32s** | **-1.16s** |

| Métrica | Desktop antes | Desktop depois | Δ |
|---------|--------------|---------------|---|
| Performance | 50 | 43 | -7 |
| LCP | 4.08s | **3.08s** | **-1.00s** |
| TBT | 390ms | 537ms | +147ms |
| CLS | 0.0247 | **0.0020** | **-0.0227** |
| SI | 2.25s | 3.54s | +1.29s |

## Todas as rodadas

### Mobile
| Rodada | Perf | LCP | TBT | CLS | SI |
|--------|------|-----|-----|-----|----|
| 1 | 59 | 3.83s | 802ms | 0.0007 | 4.49s |
| 2 | 80 | 2.53s | 514ms | 0.0007 | 3.09s |
| **3** | **78** | **1.99s** | **867ms** | **0.0007** | **2.32s** |
| 4 | 59 | 3.33s | 1348ms | 0.0007 | 3.90s |

### Desktop
| Rodada | Perf | LCP | TBT | CLS | SI |
|--------|------|-----|-----|-----|----|
| **1** | **43** | **3.08s** | **537ms** | **0.0020** | **3.54s** |
| 2 | 35 | 2.91s | 1817ms | 0.0020 | 4.76s |
| 3 | 63 | 1.93s | 405ms | 0.0020 | 2.07s |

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
