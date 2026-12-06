variable "project_id" {
  type    = string
  default = "agencia-24-7"
}

variable "region" {
  type    = string
  default = "us-central1"
}

variable "domain" {
  type        = string
  default     = "agencia24por7.com"
  description = "Domínio do site. O DNS fica na zona Cloud DNS gerida pelo repositório platform."
}

variable "hosting_site_id" {
  type    = string
  default = "agencia-24-7"
}

variable "github_repository_id" {
  type        = string
  default     = "1412046712"
  description = "ID numérico do repositório agencia24por7/site (não muda se o repositório for renomeado)"
}

variable "github_owner_id" {
  type        = string
  default     = "340203128"
  description = "ID numérico da organização agencia24por7 no GitHub"
}
