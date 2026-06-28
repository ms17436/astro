# Deploy to Google Cloud Run

This is the recommended container deployment path for this project.

## Why Cloud Run

- runs directly from a Docker image
- scales to zero
- good free-tier coverage for an MVP
- easy to automate from GitHub

## Prerequisites

- a Google Cloud project
- billing enabled
- Artifact Registry enabled
- Cloud Run enabled
- a service account with Cloud Run and Artifact Registry permissions
- GitHub Actions OIDC or a deploy key strategy

## Suggested service settings

- region: `us-central1` or another cost-efficient region
- min instances: `0`
- max instances: `3`
- memory: `512Mi`
- CPU: `1`
- port: `3000`

## GitHub secrets needed

- `GCP_WORKLOAD_IDENTITY_PROVIDER`
- `GCP_SERVICE_ACCOUNT`
- `GCP_PROJECT_ID`
- `GCP_REGION`
- `GCP_ARTIFACT_REPOSITORY`

## Runtime environment variables

Add these in Cloud Run:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CALCOM_EMBED_URL`
- `NEXT_PUBLIC_UPI_ID`
- `NEXT_PUBLIC_UPI_NAME`
- `NEXT_PUBLIC_UPI_QR_IMAGE_URL`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `CALCOM_WEBHOOK_SECRET`

## Deploy flow

1. Push the code to GitHub.
2. Run the `Publish Docker Image` workflow or use the `Deploy to Cloud Run` workflow.
3. Set the Cloud Run service URL in `NEXT_PUBLIC_SITE_URL`.
4. Configure the Cal.com webhook to the live domain and make sure the UPI values are set for the booking page.
