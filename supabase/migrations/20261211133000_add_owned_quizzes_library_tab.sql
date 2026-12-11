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
