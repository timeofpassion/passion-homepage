-- Apply only to the NEW dedicated Academy project after security review.
-- No changes to the intranet project. No live users, sample posts, or secrets.
begin;
create schema if not exists academy_private;
revoke all on schema academy_private from public, anon, authenticated;
grant usage on schema academy_private to authenticated;
create table public.academy_profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 nickname text not null check (char_length(btrim(nickname)) between 2 and 24),
 consent_version text not null check (consent_version = '2026-12-29-v1'),
 created_at timestamptz not null default now()
);
create table public.academy_posts (
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null references public.academy_profiles(id) on delete cascade,
 board text not null check (board in ('introductions','questions','clinic','global','ai','share')),
 title text not null check (char_length(btrim(title)) between 2 and 120),
 body text not null check (char_length(btrim(body)) between 2 and 10000),
 created_at timestamptz not null default now(),
 hidden boolean not null default false
);
create table public.academy_comments (
 id uuid primary key default gen_random_uuid(),
 post_id uuid not null references public.academy_posts(id) on delete cascade,
 author_id uuid not null references public.academy_profiles(id) on delete cascade,
 body text not null check (char_length(btrim(body)) between 1 and 2000),
 created_at timestamptz not null default now(),
 hidden boolean not null default false
);
create table public.academy_reports (
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid not null references public.academy_profiles(id) on delete cascade,
 post_id uuid not null references public.academy_posts(id) on delete cascade,
 reason text not null check (char_length(btrim(reason)) between 2 and 500),
 created_at timestamptz not null default now(),
 resolved_at timestamptz,
 unique(reporter_id,post_id)
);
create index academy_posts_board_created_idx on public.academy_posts(board,created_at desc,id);
create index academy_posts_created_idx on public.academy_posts(created_at desc,id);
create index academy_posts_author_idx on public.academy_posts(author_id);
create index academy_comments_post_created_idx on public.academy_comments(post_id,created_at);
create index academy_comments_author_idx on public.academy_comments(author_id);
create index academy_reports_post_idx on public.academy_reports(post_id);
alter table public.academy_profiles enable row level security;
alter table public.academy_posts enable row level security;
alter table public.academy_comments enable row level security;
alter table public.academy_reports enable row level security;
-- Restrict default Supabase grants before selectively exposing columns.
revoke all on public.academy_profiles,public.academy_posts,public.academy_comments,public.academy_reports from public,anon,authenticated;
grant select(id,nickname,consent_version) on public.academy_profiles to authenticated;
grant insert(id,nickname,consent_version),update(nickname,consent_version) on public.academy_profiles to authenticated;
grant select(id,author_id,board,title,body,created_at,hidden),insert(author_id,board,title,body),update(title,body),delete on public.academy_posts to authenticated;
grant select(id,post_id,author_id,body,created_at,hidden),insert(post_id,author_id,body),update(body),delete on public.academy_comments to authenticated;
grant insert(reporter_id,post_id,reason) on public.academy_reports to authenticated;
-- Private helper avoids recursive profile policies, cannot be called through the public Data API.
create function academy_private.is_member() returns boolean
language sql stable security definer set search_path = ''
as $$
 select (select auth.uid()) is not null
  and coalesce((select auth.jwt())->>'is_anonymous','false') = 'false'
  and exists(select 1 from public.academy_profiles where id=(select auth.uid()) and consent_version='2026-12-29-v1')
$$;
revoke all on function academy_private.is_member() from public,anon;
grant execute on function academy_private.is_member() to authenticated;
create policy academy_profile_read on public.academy_profiles for select to authenticated
 using ((select auth.uid()) = id or (select academy_private.is_member()));
create policy academy_profile_insert on public.academy_profiles for insert to authenticated
 with check ((select auth.uid())=id and coalesce((select auth.jwt())->>'is_anonymous','false')='false');
create policy academy_profile_update on public.academy_profiles for update to authenticated
 using ((select auth.uid())=id) with check ((select auth.uid())=id and coalesce((select auth.jwt())->>'is_anonymous','false')='false');
create policy academy_post_read on public.academy_posts for select to authenticated
 using ((select academy_private.is_member()) and not hidden);
create policy academy_post_insert on public.academy_posts for insert to authenticated
 with check ((select academy_private.is_member()) and author_id=(select auth.uid()) and not hidden);
create policy academy_post_update on public.academy_posts for update to authenticated
 using ((select academy_private.is_member()) and author_id=(select auth.uid()) and not hidden)
 with check ((select academy_private.is_member()) and author_id=(select auth.uid()) and not hidden);
create policy academy_post_delete on public.academy_posts for delete to authenticated
 using ((select academy_private.is_member()) and author_id=(select auth.uid()) and not hidden);
create policy academy_comment_read on public.academy_comments for select to authenticated
 using ((select academy_private.is_member()) and not hidden and exists(select 1 from public.academy_posts p where p.id=post_id and not p.hidden));
create policy academy_comment_insert on public.academy_comments for insert to authenticated
 with check ((select academy_private.is_member()) and author_id=(select auth.uid()) and not hidden and exists(select 1 from public.academy_posts p where p.id=post_id and not p.hidden));
create policy academy_comment_update on public.academy_comments for update to authenticated
 using ((select academy_private.is_member()) and author_id=(select auth.uid()) and not hidden and exists(select 1 from public.academy_posts p where p.id=post_id and not p.hidden))
 with check ((select academy_private.is_member()) and author_id=(select auth.uid()) and not hidden and exists(select 1 from public.academy_posts p where p.id=post_id and not p.hidden));
create policy academy_comment_delete on public.academy_comments for delete to authenticated
 using ((select academy_private.is_member()) and author_id=(select auth.uid()) and not hidden and exists(select 1 from public.academy_posts p where p.id=post_id and not p.hidden));
create policy academy_report_insert on public.academy_reports for insert to authenticated
 with check ((select academy_private.is_member()) and reporter_id=(select auth.uid()) and exists(select 1 from public.academy_posts p where p.id=post_id and not p.hidden));
commit;
