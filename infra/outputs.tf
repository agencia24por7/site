output "hosting_url" {
  value = "https://${google_firebase_hosting_site.site.site_id}.web.app"
}

output "web_app_id" {
  value = google_firebase_web_app.site.app_id
}

output "workload_identity_provider" {
  value       = google_iam_workload_identity_pool_provider.github.name
  description = "Valor da variável WORKLOAD_IDENTITY_PROVIDER do GitHub, quando o deploy migrar da chave JSON para o Workload Identity."
}

output "deploy_service_account" {
  value       = google_service_account.deploy.email
  description = "Valor da variável DEPLOY_SERVICE_ACCOUNT do GitHub."
}
