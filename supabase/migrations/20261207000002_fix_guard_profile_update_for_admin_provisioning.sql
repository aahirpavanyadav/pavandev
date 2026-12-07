-- Migration: Allow postgres / service_role admin provisioning in guard_profile_update
-- while continuing to block all anon/authenticated self-promotion.
-- Reads role from request.jwt.claims (PostgREST sets this JSON for all JWT requests).

create or replace function private.guard_profile_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_jwt_role text;
begin
  v_jwt_role := coalesce(
    nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    'postgres'
  );

  if v_jwt_role in ('anon', 'authenticated') and not private.is_admin() then
    new.role := old.role;
    new.suspended := old.suspended;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
