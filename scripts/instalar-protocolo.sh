#!/usr/bin/env bash
# instalar-protocolo.sh · 24por7 · 24K-98
# Cria scripts/conferir-base.sh e docs/PROTOCOLO-ORCA.md. Nada mais.
# Trava: se docs/PROTOCOLO-ORCA.md existir, não faz nada.
set -euo pipefail
[ -f index.html ] || { echo "ERRO: rode na raiz do repositório."; exit 1; }
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || { echo "ERRO: não é um repositório git."; exit 1; }
[ "$(git branch --show-current)" = "main" ] && { echo "ERRO: você está na main. Crie a branch protocolo-24k-98 antes."; exit 1; }
[ -f docs/PROTOCOLO-ORCA.md ] && { echo "ERRO: docs/PROTOCOLO-ORCA.md já existe (instalador já rodou)."; exit 1; }
mkdir -p scripts docs
cat > scripts/conferir-base.sh <<'FIMSCRIPT'
#!/usr/bin/env bash
# =====================================================================
# conferir-base.sh · agencia24por7/site
#
# Faz a "Decisão de base" sem conta de cabeça. Responde, com prova:
#   1. o git fetch funcionou? (na RAIZ do repositório, nunca numa subpasta)
#   2. o PR que precisa estar na main já está mergeado E o merge está
#      dentro de origin/main?
#   3. a árvore está limpa e você não está na main?
# Se qualquer resposta for "não", PARA com exit 1 e explica. Não cria branch.
# Se tudo estiver certo, imprime o estado real e, se pedido, cria a branch.
#
# Uso:
#   bash scripts/conferir-base.sh <PR-que-precisa-estar-na-main> [branch-nova]
#   bash scripts/conferir-base.sh 38
#   bash scripts/conferir-base.sh 38 raiox-perguntas-24k-95
#   bash scripts/conferir-base.sh --sem-pr copy-24k-88   (quando a issue diz "a partir de origin/main" sem PR)
#
# Origem: incidente de 23/10/2026 na 24K-94 ("Decisão de base" feita com
# origin/main velho porque o fetch falhou em tests/hero). Protocolo em
# docs/PROTOCOLO-ORCA.md e no documento "Protocolo Orca" do time no Linear.
# =====================================================================
set -uo pipefail

vermelho() { printf '\033[31m%s\033[0m\n' "$*"; }
verde()    { printf '\033[32m%s\033[0m\n' "$*"; }
parar()    { vermelho "PARE. $*"; echo "Cole esta saída na issue e espere."; exit 1; }

PR="${1:-}"; BRANCH="${2:-}"
[ -z "$PR" ] && { echo "uso: bash scripts/conferir-base.sh <PR|--sem-pr> [branch-nova]"; exit 2; }

# ---- 0. raiz do repositório (o incidente nasceu de um fetch rodado em tests/hero)
RAIZ="$(git rev-parse --show-toplevel 2>/dev/null)" || parar "isto não é um repositório git."
cd "$RAIZ" || parar "não consegui entrar na raiz $RAIZ."
echo "raiz: $RAIZ"

# ---- 1. fetch de verdade
if ! git fetch origin --prune 2>/tmp/conferir-base.err; then
  cat /tmp/conferir-base.err
  parar "git fetch falhou. Sem fetch não existe estado real de origin/main. Resolva a rede/credencial e rode de novo."
fi
verde "fetch ok · origin/main = $(git rev-parse --short origin/main)"

# ---- 2. o PR exigido está na main?
if [ "$PR" != "--sem-pr" ]; then
  if ! command -v gh >/dev/null; then
    parar "gh (GitHub CLI) não encontrado. Sem ele não dá para provar que o PR #$PR foi mergeado. Instale ou confira no GitHub e registre na issue."
  fi
  ESTADO="$(gh pr view "$PR" --json state,mergeCommit,mergedAt,headRefName -q '[.state, (.mergeCommit.oid // "nenhum"), (.mergedAt // "nunca"), .headRefName] | @tsv' 2>/tmp/conferir-base.err)" \
    || { cat /tmp/conferir-base.err; parar "gh pr view $PR falhou (PR inexistente ou sem acesso)."; }
  IFS=$'\t' read -r PR_STATE PR_SHA PR_QUANDO PR_BRANCH <<<"$ESTADO"
  echo "PR #$PR ($PR_BRANCH): $PR_STATE · merge $PR_SHA · em $PR_QUANDO"
  [ "$PR_STATE" = "MERGED" ] || parar "o PR #$PR ainda está $PR_STATE. A branch nova só nasce depois do merge dele."
  if ! git merge-base --is-ancestor "$PR_SHA" origin/main 2>/dev/null; then
    parar "o merge do PR #$PR ($PR_SHA) NÃO está dentro de origin/main. Ou o fetch trouxe pouco, ou o merge foi em outra branch. Não crie a branch."
  fi
  verde "PR #$PR está em origin/main."
fi

# ---- 3. estado local
if [ -n "$(git status --porcelain)" ]; then
  git status --short
  parar "árvore suja. Faça commit ou stash antes de abrir base nova."
fi
ATUAL="$(git branch --show-current)"
echo "branch atual: $ATUAL"
echo
echo "últimos 5 commits de origin/main (cole na issue como 'Decisão de base'):"
git log origin/main --oneline -5
echo

# ---- 4. branch nova, se pedida
if [ -n "$BRANCH" ]; then
  case "$BRANCH" in
    */*) parar "nome de branch com barra ($BRANCH). O padrão da casa é hífen, sem barra." ;;
    main|redesign) parar "não trabalhe direto na $BRANCH." ;;
  esac
  if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
    parar "a branch $BRANCH já existe localmente. Não reaproveite base velha: apague-a (git branch -D $BRANCH) ou use outro nome."
  fi
  git switch -c "$BRANCH" origin/main || parar "não consegui criar $BRANCH a partir de origin/main."
  verde "branch $BRANCH criada a partir de origin/main $(git rev-parse --short origin/main)."
  echo "Próximo passo: rodar o instalador da issue e abrir a aba de visualização (localhost:8080)."
else
  verde "base conferida. Para criar a branch: bash scripts/conferir-base.sh $PR <nome-da-branch>"
fi
FIMSCRIPT
cat > docs/PROTOCOLO-ORCA.md <<'FIMDOC'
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
FIMDOC
chmod +x scripts/conferir-base.sh
echo "OK · criados scripts/conferir-base.sh e docs/PROTOCOLO-ORCA.md"
echo "Teste rápido: bash scripts/conferir-base.sh 38   (deve dizer que o #38 está em origin/main; se não estiver, para e explica)"
echo "Depois: git add -A && git commit -m \"protocolo (24K-98): conferir-base.sh + PROTOCOLO-ORCA.md\" && git push -u origin protocolo-24k-98"
