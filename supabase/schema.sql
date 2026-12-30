-- =====================================================
-- BUILDCV CLOUD STORAGE
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Safe to run again; it only creates what is missing.
-- =====================================================

-- -----------------------------------------------------
-- TABLES
-- -----------------------------------------------------

create table if not exists public.resumes (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid()
                references auth.users (id) on delete cascade,
  title       text not null default 'Untitled resume'
                check (char_length(title) between 1 and 120),
  template    text not null default 'modern'
                check (char_length(template) between 1 and 40),
  data        jsonb not null default '{}'::jsonb
                check (pg_column_size(data) < 2000000),
  is_public   boolean not null default false,
  share_slug  text not null unique
                default replace(gen_random_uuid()::text, '-', '')
                check (char_length(share_slug) >= 16),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists resumes_user_updated_idx
  on public.resumes (user_id, updated_at desc);

create table if not exists public.ai_results (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid()
                references auth.users (id) on delete cascade,
  resume_id   uuid references public.resumes (id) on delete set null,
  kind        text not null
                check (kind in ('cover_letter', 'ats_match', 'resume_review')),
  title       text not null default ''
                check (char_length(title) <= 160),
  content     jsonb not null
                check (pg_column_size(content) < 200000),
  created_at  timestamptz not null default now()
);

create index if not exists ai_results_user_created_idx
  on public.ai_results (user_id, created_at desc);

-- -----------------------------------------------------
-- TRIGGERS: keep updated_at fresh and cap storage per user
-- -----------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists resumes_set_updated_at on public.resumes;
create trigger resumes_set_updated_at
  before update on public.resumes
  for each row execute function public.set_updated_at();

create or replace function public.enforce_resume_limit()
returns trigger
language plpgsql
as $$
begin
  if (select count(*) from public.resumes where user_id = new.user_id) >= 25 then
    raise exception 'Resume limit reached (25). Delete one to save another.';
  end if;
  return new;
end;
$$;

drop trigger if exists resumes_limit on public.resumes;
create trigger resumes_limit
  before insert on public.resumes
  for each row execute function public.enforce_resume_limit();

create or replace function public.enforce_ai_result_limit()
returns trigger
language plpgsql
as $$
begin
  if (select count(*) from public.ai_results where user_id = new.user_id) >= 300 then
    raise exception 'Saved AI results limit reached (300). Delete some to save more.';
  end if;
  return new;
end;
$$;

drop trigger if exists ai_results_limit on public.ai_results;
create trigger ai_results_limit
  before insert on public.ai_results
  for each row execute function public.enforce_ai_result_limit();

-- -----------------------------------------------------
-- ROW LEVEL SECURITY: each person only touches their own rows
-- -----------------------------------------------------

alter table public.resumes    enable row level security;
alter table public.ai_results enable row level security;

drop policy if exists "resumes_select_own" on public.resumes;
create policy "resumes_select_own" on public.resumes
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "resumes_insert_own" on public.resumes;
create policy "resumes_insert_own" on public.resumes
  for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "resumes_update_own" on public.resumes;
create policy "resumes_update_own" on public.resumes
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "resumes_delete_own" on public.resumes;
create policy "resumes_delete_own" on public.resumes
  for delete to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "ai_results_select_own" on public.ai_results;
create policy "ai_results_select_own" on public.ai_results
  for select to authenticated
  using (user_id = (select auth.uid()));

-- A result may only point at a resume the same person owns
drop policy if exists "ai_results_insert_own" on public.ai_results;
create policy "ai_results_insert_own" on public.ai_results
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      resume_id is null
      or exists (
        select 1 from public.resumes r
        where r.id = resume_id and r.user_id = (select auth.uid())
      )
    )
  );

drop policy if exists "ai_results_delete_own" on public.ai_results;
create policy "ai_results_delete_own" on public.ai_results
  for delete to authenticated
  using (user_id = (select auth.uid()));

-- -----------------------------------------------------
-- PRIVILEGES: signed-in users only. Visitors get no table access.
-- -----------------------------------------------------

revoke all on public.resumes    from anon;
revoke all on public.ai_results from anon;

grant select, insert, update, delete on public.resumes    to authenticated;
grant select, insert, delete         on public.ai_results to authenticated;

-- -----------------------------------------------------
-- PUBLIC SHARE LINKS
-- Visitors cannot read the table. They can only call this function with the
-- exact secret link code, and it returns one resume, and only if the owner
-- turned sharing on. Nobody can list or search public resumes.
-- -----------------------------------------------------

create or replace function public.get_shared_resume(p_slug text)
returns table (title text, template text, data jsonb, updated_at timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select r.title, r.template, r.data, r.updated_at
  from public.resumes r
  where r.share_slug = p_slug
    and r.is_public = true
  limit 1;
$$;

revoke all on function public.get_shared_resume(text) from public;
grant execute on function public.get_shared_resume(text) to anon, authenticated;
