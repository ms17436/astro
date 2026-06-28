# Mayank Vashishtha Astrology Website

A Docker-first `Next.js` website for an astrologer business with:

- marketing pages
- contact inquiry capture
- live slot booking via `Cal.com`
- manual `UPI` payment submission
- customer, booking, payment, and inquiry storage in `Supabase`

## Stack

- `Next.js` App Router
- `Tailwind CSS`
- `Supabase` for Postgres-backed storage
- manual `UPI` payment verification for v1
- `Cal.com` embed + webhook sync for live scheduling
- `Docker` for local-free, portable deployment

## No local Node install required

This project is designed so you do **not** need `npm` or `node_modules` on your machine.

Use Docker only:

```bash
cp .env.example .env
docker compose up --build
```

The app runs on [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env` and fill in:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CALCOM_EMBED_URL`
- `NEXT_PUBLIC_UPI_ID`
- `NEXT_PUBLIC_UPI_NAME`
- `NEXT_PUBLIC_UPI_QR_IMAGE_URL`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `CALCOM_WEBHOOK_SECRET`

## Supabase setup

1. Create a Supabase project.
2. Open the SQL editor.
3. Run the SQL in `supabase/migrations/001_initial_schema.sql`.
4. Copy your project URL and keys into `.env`.

This creates:

- `customers`
- `services`
- `bookings`
- `payments`
- `contact_requests`

## Manual UPI setup

1. Decide the UPI ID where customers should pay.
2. Add the UPI values to `.env`:
   - `NEXT_PUBLIC_UPI_ID`
   - `NEXT_PUBLIC_UPI_NAME`
   - `NEXT_PUBLIC_UPI_QR_IMAGE_URL` (optional)
3. Customers pay manually and then submit the transaction/reference number in the booking form.
4. Verify submitted payments from the `payments` table in Supabase and confirm the consultation manually.

## Cal.com setup

1. Create your booking event in Cal.com.
2. Put your public embed URL into `NEXT_PUBLIC_CALCOM_EMBED_URL`.
3. Configure a webhook to:
   - `https://your-domain.com/api/webhooks/calcom`
4. Reuse the same customer email across the website form and scheduler so records can be matched.

## GitHub

Yes, GitHub fits this project well.

Recommended setup:

1. Push this repository to GitHub.
2. Use the included GitHub Actions workflow to build the Docker image on every push.
3. Optionally publish the image to `GHCR` (GitHub Container Registry).
4. Deploy the container from GitHub to a free-tier or low-cost host.

## Deployment recommendation

### Best free-tier container option

`Google Cloud Run`

- Docker-native
- scales to zero
- generous always-free tier for moderate traffic
- easy to connect from GitHub Actions or from a pushed container image

### Simpler hobby alternative

`Koyeb`

- easy Docker deployment from GitHub
- one free web service
- good for MVP testing
- less production headroom than Cloud Run

### AWS

AWS is possible, but it is not the best free-tier choice for this project in 2026.

If you want AWS anyway, use:

- `ECR` for images
- `ECS` / `ECS Express Mode` for deployment
- GitHub Actions for build and deploy

That gives more control, but more setup and less free-tier friendliness than Cloud Run.

## GitHub Actions

Included:

- `ci.yml`: builds the Docker image on push and PR

You can extend this with:

- image publish to `ghcr.io`
- deploy to Cloud Run using GitHub secrets

## Notes

- The site currently contains placeholder bio/contact details that should be replaced with real brand content.
- Live slot syncing depends on your final Cal.com webhook payload shape and account configuration.
- Payment + booking persistence is implemented through API routes, with manual UPI verification for v1.
