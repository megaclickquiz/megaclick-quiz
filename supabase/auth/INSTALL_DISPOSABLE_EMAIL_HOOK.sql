-- MegaClick Auth: optional pre-signup disposable email protection
-- ADDITIVE ONLY: creates a dedicated schema and function.
-- This script does not alter or delete any existing public tables or functions.
--
-- After running this script, enable the "Before User Created" Auth Hook in
-- Supabase Dashboard and select:
--   megaclick_auth.block_disposable_email_domains
--
-- Maintain the domain list as providers change. This is a practical blocklist,
-- not a guarantee that every disposable mailbox can be detected.

begin;

create schema if not exists megaclick_auth;

revoke all on schema megaclick_auth from public, anon, authenticated;
grant usage on schema megaclick_auth to supabase_auth_admin;

create or replace function megaclick_auth.block_disposable_email_domains(event jsonb)
returns jsonb
language plpgsql
-- SECURITY INVOKER is the default: this hook only inspects its JSON event and needs no elevated database privileges.
set search_path = ''
as $function$
declare
  user_email text;
  email_domain text;
  blocked_domains text[] := array[
    '10minutemail.com',
    '10minutemail.net',
    'dispostable.com',
    'discard.email',
    'emailondeck.com',
    'fakeinbox.com',
    'getnada.com',
    'guerrillamail.com',
    'guerrillamailblock.com',
    'inboxkitten.com',
    'mailcatch.com',
    'maildrop.cc',
    'mailinator.com',
    'mailinator.net',
    'mailnesia.com',
    'mailpoof.com',
    'mintemail.com',
    'mohmal.com',
    'sharklasers.com',
    'tempmail.com',
    'tempmail.ninja',
    'temp-mail.org',
    'tempail.com',
    'tempinbox.com',
    'throwawaymail.com',
    'trashmail.com',
    'yopmail.com',
    'yopmail.fr',
    'yopmail.net'
  ];
  blocked_domain text;
begin
  user_email := lower(trim(coalesce(event #>> '{user,email}', '')));
  if user_email = '' or position('@' in user_email) = 0 then
    return '{}'::jsonb;
  end if;

  email_domain := rtrim(split_part(user_email, '@', 2), '.');

  foreach blocked_domain in array blocked_domains loop
    if email_domain = blocked_domain
      or email_domain like '%.' || blocked_domain then
      return jsonb_build_object(
        'error',
        jsonb_build_object(
          'http_code', 403,
          'message', 'Signups from temporary email providers are not allowed.'
        )
      );
    end if;
  end loop;

  return '{}'::jsonb;
end;
$function$;

revoke all on function megaclick_auth.block_disposable_email_domains(jsonb)
  from public, anon, authenticated;
grant execute on function megaclick_auth.block_disposable_email_domains(jsonb)
  to supabase_auth_admin;

commit;
