-- MegaClick Quiz Library — additive setup only.
-- Creates new library tables; does not alter or delete existing public tables.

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
  on public.quizzes (owner_id, updated_at desc) where deleted_at is null;
create index if not exists quiz_shares_shared_with_idx
  on public.quiz_shares (shared_with, created_at desc);
create index if not exists quiz_shares_quiz_id_idx on public.quiz_shares (quiz_id);

alter table public.quizzes enable row level security;
alter table public.quiz_shares enable row level security;

drop policy if exists "Owners and shared users can read quizzes" on public.quizzes;
create policy "Owners and shared users can read quizzes"
on public.quizzes for select to authenticated
using (
  (owner_id = (select auth.uid()) and deleted_at is null)
  or exists (
    select 1 from public.quiz_shares s
    where s.quiz_id = quizzes.id and s.shared_with = (select auth.uid())
  )
);

drop policy if exists "Owners create quizzes" on public.quizzes;
create policy "Owners create quizzes"
on public.quizzes for insert to authenticated
with check (owner_id = (select auth.uid()));

drop policy if exists "Owners and editors update quizzes" on public.quizzes;
create policy "Owners and editors update quizzes"
on public.quizzes for update to authenticated
using (
  owner_id = (select auth.uid())
  or exists (
    select 1 from public.quiz_shares s
    where s.quiz_id = quizzes.id
      and s.shared_with = (select auth.uid())
      and s.permission = 'editor'
  )
)
with check (
  owner_id = (select auth.uid())
  or exists (
    select 1 from public.quiz_shares s
    where s.quiz_id = quizzes.id
      and s.shared_with = (select auth.uid())
      and s.permission = 'editor'
  )
);

drop policy if exists "Owners manage quiz shares" on public.quiz_shares;
create policy "Owners manage quiz shares"
on public.quiz_shares for all to authenticated
using (
  exists (
    select 1 from public.quizzes q
    where q.id = quiz_shares.quiz_id and q.owner_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1 from public.quizzes q
    where q.id = quiz_shares.quiz_id and q.owner_id = (select auth.uid())
  )
);

drop policy if exists "Recipients read own shares" on public.quiz_shares;
create policy "Recipients read own shares"
on public.quiz_shares for select to authenticated
using (shared_with = (select auth.uid()));

grant select, insert, update on public.quizzes to authenticated;
grant select, insert, update, delete on public.quiz_shares to authenticated;

create or replace function public.set_quiz_updated_at()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_quiz_updated_at on public.quizzes;
create trigger set_quiz_updated_at
before update on public.quizzes
for each row execute function public.set_quiz_updated_at();
