create schema if not exists private;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  username text unique,
  avatar_url text,
  bio text,
  role text not null default 'user' check (role in ('user', 'admin')),
  suspended boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'pending' check (status in ('pending', 'read', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.security_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  event_type text not null,
  summary text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_submissions_user_id on public.contact_submissions(user_id);
create index if not exists idx_contact_submissions_status_created on public.contact_submissions(status, created_at desc);
create index if not exists idx_security_events_created on public.security_events(created_at desc);

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
      and suspended = false
  );
$$;

revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure private.handle_new_user();

create or replace function private.guard_profile_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not private.is_admin() then
    new.role := old.role;
    new.suspended := old.suspended;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists on_profile_before_update on public.profiles;
create trigger on_profile_before_update
  before update on public.profiles
  for each row execute procedure private.guard_profile_update();

alter table public.profiles enable row level security;
alter table public.contact_submissions enable row level security;
alter table public.security_events enable row level security;

grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.contact_submissions to authenticated;
grant select, insert on public.security_events to authenticated;

create policy "Users can view own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id or private.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id or private.is_admin())
  with check ((select auth.uid()) = id or private.is_admin());

create policy "Users can insert own contact submissions"
  on public.contact_submissions for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can view own or admin all contact submissions"
  on public.contact_submissions for select
  to authenticated
  using ((select auth.uid()) = user_id or private.is_admin());

create policy "Admins can update contact submissions"
  on public.contact_submissions for update
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

create policy "Admins can delete contact submissions"
  on public.contact_submissions for delete
  to authenticated
  using (private.is_admin());

create policy "Authenticated users can log own security events"
  on public.security_events for insert
  to authenticated
  with check ((select auth.uid()) = actor_id);

create policy "Admins can view security events"
  on public.security_events for select
  to authenticated
  using (private.is_admin());
