-- Additive Indian Legal Compliance & Privacy Rights Tables (DPDP Act 2023)
-- Non-destructive: adds consent_records and privacy_requests without altering existing tables or policies.

create table if not exists public.consent_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_email text,
  purpose text not null check (purpose in ('account_essential', 'contact_inquiry', 'privacy_policy_ack')),
  granted boolean not null,
  policy_version text not null,
  source text not null check (source in ('register', 'contact', 'account_privacy', 'oauth')),
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_consent_records_user_created
  on public.consent_records (user_id, created_at desc);

alter table public.consent_records enable row level security;

create policy "Users can view own consent records"
  on public.consent_records
  for select
  using ((select auth.uid()) = user_id);

create policy "Users can insert own consent records"
  on public.consent_records
  for insert
  with check ((select auth.uid()) = user_id);

create policy "Admins can view all consent records"
  on public.consent_records
  for select
  using (private.is_admin());

-- Privacy rights requests (Access, Correction, Erasure, Grievance)
create table if not exists public.privacy_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  request_type text not null check (request_type in ('access', 'correction', 'erasure', 'grievance')),
  status text not null default 'open' check (status in ('open', 'in_review', 'completed', 'rejected')),
  details text not null,
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_privacy_requests_user_created
  on public.privacy_requests (user_id, created_at desc);

alter table public.privacy_requests enable row level security;

create policy "Users can view own privacy requests"
  on public.privacy_requests
  for select
  using ((select auth.uid()) = user_id);

create policy "Users can create own privacy requests"
  on public.privacy_requests
  for insert
  with check ((select auth.uid()) = user_id);

create policy "Admins can view all privacy requests"
  on public.privacy_requests
  for select
  using (private.is_admin());

create policy "Admins can update privacy requests"
  on public.privacy_requests
  for update
  using (private.is_admin())
  with check (private.is_admin());
