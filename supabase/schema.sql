create extension if not exists pgcrypto;

create table if not exists venues (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  tagline text,
  description text,
  capacity integer,
  price_per_hour decimal(10,2),
  price_full_day decimal(10,2),
  location text,
  address text,
  amenities text[],
  images text[],
  thumbnail text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists time_slots (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  start_time time not null,
  end_time time not null,
  slot_type text
);

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  booking_ref text unique not null,
  venue_id uuid references venues(id),
  guest_name text not null,
  guest_email text not null,
  guest_phone text not null,
  organization text,
  event_name text not null,
  event_type text not null,
  expected_guests integer not null,
  special_requests text,
  booking_date date not null,
  time_slot_id uuid references time_slots(id),
  duration_type text not null,
  status text default 'pending',
  admin_notes text,
  reviewed_at timestamptz,
  reviewed_by text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table bookings enable row level security;

drop policy if exists "Public can create bookings" on bookings;
create policy "Public can create bookings" on bookings
  for insert with check (true);

drop policy if exists "Admins can manage bookings" on bookings;
create policy "Admins can manage bookings" on bookings
  for all using (
    auth.jwt() ->> 'role' = 'admin' OR
    auth.jwt() -> 'user_metadata' ->> 'role' = 'admin'
  );

drop policy if exists "Users can view own booking" on bookings;
create policy "Users can view own booking" on bookings
  for select using (true);
