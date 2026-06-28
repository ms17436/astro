# Deploy to AWS with GitHub

AWS is supported, but it is not the simplest free-tier path for this project.

## Recommended AWS shape

- `GitHub Actions` for CI/CD
- `GHCR` or `ECR` for Docker images
- `ECS` / `ECS Express Mode` for running the container
- `Supabase` remains the managed database

## Why AWS is optional here

- more setup than Cloud Run
- free-tier coverage is weaker for a public-facing web app
- better when you want tighter AWS control later

## Minimal AWS flow

1. Push code to GitHub.
2. Build the image in GitHub Actions.
3. Push the image to `ECR`.
4. Deploy the image to `ECS`.
5. Add the same environment variables used by the Docker container.

## Needed environment variables

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CALCOM_EMBED_URL`
- `NEXT_PUBLIC_UPI_ID`
- `NEXT_PUBLIC_UPI_NAME`
- `NEXT_PUBLIC_UPI_QR_IMAGE_URL`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `CALCOM_WEBHOOK_SECRET`

## When to choose AWS

Choose AWS if you already use AWS for DNS, IAM, monitoring, networking, or if you expect to standardize your infrastructure there later.
