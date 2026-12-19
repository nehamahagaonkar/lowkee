create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  brand_name text,
  source text default 'website',
  created_at timestamptz not null default now()
);

create unique index waitlist_email_unique on public.waitlist (lower(email));
alter table public.waitlist enable row level security;

create policy "anon can join waitlist"
  on public.waitlist
  for insert
  to anon
  with check (true);
