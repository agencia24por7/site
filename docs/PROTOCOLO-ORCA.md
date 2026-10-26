# Protocolo Orca · agencia24por7/site

Vale para toda task de site. A issue do Linear diz **o quê**; este documento diz **como**. Se a issue e este documento discordarem, pare e pergunte na issue.

A mesma versão deste texto está no Linear como documento do time ("Protocolo Orca"). Quando um dos dois mudar, o outro muda no mesmo dia.

## Papéis

| Quem | Faz | Nunca faz |
|---|---|---|
| **Orca** | executa a issue na branch, roda os testes, abre o PR, comenta link do PR e do preview na issue | merge; decisão fora da issue; "melhorar" o que não foi pedido |
| **Claude** | referência publicada, instalador com sha256, revisão do preview, de/para | merge |
| **Dono** | decisões de negócio, "Aprovado pelo dono para merge" no PR, o merge, verificação em produção | |

## Passo 0 · Decisão de base (obrigatório, com prova)

Nunca decida a base lendo a issue de cabeça. Rode, na **raiz** do repositório:

```
bash scripts/conferir-base.sh <PR-que-a-issue-exige> <branch-nova>
```

O script faz `git fetch` na raiz, prova com `gh pr view` que o PR exigido está `MERGED` e que o merge está dentro de `origin/main`, confere árvore limpa, imprime os 5 últimos commits de `origin/main` e cria a branch a partir de `origin/main`. Se qualquer passo falhar, ele para e você **cola a saída na issue e espera**. Não existe "fazer à mão enquanto isso".

Cole os 5 commits na issue sob o título **Decisão de base** antes de qualquer outra coisa. É a prova de que a base é real.

Por que isso existe: em 23/10/2026 (24K-94) a base foi decidida com `origin/main` velho porque o `fetch` rodou dentro de `tests/hero` e falhou em silêncio. A "Correção da Decisão de base" custou uma rodada inteira.

## Branch

Padrão: `<tema>-24k-<número>`, hífen, sem barra. Sempre a partir de `origin/main` **do momento**, nunca de branch velha, nunca da `redesign`. Uma issue, uma branch, um PR.

## Instalador

Todo trabalho chega como `instalar-*.sh` anexado em Resources da issue, com a sha256 no texto. Antes de rodar: `sha256sum` bate? Se não bater, pare.

Regras que todo instalador segue (se um não seguir, é defeito dele, avise):

- cria só arquivos novos, ou faz busca-e-substitui exato no `index.html` com conferência **antes** de escrever: se um trecho obrigatório não bater, não escreve nada e lista o que faltou;
- trava contra segunda execução (um arquivo em `docs/` é a trava);
- recusa rodar na `main`;
- não toca em CSS, JS, fotos, vídeo, links wa.me, formulários, GA4, Pixel, og-image fora do escopo da issue.

Depois do instalador, aplique as mudanças de `index.html` que ele listou **uma a uma**, com a aba de visualização aberta. Nunca reescreva o arquivo inteiro.

## Aba de visualização

Aberta desde o primeiro bloco: `python3 -m http.server 8080` na raiz e `http://localhost:8080`. Nos dois temas (botão ☾/☀). Ler a página inteira, do topo ao rodapé, descendo e subindo. Depois do PR, o preview do Firebase no lugar do localhost.

## Testes (todos verdes antes do PR)

```
node scripts/design-check.mjs --strict        # "TUDO DENTRO DO TETO", com os tetos da main, sem subir nenhum
npx playwright test                            # suíte inteira, inclui conversions (3/3) e varredura
node tests/rolagem/teste-rolagem.mjs http://localhost:8080   # Falharam 0
```

Mais o que a issue pedir (medidas em 390 / 820 / 1440, prints noite e dia, transbordo 0, 0 erros de JS, 9 links wa.me intactos).

Se um teto do design-check estourar: **pare e mostre a conta na issue**. Não suba teto, não comente regra, não "ajuste" o teste.

## PR

Contra `main`. No corpo: saída do design-check, resumo da suíte, as medidas de cada critério de aceite, prints. Comentar na issue o link do PR e do preview. **Não fazer merge.**

Claude revisa o preview e comenta. Se pedir ajuste, novo commit na mesma branch, mesmo PR.

## Merge e ida ao ar (dono)

1. O dono lê o preview e comenta no PR **"Aprovado pelo dono para merge"** depois do último commit.
2. O dono faz o merge na `main`.
3. O deploy segue o `firebase.json` e a 24K-92 (verificação em produção e reversão). O dono confere em `https://www.agencia24por7.com` o que a issue listou como aceite, nos dois temas, no celular e no desktop.
4. Se algo quebrou em produção: reversão pela 24K-92 (`git revert` do merge, novo PR, merge). Não corrigir em produção "na mão".

## Armadilhas já pagas (não repetir)

- **fetch fora da raiz** falha e deixa `origin/main` velho. Sempre `conferir-base.sh`.
- **`#menu-cel` com 8 links** onde a task previa 7 (24K-94). Quando o instalador marcar um trecho como "opcional não encontrado", aplique à mão olhando o arquivo real, não o da prévia.
- **`backdrop-filter`**: proibido fora da `.nav__barra`. O `cenas-v5.css` anula com `!important`; não reintroduza.
- **Tetos do design-check** são os da `main`. Uma task de cor (24K-97) tem que fazer `fundosSecao` cair, nunca subir.
- **Prévia ≠ repositório.** A prévia (artifact do Claude) embute fotos em base64 e usa `#contato` nos botões de WhatsApp. O repositório tem fotos em arquivo, 9 links `wa.me` reais, `#lead-form` com `functions/`, GA4, Pixel e og-image. Nunca copie da prévia para o repositório o que a issue não pediu.
- **Números são exemplo.** Todo mini-UI com número leva o selo "exemplo". Nunca prometer resultado.

## Ordem das entregas em aberto (26/10/2026)

#38 (24K-94) → 24K-98 (este protocolo) → 24K-95 (Raio-X e Perguntas) → 24K-88 (copy v3) → 24K-96 (logo toggle) → 24K-97 (cenas v5.7). Cada uma nasce da `main` depois do merge da anterior. A ordem oficial é a cadeia "blocked by" do Linear; este parágrafo é só espelho.
