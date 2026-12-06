locals {
  www_host = "www.${var.domain}"
}

resource "google_firebase_project" "main" {
  provider   = google-beta
  project    = var.project_id
  depends_on = [google_project_service.enabled]
}

import {
  to = google_firebase_project.main
  id = "projects/${var.project_id}"
}

resource "google_firebase_hosting_site" "site" {
  provider   = google-beta
  project    = var.project_id
  site_id    = var.hosting_site_id
  depends_on = [google_firebase_project.main]
}

import {
  to = google_firebase_hosting_site.site
  id = "projects/${var.project_id}/sites/${var.hosting_site_id}"
}

resource "google_firebase_hosting_custom_domain" "www" {
  provider              = google-beta
  project               = var.project_id
  site_id               = google_firebase_hosting_site.site.site_id
  custom_domain         = local.www_host
  wait_dns_verification = false
}

import {
  to = google_firebase_hosting_custom_domain.www
  id = "projects/${var.project_id}/sites/${var.hosting_site_id}/customDomains/${local.www_host}"
}

resource "google_firebase_hosting_custom_domain" "apex" {
  provider              = google-beta
  project               = var.project_id
  site_id               = google_firebase_hosting_site.site.site_id
  custom_domain         = var.domain
  redirect_target       = local.www_host
  wait_dns_verification = false
  depends_on            = [google_firebase_hosting_custom_domain.www]
}

import {
  to = google_firebase_hosting_custom_domain.apex
  id = "projects/${var.project_id}/sites/${var.hosting_site_id}/customDomains/${var.domain}"
}

resource "google_firebase_web_app" "site" {
  provider        = google-beta
  project         = var.project_id
  display_name    = "Agência 24/7 - Landing Page"
  deletion_policy = "DELETE"
  depends_on      = [google_firebase_project.main]
}

import {
  to = google_firebase_web_app.site
  id = "projects/${var.project_id}/webApps/1:898635138359:web:d0ccce9d9df7c006aac6b2"
}
