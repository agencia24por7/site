# Lighthouse · site antes do redesign

Commit: `5815001` (main)
URL: https://www.agencia24por7.com/
Data: 2026-10-20
Ambiente: Chrome headless, throttling padrão Lighthouse, aba anônima
Método: 4 rodadas mobile + 3 desktop; reporta a rodada com Performance mediana (sem misturar rodadas).

## Mobile (rodada mediana: #2, Perf 69)

| Métrica | Valor |
|---------|-------|
| Performance | **69** |
| FCP | 3.00s |
| LCP | 3.00s |
| TBT | 1001ms |
| CLS | 0.0415 |
| Speed Index | 3.48s |

Rodadas: 69, 69, 71, 61 → mediana 69 (rodada #2).

## Desktop (rodada mediana: #1, Perf 50)

| Métrica | Valor |
|---------|-------|
| Performance | **50** |
| LCP | 4.08s |
| TBT | 390ms |
| CLS | 0.0247 |
| Speed Index | 2.25s |

Rodadas: 50, 46, 52 → mediana 50 (rodada #1).

## Todas as rodadas

### Mobile
| Rodada | Perf | LCP | TBT | CLS | SI |
|--------|------|-----|-----|-----|----|
| 1 | 69 | 3.43s | 685ms | 0.0415 | 3.95s |
| **2** | **69** | **3.00s** | **1001ms** | **0.0415** | **3.48s** |
| 3 | 71 | 3.13s | 759ms | 0.0438 | 3.51s |
| 4 | 61 | 3.98s | 1062ms | 0.0016 | 3.60s |

### Desktop
| Rodada | Perf | LCP | TBT | CLS | SI |
|--------|------|-----|-----|-----|----|
| **1** | **50** | **4.08s** | **390ms** | **0.0247** | **2.25s** |
| 2 | 46 | 4.37s | 480ms | 0.0247 | 2.14s |
| 3 | 52 | 4.24s | 359ms | 0.0387 | 2.04s |
