-- Placeholder schema script for Supabase setup.
-- Run each block in the Supabase SQL editor.

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  dietary_preference text default 'balanced',
  timezone text,
  created_at timestamp with time zone default now()
);

create table if not exists public.user_metrics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users (id) on delete cascade,
  sleep_hours numeric,
  activity_minutes integer,
  stress_level integer,
  date date default current_date,
  inserted_at timestamp with time zone default now()
);

create table if not exists public.meal_recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users (id) on delete cascade,
  meal_type text,
  meal_name text,
  description text,
  macros jsonb,
  why text,
  date date default current_date,
  created_at timestamp with time zone default now()
);

create table if not exists public.content_feed (
  id uuid primary key default gen_random_uuid(),
  title text,
  url text,
  category text,
  summary text,
  published_at timestamp with time zone,
  created_at timestamp with time zone default now()
);
