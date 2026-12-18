-- Dedicated HELLBOUND tables. Safe to re-run on an existing HELLBOUND schema.
begin;
create table if not exists public.hb_builds (
 id uuid primary key default gen_random_uuid(),
 owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
 author text not null check (length(trim(author)) between 1 and 40),
 title text not null check (length(trim(title)) between 1 and 80),
 kind text not null check(kind in ('filter','sounds')),
 listed boolean not null default false,
 data jsonb not null check(jsonb_typeof(data)='object' and octet_length(data::text)<=8388608),
 created_at timestamptz not null default now()
);
create index if not exists hb_recent on public.hb_builds(listed,created_at desc);
create index if not exists hb_author on public.hb_builds(owner);
create table if not exists public.hb_likes(
 build uuid not null references public.hb_builds(id) on delete cascade,
 voter uuid not null default auth.uid() references auth.users(id) on delete cascade,
 primary key(build,voter)
);
alter table public.hb_builds enable row level security;
alter table public.hb_likes enable row level security;
revoke all on public.hb_builds,public.hb_likes from public,anon,authenticated;
grant select on public.hb_builds to anon,authenticated;
grant insert(author,title,kind,listed,data),delete on public.hb_builds to authenticated;
grant select,delete on public.hb_likes to authenticated;
grant insert(build) on public.hb_likes to authenticated;
drop policy if exists hb_read on public.hb_builds;
create policy hb_read on public.hb_builds for select using (listed or owner=(select auth.uid()));
drop policy if exists hb_add on public.hb_builds;
create policy hb_add on public.hb_builds for insert to authenticated with check (owner=(select auth.uid()));
drop policy if exists hb_remove on public.hb_builds;
create policy hb_remove on public.hb_builds for delete to authenticated using(owner=(select auth.uid()));
drop policy if exists hb_my_votes on public.hb_likes;
create policy hb_my_votes on public.hb_likes for select to authenticated using(voter=(select auth.uid()));
drop policy if exists hb_vote on public.hb_likes;
create policy hb_vote on public.hb_likes for insert to authenticated with check(voter=(select auth.uid()) and exists(select 1 from public.hb_builds where id=build and listed and owner<>(select auth.uid())));
drop policy if exists hb_unvote on public.hb_likes;
create policy hb_unvote on public.hb_likes for delete to authenticated using(voter=(select auth.uid()));
-- A restricted projection: never return private rows, emails, payloads or voters.
create or replace view public.hb_gallery with (security_barrier=true) as
select b.id,b.owner,b.author,b.title,b.kind,b.created_at,count(l.build)::integer as likes
from public.hb_builds b left join public.hb_likes l on l.build=b.id
where b.listed group by b.id;
revoke all on public.hb_gallery from public,anon,authenticated;
grant select on public.hb_gallery to anon,authenticated;
commit;
