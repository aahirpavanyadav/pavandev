-- Migration: Public contact submissions (nullable user_id) + persistent serverless rate limiting
-- Reversible: see non-destructive rollback notes at bottom of file.

alter table public.contact_submissions
  alter column user_id drop not null;

create table if not exists private.rate_limits (
  key text primary key,
  count integer not null default 1,
  window_start timestamptz not null default now()
);

create index if not exists idx_rate_limits_window_start
  on private.rate_limits(window_start);

create or replace function public.check_rate_limit(
  p_key text,
  p_window_seconds integer default 600,
  p_max_requests integer default 5
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_allowed boolean;
begin
  if p_key is null or length(trim(p_key)) = 0 or p_window_seconds <= 0 or p_max_requests <= 0 then
    return false;
  end if;

  if random() < 0.05 then
    delete from private.rate_limits
    where window_start + make_interval(secs => p_window_seconds) < now() - interval '1 hour';
  end if;

  insert into private.rate_limits (key, count, window_start)
  values (p_key, 1, now())
  on conflict (key) do update set
    count = case
      when private.rate_limits.window_start + make_interval(secs => p_window_seconds) <= now()
      then 1
      else private.rate_limits.count + 1
    end,
    window_start = case
      when private.rate_limits.window_start + make_interval(secs => p_window_seconds) <= now()
      then now()
      else private.rate_limits.window_start
    end
  returning count <= p_max_requests into v_allowed;

  return coalesce(v_allowed, false);
end;
$$;

revoke all on function public.check_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.check_rate_limit(text, integer, integer) to service_role;

-- Non-destructive rollback (preserves all existing contact_submissions rows):
-- revoke execute on function public.check_rate_limit(text, integer, integer) from service_role;
-- drop function if exists public.check_rate_limit(text, integer, integer);
-- drop table if exists private.rate_limits;
