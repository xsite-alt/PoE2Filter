-- HELLBOUND v32. Run after setup.sql in the Supabase SQL editor.
begin;
alter table public.hb_builds drop constraint if exists hb_builds_kind_check;
alter table public.hb_builds add constraint hb_builds_kind_check check (kind in ('filter','sounds','style'));
create table if not exists public.hb_downloads32 (
 build uuid not null references public.hb_builds(id) on delete cascade,
 reader uuid not null default auth.uid() references auth.users(id) on delete cascade,
 primary key(build,reader)
);
alter table public.hb_downloads32 enable row level security;
revoke all on public.hb_downloads32 from public,anon,authenticated;
grant insert(build) on public.hb_downloads32 to authenticated;
drop policy if exists hb_log32 on public.hb_downloads32;
create policy hb_log32 on public.hb_downloads32 for insert to authenticated with check (
 reader=(select auth.uid()) and exists(select 1 from public.hb_builds b where b.id=build and b.listed and b.owner<>(select auth.uid()))
);
create or replace view public.hb_gallery32 with(security_barrier=true) as
 select g.*,
 (select count(*) from public.hb_downloads32 d where d.build=b.id) as downloads,
 left(b.data->>'p',30) as profile,
 left(b.data->'loot'->(b.data->>'p')->>'strict',18) as strictness,
 case when b.kind='style' then b.data->'style'
 when b.kind='filter' and coalesce(b.data->'nine'->>'base','')='' then coalesce(b.data->'loot'->(b.data->>'p')->'drop22','{}'::jsonb)
 end as palette,
 case when b.kind='sounds' and jsonb_typeof(b.data->'clips')='array' then jsonb_array_length(b.data->'clips') end as tracks
 from public.hb_gallery g join public.hb_builds b on b.id=g.id where b.listed;
revoke all on public.hb_gallery32 from public,anon,authenticated;
grant select on public.hb_gallery32 to anon,authenticated;
notify pgrst,'reload schema';
commit;
