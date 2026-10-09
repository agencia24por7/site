# Pipelines

| Workflow | Gatilho | O que faz |
|---|---|---|
| `deploy.yml` | push em `main` ou manual | `npm ci`, checagem de sintaxe, deploy de **hosting + functions** no projeto `agencia-24-7` |
| `pr-check.yml` | pull request para `main` | valida as functions, `npm audit`, e publica um **canal de preview** do hosting (7 dias) com link comentado no PR |

## Secrets necessários (Settings → Secrets and variables → Actions)

### `FIREBASE_SERVICE_ACCOUNT`

JSON completo de uma service account do projeto `agencia-24-7`.

```bash
gcloud iam service-accounts create github-deploy \
  --project agencia-24-7 --display-name "GitHub Actions deploy"

SA=github-deploy@agencia-24-7.iam.gserviceaccount.com
for ROLE in roles/firebasehosting.admin roles/cloudfunctions.developer \
            roles/iam.serviceAccountUser roles/firebase.viewer \
            roles/serviceusage.serviceUsageConsumer roles/artifactregistry.writer \
            roles/cloudbuild.builds.editor roles/run.admin; do
  gcloud projects add-iam-policy-binding agencia-24-7 --member "serviceAccount:$SA" --role "$ROLE"
done

gcloud iam service-accounts keys create sa.json --iam-account "$SA"
gh secret set FIREBASE_SERVICE_ACCOUNT < sa.json && rm sa.json
```

### `FUNCTIONS_ENV`

Conteúdo inteiro do `functions/.env` (o arquivo é ignorado pelo git; o
pipeline o recria a partir deste secret). Modelo em `functions/.env.example`.

```bash
gh secret set FUNCTIONS_ENV < functions/.env
```

## Environment `production`

O job de deploy usa o environment `production`. Crie-o em
Settings → Environments e, se quiser aprovação manual antes de cada deploy,
adicione um *required reviewer*.
