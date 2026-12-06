locals {
  services = [
    "firebase.googleapis.com",
    "firebasehosting.googleapis.com",
    "cloudfunctions.googleapis.com",
    "run.googleapis.com",
    "artifactregistry.googleapis.com",
    "cloudbuild.googleapis.com",
    "iam.googleapis.com",
    "iamcredentials.googleapis.com",
    "sts.googleapis.com",
    "cloudresourcemanager.googleapis.com",
    "serviceusage.googleapis.com",
    "analyticsadmin.googleapis.com",
    "analyticsdata.googleapis.com",
  ]

  services_ja_ativos = [for s in local.services : s if s != "sts.googleapis.com"]
}

resource "google_project_service" "enabled" {
  for_each           = toset(local.services)
  project            = var.project_id
  service            = each.value
  disable_on_destroy = false
}

import {
  for_each = toset(local.services_ja_ativos)
  to       = google_project_service.enabled[each.value]
  id       = "${var.project_id}/${each.value}"
}
