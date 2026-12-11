-- MegaClick Quiz Library — additive setup only.
-- Creates new library tables and private authorization helpers.
-- Does not alter or delete existing public tables.

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 120),
  description text not null default '' check (char_length(description) <= 1000),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.quiz_shares (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  shared_with uuid not null references auth.users(id) on delete cascade,
  permission text not null default 'viewer' check (permission in ('viewer', 'editor')),
  created_at timestamptz not null default now(),
  unique (quiz_id, shared_with)
);

create index if not exists quizzes_owner_updated_idx
  on public.quizzes (owner_id, updated_at desc, id desc) where deleted_at is null;
create index if not exists quizzes_owner_trash_idx
  on public.quizzes (owner_id, deleted_at desc, id desc) where deleted_at is not null;
create index if not exists quiz_shares_shared_with_idx
  on public.quiz_shares (shared_with, created_at desc, id desc);
create index if not exists quiz_shares_quiz_id_idx on public.quiz_shares (quiz_id);

-- Private SECURITY DEFINER helpers prevent recursive RLS checks between
-- quizzes and quiz_shares. They are not exposed through the Data API.
create or replace function private.is_quiz_owner(p_quiz_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select auth.uid() is not null and exists (
    select 1 from public.quizzes q
    where q.id = p_quiz_id and q.owner_id = (select auth.uid())
  );
$$;

create or replace function private.can_read_quiz(p_quiz_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select auth.uid() is not null and exists (
    select 1
    from public.quiz_shares s
    join public.quizzes q on q.id = s.quiz_id
    where s.quiz_id = p_quiz_id
      and s.shared_with = (select auth.uid())
      and q.deleted_at is null
  );
$$;

create or replace function private.can_edit_quiz(p_quiz_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select auth.uid() is not null and (
    private.is_quiz_owner(p_quiz_id)
    or exists (
      select 1 from public.quiz_shares s
      where s.quiz_id = p_quiz_id
        and s.shared_with = (select auth.uid())
        and s.permission = 'editor'
    )
  );
$$;

revoke all on function private.is_quiz_owner(uuid) from public, anon, service_role;
revoke all on function private.can_read_quiz(uuid) from public, anon, service_role;
revoke all on function private.can_edit_quiz(uuid) from public, anon, service_role;
grant execute on function private.is_quiz_owner(uuid) to authenticated;
grant execute on function private.can_read_quiz(uuid) to authenticated;
grant execute on function private.can_edit_quiz(uuid) to authenticated;

alter table public.quizzes enable row level security;
alter table public.quiz_shares enable row level security;

drop policy if exists "Owners and shared users can read quizzes" on public.quizzes;
drop policy if exists "Owners create quizzes" on public.quizzes;
drop policy if exists "Owners and editors update quizzes" on public.quizzes;
drop policy if exists "Owners delete quizzes" on public.quizzes;
create policy "Owners and shared users can read quizzes"
on public.quizzes for select to authenticated
using (owner_id = (select auth.uid()) or private.can_read_quiz(id));

create policy "Owners create quizzes"
on public.quizzes for insert to authenticated
with check (owner_id = (select auth.uid()));

create policy "Owners and editors update quizzes"
on public.quizzes for update to authenticated
using (private.can_edit_quiz(id))
with check (private.can_edit_quiz(id));

create policy "Owners delete quizzes"
on public.quizzes for delete to authenticated
using (private.is_quiz_owner(id));

drop policy if exists "Owners manage quiz shares" on public.quiz_shares;
drop policy if exists "Recipients read own shares" on public.quiz_shares;
drop policy if exists "Owners create quiz shares" on public.quiz_shares;
drop policy if exists "Owners update quiz shares" on public.quiz_shares;
drop policy if exists "Owners delete quiz shares" on public.quiz_shares;

create policy "Owners and recipients read quiz shares"
on public.quiz_shares for select to authenticated
using (shared_with = (select auth.uid()) or private.is_quiz_owner(quiz_id));

create policy "Owners create quiz shares"
on public.quiz_shares for insert to authenticated
with check (private.is_quiz_owner(quiz_id));

create policy "Owners update quiz shares"
on public.quiz_shares for update to authenticated
using (private.is_quiz_owner(quiz_id))
with check (private.is_quiz_owner(quiz_id));

create policy "Owners delete quiz shares"
on public.quiz_shares for delete to authenticated
using (private.is_quiz_owner(quiz_id));

-- Supabase projects may have permissive legacy default grants. Explicitly
-- remove anonymous/PUBLIC access instead of relying on project-wide defaults.
revoke all on table public.quizzes from anon, public;
revoke all on table public.quiz_shares from anon, public;

grant select, insert, update, delete on public.quizzes to authenticated, service_role;
grant select, insert, update, delete on public.quiz_shares to authenticated, service_role;

-- Quiz ownership is immutable. Editors can edit content, but cannot take
-- ownership or move another user's quiz to/from the recycle bin.
create or replace function private.protect_quiz_owner_and_trash()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.owner_id is distinct from old.owner_id then
    raise exception 'quiz_owner_immutable' using errcode = '42501';
  end if;

  if old.owner_id is distinct from (select auth.uid())
     and new.deleted_at is distinct from old.deleted_at then
    raise exception 'only_owner_can_manage_trash' using errcode = '42501';
  end if;

  return new;
end;
$$;

revoke all on function private.protect_quiz_owner_and_trash() from public, anon, authenticated, service_role;
drop trigger if exists protect_quiz_owner_and_trash on public.quizzes;
create trigger protect_quiz_owner_and_trash
before update on public.quizzes
for each row execute function private.protect_quiz_owner_and_trash();

create or replace function public.set_quiz_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_quiz_updated_at() from public, anon, authenticated, service_role;
drop trigger if exists set_quiz_updated_at on public.quizzes;
create trigger set_quiz_updated_at
before update on public.quizzes
for each row execute function public.set_quiz_updated_at();


-- Keep the one-off setup script aligned with the hardened recycle-bin policies.
drop policy if exists "Owners delete quizzes" on public.quizzes;
drop policy if exists "Owners permanently delete trashed quizzes" on public.quizzes;
create policy "Owners permanently delete trashed quizzes"
on public.quizzes for delete to authenticated
using (private.is_quiz_owner(id) and deleted_at is not null);

create or replace function private.can_edit_quiz(p_quiz_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select auth.uid() is not null and (
    private.is_quiz_owner(p_quiz_id)
    or exists (
      select 1
      from public.quiz_shares s
      join public.quizzes q on q.id = s.quiz_id
      where s.quiz_id = p_quiz_id
        and s.shared_with = (select auth.uid())
        and s.permission = 'editor'
        and q.deleted_at is null
    )
  );
$$;
revoke all on function private.can_edit_quiz(uuid) from public, anon, service_role;
grant execute on function private.can_edit_quiz(uuid) to authenticated;

drop policy if exists "Owners and recipients read quiz shares" on public.quiz_shares;
drop policy if exists "Owners and recipients read active quiz shares" on public.quiz_shares;
create policy "Owners and recipients read active quiz shares"
on public.quiz_shares for select to authenticated
using (
  private.is_quiz_owner(quiz_id)
  or (
    shared_with = (select auth.uid())
    and private.can_read_quiz(quiz_id)
  )
);


-- RLS-aware search used by the library search box. SECURITY INVOKER is intentional.
create or replace function public.search_library_quizzes(
  p_query text,
  p_tab text default 'all',
  p_sort text default 'recent',
  p_limit integer default 25,
  p_offset integer default 0
)
returns table (
  id uuid,
  title text,
  description text,
  status text,
  created_at timestamptz,
  updated_at timestamptz,
  owner_id uuid,
  deleted_at timestamptz,
  shared_permission text
)
language sql
stable
security invoker
set search_path = ''
as $$
  select
    q.id, q.title, q.description, q.status, q.created_at, q.updated_at,
    q.owner_id, q.deleted_at,
    case when qs.quiz_id is null then null else qs.permission end as shared_permission
  from public.quizzes q
  left join public.quiz_shares qs
    on qs.quiz_id = q.id
   and qs.shared_with = (select auth.uid())
  where
    (
      (p_tab = 'all' and q.deleted_at is null)
      or (p_tab = 'shared' and q.deleted_at is null and qs.quiz_id is not null)
      or (p_tab = 'trash' and q.owner_id = (select auth.uid()) and q.deleted_at is not null)
    )
    and (
      nullif(btrim(p_query), '') is null
      or strpos(lower(q.title), lower(btrim(p_query))) > 0
      or strpos(lower(q.description), lower(btrim(p_query))) > 0
    )
  order by
    case when p_sort = 'name' then lower(q.title) end asc nulls last,
    case when p_sort = 'oldest' then q.updated_at end asc nulls last,
    case when p_sort not in ('name', 'oldest') then q.updated_at end desc nulls last,
    q.id desc
  limit least(greatest(coalesce(p_limit, 25), 1), 50)
  offset greatest(coalesce(p_offset, 0), 0);
$$;
revoke all on function public.search_library_quizzes(text, text, text, integer, integer) from public, anon;
grant execute on function public.search_library_quizzes(text, text, text, integer, integer) to authenticated;


-- Include the My Quizzes filter in fresh installations.
-- Add a first-class "My quizzes" filter to the RLS-aware search.
-- SECURITY INVOKER keeps the caller's quiz/share policies in force.
create or replace function public.search_library_quizzes(
  p_query text,
  p_tab text default 'all',
  p_sort text default 'recent',
  p_limit integer default 25,
  p_offset integer default 0
)
returns table (
  id uuid,
  title text,
  description text,
  status text,
  created_at timestamptz,
  updated_at timestamptz,
  owner_id uuid,
  deleted_at timestamptz,
  shared_permission text
)
language sql
stable
security invoker
set search_path = ''
as $$
  select
    q.id,
    q.title,
    q.description,
    q.status,
    q.created_at,
    q.updated_at,
    q.owner_id,
    q.deleted_at,
    case when qs.quiz_id is null then null else qs.permission end as shared_permission
  from public.quizzes q
  left join public.quiz_shares qs
    on qs.quiz_id = q.id
   and qs.shared_with = (select auth.uid())
  where
    (
      (p_tab = 'all' and q.deleted_at is null)
      or (p_tab = 'mine' and q.owner_id = (select auth.uid()) and q.deleted_at is null)
      or (p_tab = 'shared' and q.deleted_at is null and qs.quiz_id is not null)
      or (p_tab = 'trash' and q.owner_id = (select auth.uid()) and q.deleted_at is not null)
    )
    and (
      nullif(btrim(p_query), '') is null
      or strpos(lower(q.title), lower(btrim(p_query))) > 0
      or strpos(lower(q.description), lower(btrim(p_query))) > 0
    )
  order by
    case when p_sort = 'name' then lower(q.title) end asc nulls last,
    case when p_sort = 'oldest' then q.updated_at end asc nulls last,
    case when p_sort not in ('name', 'oldest') then q.updated_at end desc nulls last,
    q.id desc
  limit least(greatest(coalesce(p_limit, 25), 1), 50)
  offset greatest(coalesce(p_offset, 0), 0);
$$;

revoke all on function public.search_library_quizzes(text, text, text, integer, integer) from public, anon;
grant execute on function public.search_library_quizzes(text, text, text, integer, integer) to authenticated;
