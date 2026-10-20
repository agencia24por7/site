# Lighthouse · site antes do redesign

Commit: `5815001` (main)
URL: https://www.agencia24por7.com/
Data: 2026-10-20
Ambiente: Chrome headless, throttling padrao Lighthouse, aba anonima
Mediana de 3 rodadas por form factor.

## Mobile

| Metrica | Rodada 1 | Rodada 2 | Rodada 3 | Mediana |
|---------|----------|----------|----------|---------|
| Performance | 0* | 68 | 76 | **68** |
| FCP | — | 2.16s | 1.71s | **2.16s** |
| LCP | — | 2.95s | 2.76s | **2.95s** |
| TBT | — | 725ms | 407ms | **725ms** |
| CLS | — | 0.0438 | 0.0016 | **0.0438** |
| SI | — | 3.58s | 3.22s | **3.58s** |

*Rodada 1 falhou (score null).

## Desktop

| Metrica | Rodada 1 | Rodada 2 | Rodada 3 | Mediana |
|---------|----------|----------|----------|---------|
| Performance | 44 | 61 | 56 | **56** |
| FCP | 1.89s | 1.63s | 1.68s | **1.89s** |
| LCP | 3.77s | 3.07s | 4.07s | **3.77s** |
| TBT | 310ms | 280ms | 725ms | **310ms** |
| CLS | 0.0387 | 0.0732 | 0.0016 | **0.0387** |
| SI | 2.08s | 1.93s | 2.72s | **2.08s** |
