# Infraestrutura do site da Agência 24/7 (Terraform)

Projeto Google Cloud `agencia-24-7` (organização `agencia24por7.com`). Estado em `gs://agencia-24-7-tfstate` (prefixo `site`, versionado).

## O que o Terraform gerencia

| Arquivo | Recursos |
|---|---|
| `apis.tf` | APIs do projeto (Firebase, Hosting, Functions, Cloud Run, Artifact Registry, Cloud Build, IAM, Credenciais IAM, STS, Analytics Admin e Data) |
| `hosting.tf` | Projeto Firebase, site do Hosting `agencia-24-7`, domínios `agencia24por7.com` (redireciona) e `www.agencia24por7.com`, app web "Agência 24/7 - Landing Page" |
| `github.tf` | Conta de serviço `github-deploy` e seus 9 papéis, e o Workload Identity (pool e provedor `github`, só o repositório `agencia24por7/site`, na `main` e no ambiente `production`) para o deploy sem chave JSON |

Tudo o que já existia foi trazido com blocos `import`, sem recriar nada. O primeiro `apply` (06/12/2026): 27 importados, 4 criados (pool, provedor, vínculo de identidade e a API `sts`), 0 alterados e 0 destruídos.

## Como rodar

```
cd infra
export GOOGLE_OAUTH_ACCESS_TOKEN="$(gcloud auth print-access-token)"
terraform init
terraform plan -out tfplan
terraform apply tfplan
```

Leia o `plan` antes de aplicar. Os blocos `import` podem ficar: depois do primeiro apply eles não fazem nada.

## O que fica fora do Terraform

| Peça | Por quê | Como é gerida |
|---|---|---|
| Cloud Functions `submitLead`, `crmDealWebhook` e `erro` (gen2, `us-central1`) | Publicadas pelo `firebase deploy` do workflow, junto com o código | `deploy.yml` |
| Publicação dos arquivos do Hosting | É conteúdo, não infraestrutura | `deploy.yml` |
| Segredos do deploy (`FIREBASE_SERVICE_ACCOUNT`, `FUNCTIONS_ENV`) | Valor secreto: não entra no estado | GitHub Actions. O `FIREBASE_SERVICE_ACCOUNT` sai quando o deploy migrar para o Workload Identity (abaixo) |
| Conta conectora `firebase-hosting-deploy` (chave antiga) | Anterior ao Terraform | Remover depois que o deploy usar o Workload Identity |
| Registros DNS de `agencia24por7.com` | Zona Cloud DNS do repositório `platform` (`infra/terraform/dns.tf`) | Repositório `platform` |
| Propriedade e fluxo de dados do GA4, vínculos com Google Ads e Search Console, eventos-chave, conversões | O provedor `hashicorp/google` não tem recurso de Google Analytics, e a verificação do Search Console exige a conta de quem é dono do domínio | Interface (passo a passo em `docs/analytics/README.md`) |
| Google Ads e Meta Ads (contas, conversões, pixel) | Contas fora do GCP | Interface |

## Próximo passo: deploy sem chave

1. No GitHub, crie as variáveis `WORKLOAD_IDENTITY_PROVIDER` (saída `workload_identity_provider`) e `DEPLOY_SERVICE_ACCOUNT` (saída `deploy_service_account`).
2. No `deploy.yml`, troque o passo "Credencial do Firebase" por `google-github-actions/auth` com o provedor e a conta de serviço, e adicione `id-token: write` em `permissions`.
3. Rode o deploy uma vez e confira. Só então apague o secret `FIREBASE_SERVICE_ACCOUNT` e a chave JSON da conta `github-deploy`.

O `pr-check.yml` (preview de PR) continua com a chave, porque o provedor só aceita a `main`.

## Revisão de segurança (06/12/2026)

- Os 9 papéis da conta `github-deploy` são os que já existiam em produção (trazidos por `import`, sem ampliar). Reduzir depois da migração para o Workload Identity: tirar `cloudfunctions.developer` (o `admin` já cobre), limitar `iam.serviceAccountUser` e `run.admin` à conta de execução das functions e criar para elas uma conta própria de menor privilégio.
- O provedor do Workload Identity só confia no repositório, na `main` e no ambiente `production`.
