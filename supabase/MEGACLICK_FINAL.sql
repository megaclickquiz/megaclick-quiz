-- MegaClick production reset
-- Run in Supabase SQL Editor after backing up any data you intentionally need to keep.

create extension if not exists pgcrypto;

drop function if exists public.submit_coming_soon(text,text,text,text,text,text,text,text,boolean,boolean,boolean,text);
drop function if exists public.submit_demo_survey(text,text,text,text,text,text,text,text,boolean,boolean,boolean,text);

drop table if exists public.demo_surveys cascade;
drop table if exists public.coming_soon_submissions cascade;

create table public.coming_soon_submissions (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  language text not null default 'en',
  survey_participated boolean not null default false,
  user_type text,
  visit_reason text,
  usage_frequency text,
  favorite_feature text,
  expected_price text,
  biggest_need text,
  privacy_consent boolean not null default false,
  data_usage_consent boolean not null default false,
  email_updates_consent boolean not null default false,
  consent_version text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.demo_surveys (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  language text not null default 'en',
  wanted_demo text not null,
  demo_length text not null,
  convincing_content text not null,
  simplicity text not null,
  first_feature text not null,
  comments text,
  privacy_consent boolean not null default false,
  data_usage_consent boolean not null default false,
  email_updates_consent boolean not null default false,
  consent_version text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.coming_soon_submissions enable row level security;
alter table public.demo_surveys enable row level security;

revoke all on public.coming_soon_submissions from anon, authenticated;
revoke all on public.demo_surveys from anon, authenticated;

create or replace function public.submit_coming_soon(
  p_email text,
  p_language text,
  p_user_type text default null,
  p_visit_reason text default null,
  p_usage_frequency text default null,
  p_favorite_feature text default null,
  p_expected_price text default null,
  p_biggest_need text default null,
  p_privacy_consent boolean default false,
  p_data_usage_consent boolean default false,
  p_email_updates_consent boolean default false,
  p_consent_version text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  normalized_email text := lower(trim(p_email));
  has_survey boolean;
begin
  if normalized_email = '' or normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'invalid_email';
  end if;

  if not p_privacy_consent then
    raise exception 'privacy_consent_required';
  end if;

  if not p_email_updates_consent then
    raise exception 'email_updates_consent_required';
  end if;

  has_survey :=
    p_user_type is not null
    or p_visit_reason is not null
    or p_usage_frequency is not null
    or p_favorite_feature is not null
    or p_expected_price is not null
    or nullif(trim(coalesce(p_biggest_need, '')), '') is not null;

  if has_survey then
    if not p_data_usage_consent then
      raise exception 'data_usage_consent_required';
    end if;

    if p_user_type is null
       or p_visit_reason is null
       or p_usage_frequency is null
       or p_favorite_feature is null
       or p_expected_price is null
       or nullif(trim(coalesce(p_biggest_need, '')), '') is null then
      raise exception 'survey_incomplete';
    end if;
  else
    if p_data_usage_consent then
      raise exception 'invalid_data_usage_consent';
    end if;
  end if;

  insert into public.coming_soon_submissions (
    email, language, survey_participated,
    user_type, visit_reason, usage_frequency,
    favorite_feature, expected_price, biggest_need,
    privacy_consent, data_usage_consent,
    email_updates_consent, consent_version
  )
  values (
    normalized_email,
    lower(split_part(coalesce(p_language, 'en'), '-', 1)),
    has_survey,
    p_user_type, p_visit_reason, p_usage_frequency,
    p_favorite_feature, p_expected_price, nullif(trim(p_biggest_need), ''),
    true, has_survey,
    true, coalesce(nullif(trim(p_consent_version), ''), 'unknown')
  )
  on conflict (email) do update set
    language = excluded.language,
    survey_participated = excluded.survey_participated,
    user_type = excluded.user_type,
    visit_reason = excluded.visit_reason,
    usage_frequency = excluded.usage_frequency,
    favorite_feature = excluded.favorite_feature,
    expected_price = excluded.expected_price,
    biggest_need = excluded.biggest_need,
    privacy_consent = excluded.privacy_consent,
    data_usage_consent = excluded.data_usage_consent,
    email_updates_consent = excluded.email_updates_consent,
    consent_version = excluded.consent_version,
    updated_at = now();
end;
$$;

create or replace function public.submit_demo_survey(
  p_email text,
  p_language text,
  p_wanted_demo text,
  p_demo_length text,
  p_convincing_content text,
  p_simplicity text,
  p_first_feature text,
  p_comments text default null,
  p_privacy_consent boolean default false,
  p_data_usage_consent boolean default false,
  p_email_updates_consent boolean default false,
  p_consent_version text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  normalized_email text := lower(trim(p_email));
begin
  if normalized_email = '' or normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'invalid_email';
  end if;

  if not p_privacy_consent then
    raise exception 'privacy_consent_required';
  end if;

  if not p_data_usage_consent then
    raise exception 'data_usage_consent_required';
  end if;

  if not p_email_updates_consent then
    raise exception 'email_updates_consent_required';
  end if;

  if nullif(trim(coalesce(p_wanted_demo, '')), '') is null
     or nullif(trim(coalesce(p_demo_length, '')), '') is null
     or nullif(trim(coalesce(p_convincing_content, '')), '') is null
     or nullif(trim(coalesce(p_simplicity, '')), '') is null
     or nullif(trim(coalesce(p_first_feature, '')), '') is null then
    raise exception 'survey_incomplete';
  end if;

  insert into public.demo_surveys (
    email, language, wanted_demo, demo_length,
    convincing_content, simplicity, first_feature,
    comments, privacy_consent, data_usage_consent,
    email_updates_consent, consent_version
  )
  values (
    normalized_email,
    lower(split_part(coalesce(p_language, 'en'), '-', 1)),
    p_wanted_demo,
    p_demo_length,
    p_convincing_content,
    p_simplicity,
    p_first_feature,
    nullif(trim(p_comments), ''),
    true, true, true,
    coalesce(nullif(trim(p_consent_version), ''), 'unknown')
  )
  on conflict (email) do update set
    language = excluded.language,
    wanted_demo = excluded.wanted_demo,
    demo_length = excluded.demo_length,
    convincing_content = excluded.convincing_content,
    simplicity = excluded.simplicity,
    first_feature = excluded.first_feature,
    comments = excluded.comments,
    privacy_consent = excluded.privacy_consent,
    data_usage_consent = excluded.data_usage_consent,
    email_updates_consent = excluded.email_updates_consent,
    consent_version = excluded.consent_version,
    updated_at = now();
end;
$$;

revoke all on function public.submit_coming_soon(
  text,text,text,text,text,text,text,text,boolean,boolean,boolean,text
) from public, authenticated;
grant execute on function public.submit_coming_soon(
  text,text,text,text,text,text,text,text,boolean,boolean,boolean,text
) to anon;

revoke all on function public.submit_demo_survey(
  text,text,text,text,text,text,text,text,boolean,boolean,boolean,text
) from public, authenticated;
grant execute on function public.submit_demo_survey(
  text,text,text,text,text,text,text,text,boolean,boolean,boolean,text
) to anon;
