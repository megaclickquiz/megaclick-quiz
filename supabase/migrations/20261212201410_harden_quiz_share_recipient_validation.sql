
-- Reject null permissions and exclude disabled/deleted recipients from sharing.

create or replace function public.share_quiz_with_email(
  p_quiz_id uuid,
  p_email text,
  p_permission text default 'viewer'
)
returns table (status text, share_id uuid, permission text)
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_owner_id uuid := (select auth.uid());
  v_recipient_id uuid;
  v_share_id uuid;
  v_existing_permission text;
  v_normalized_email text := lower(btrim(coalesce(p_email, '')));
  v_share_count integer;
begin
  if v_owner_id is null then
    raise exception 'authentication_required' using errcode = '42501';
  end if;

  if p_quiz_id is null then
    return query select 'invalid_quiz'::text, null::uuid, null::text;
    return;
  end if;

  if p_permission is null or p_permission not in ('viewer', 'editor') then
    return query select 'invalid_permission'::text, null::uuid, null::text;
    return;
  end if;

  if char_length(v_normalized_email) not between 5 and 254
     or v_normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    return query select 'invalid_email'::text, null::uuid, null::text;
    return;
  end if;

  if not exists (
    select 1 from public.quizzes q
    where q.id = p_quiz_id
      and q.owner_id = v_owner_id
      and q.deleted_at is null
  ) then
    raise exception 'quiz_not_owned_or_not_active' using errcode = '42501';
  end if;

  select u.id into v_recipient_id
  from auth.users u
  where lower(u.email) = v_normalized_email
    and u.email_confirmed_at is not null
    and u.deleted_at is null
    and (u.banned_until is null or u.banned_until <= now())
  limit 1;

  if v_recipient_id is null then
    return query select 'account_unavailable'::text, null::uuid, null::text;
    return;
  end if;

  if v_recipient_id = v_owner_id then
    return query select 'cannot_share_self'::text, null::uuid, null::text;
    return;
  end if;

  select s.id, s.permission into v_share_id, v_existing_permission
  from public.quiz_shares s
  where s.quiz_id = p_quiz_id and s.shared_with = v_recipient_id;

  if found then
    if v_existing_permission = p_permission then
      return query select 'already_shared'::text, v_share_id, v_existing_permission;
      return;
    end if;

    update public.quiz_shares s set permission = p_permission where s.id = v_share_id;
    return query select 'updated'::text, v_share_id, p_permission;
    return;
  end if;

  select count(*) into v_share_count
  from public.quiz_shares s where s.quiz_id = p_quiz_id;

  if v_share_count >= 50 then
    return query select 'share_limit_reached'::text, null::uuid, null::text;
    return;
  end if;

  insert into public.quiz_shares (quiz_id, shared_with, permission)
  values (p_quiz_id, v_recipient_id, p_permission)
  on conflict (quiz_id, shared_with)
  do update set permission = excluded.permission
  returning id into v_share_id;

  return query select 'shared'::text, v_share_id, p_permission;
end;
$function$;

create or replace function public.get_quiz_share_details(p_quiz_id uuid)
returns table (id uuid, shared_with uuid, email text, permission text, created_at timestamptz)
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_owner_id uuid := (select auth.uid());
begin
  if v_owner_id is null then
    raise exception 'authentication_required' using errcode = '42501';
  end if;

  if not exists (
    select 1 from public.quizzes q
    where q.id = p_quiz_id
      and q.owner_id = v_owner_id
      and q.deleted_at is null
  ) then
    raise exception 'quiz_not_owned_or_not_active' using errcode = '42501';
  end if;

  return query
  select s.id, s.shared_with, u.email::text, s.permission, s.created_at
  from public.quiz_shares s
  join auth.users u on u.id = s.shared_with and u.deleted_at is null
  where s.quiz_id = p_quiz_id
  order by s.created_at desc, s.id desc;
end;
$function$;

revoke all on function public.share_quiz_with_email(uuid, text, text) from public, anon, service_role;
grant execute on function public.share_quiz_with_email(uuid, text, text) to authenticated;
revoke all on function public.get_quiz_share_details(uuid) from public, anon, service_role;
grant execute on function public.get_quiz_share_details(uuid) to authenticated;
