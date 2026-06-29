-- Upgrade an existing database created from 001_initial_schema.sql (Stripe era)
-- to the manual UPI payment model. Safe to run multiple times.

alter table public.bookings add column if not exists external_payment_id text;

alter table public.payments add column if not exists paid_at timestamptz;
alter table public.payments add column if not exists verification_notes text;

-- The old Stripe column is no longer used by the app. It is kept for safety,
-- but you may drop it once you confirm nothing depends on it:
-- alter table public.bookings drop column if exists stripe_session_id;
