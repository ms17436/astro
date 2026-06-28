create extension if not exists pgcrypto;

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  city text not null,
  date_of_birth text not null,
  time_of_birth text not null,
  place_of_birth text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists customers_email_idx on public.customers (email);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  duration_minutes integer not null,
  price_inr integer not null,
  active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  service_id uuid not null references public.services(id),
  slot_start timestamptz null,
  slot_end timestamptz null,
  status text not null default 'pending_verification',
  notes text null,
  calcom_booking_id text null,
  external_payment_id text null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists bookings_customer_id_idx on public.bookings (customer_id);
create index if not exists bookings_status_idx on public.bookings (status);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  amount_inr integer not null,
  currency text not null default 'INR',
  provider text not null,
  provider_payment_id text null,
  status text not null default 'submitted',
  paid_at timestamptz null,
  verification_notes text null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists payments_booking_id_idx on public.payments (booking_id);

create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  message text not null,
  source text not null default 'website',
  created_at timestamptz not null default timezone('utc', now())
);

insert into public.services (slug, title, description, duration_minutes, price_inr, active)
values
  (
    'janam-kundli-reading',
    'Janam Kundli Reading',
    'A foundational reading covering strengths, challenges, life themes, and important planetary influences.',
    60,
    1499,
    true
  ),
  (
    'career-business-consultation',
    'Career & Business Consultation',
    'Focused session for job change, entrepreneurship, business growth, and decision-making timing.',
    45,
    1999,
    true
  ),
  (
    'marriage-relationship-guidance',
    'Marriage & Relationship Guidance',
    'A session for compatibility, marriage timing, emotional harmony, and relationship concerns.',
    45,
    1799,
    true
  )
on conflict (slug) do nothing;
