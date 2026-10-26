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
