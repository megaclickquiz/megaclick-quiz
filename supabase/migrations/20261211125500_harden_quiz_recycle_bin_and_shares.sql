-- Ensure permanent deletion is only possible after a quiz has been moved to the recycle bin.
drop policy if exists "Owners delete quizzes" on public.quizzes;
drop policy if exists "Owners permanently delete trashed quizzes" on public.quizzes;
create policy "Owners permanently delete trashed quizzes"
on public.quizzes for delete to authenticated
using (private.is_quiz_owner(id) and deleted_at is not null);

-- Shared editors may edit only active quizzes. Owners can still restore
-- their own deleted quizzes because ownership remains an explicit exception.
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

-- Recipients should not see active share records for quizzes that are in trash.
drop policy if exists "Owners and recipients read quiz shares" on public.quiz_shares;
create policy "Owners and recipients read active quiz shares"
on public.quiz_shares for select to authenticated
using (
  private.is_quiz_owner(quiz_id)
  or (
    shared_with = (select auth.uid())
    and private.can_read_quiz(quiz_id)
  )
);
