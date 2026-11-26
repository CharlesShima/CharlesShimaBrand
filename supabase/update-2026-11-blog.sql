-- =====================================================================
-- ShimaCharles.ca — blog update: FAQ boxes, videos and "last updated" date
-- Run in Supabase → SQL Editor → New query → paste ALL of this → Run (nothing selected).
-- Safe to run more than once. Doesn't change any existing post content.
-- =====================================================================

alter table public.posts add column if not exists faq_enabled boolean not null default false;
alter table public.posts add column if not exists faq jsonb not null default $q$[]$q$::jsonb;
alter table public.posts add column if not exists videos jsonb not null default $q$[]$q$::jsonb;
alter table public.posts add column if not exists video_position text not null default $q$bottom$q$;
alter table public.posts add column if not exists updated_at timestamptz default now();

update public.posts set updated_at = coalesce(updated_at, published_at, created_at);
