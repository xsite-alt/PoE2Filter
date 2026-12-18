-- HELLBOUND 49. Apply once after HELLBOUND-Community-32.sql.
begin;
do $$ begin
 if to_regclass('public.hb_gallery32') is null then raise exception 'Run HELLBOUND-Community-32.sql first'; end if;
end $$;
alter table public.hb_builds drop constraint if exists hb_builds_kind_check;
alter table public.hb_builds add constraint hb_builds_kind_check check(kind in ('filter','sounds','style','plan','hideout','farm','route'));
create table if not exists public.hb_comments49(
 id uuid primary key default gen_random_uuid(),
 build uuid not null references public.hb_builds(id) on delete cascade,
 writer uuid not null default auth.uid() references auth.users(id) on delete cascade,
 author text not null check(char_length(btrim(author)) between 1 and 40),
 body text not null check(char_length(btrim(body)) between 1 and 700),
 created_at timestamptz not null default now()
);
create index if not exists hb_thread49 on public.hb_comments49(build,created_at desc,id);
alter table public.hb_comments49 enable row level security;
revoke all on public.hb_comments49 from public,anon,authenticated;
grant select on public.hb_comments49 to anon,authenticated;
grant delete,insert(build,author,body) on public.hb_comments49 to authenticated;
drop policy if exists read49 on public.hb_comments49;
create policy read49 on public.hb_comments49 for select using(exists(select 1 from public.hb_builds b where b.id=build and b.listed));
drop policy if exists add49 on public.hb_comments49;
create policy add49 on public.hb_comments49 for insert to authenticated with check(writer=(select auth.uid()) and exists(select 1 from public.hb_builds b where b.id=build and b.listed));
drop policy if exists remove49 on public.hb_comments49;
create policy remove49 on public.hb_comments49 for delete to authenticated using(writer=(select auth.uid()) or exists(select 1 from public.hb_builds b where b.id=build and b.owner=(select auth.uid())));
notify pgrst,'reload schema';
commit;
