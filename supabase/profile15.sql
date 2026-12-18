begin;
create table if not exists public.hb_profiles15(
 owner uuid primary key references auth.users(id) on delete cascade,
 nick text not null check(length(trim(nick)) between 1 and 40),
 bio text not null check(length(bio)<=220),
 avatar text not null check(length(avatar)<=120000),
 banner text not null check(length(banner)<=450000)
);
alter table public.hb_profiles15 enable row level security;
revoke all on public.hb_profiles15 from public,anon,authenticated;
grant select on public.hb_profiles15 to anon,authenticated;
grant insert,update on public.hb_profiles15 to authenticated;
drop policy if exists profile_read15 on public.hb_profiles15;
create policy profile_read15 on public.hb_profiles15 for select using(true);
drop policy if exists profile_owner15 on public.hb_profiles15;
create policy profile_owner15 on public.hb_profiles15 for all to authenticated using(owner=auth.uid()) with check(owner=auth.uid());
create or replace function public.hb_save_profile15(nickname text,about text,face text,cover text) returns void language sql security invoker set search_path='' as $$
 insert into public.hb_profiles15(owner,nick,bio,avatar,banner) values(auth.uid(),nickname,about,face,cover)
 on conflict(owner) do update set nick=excluded.nick,bio=excluded.bio,avatar=excluded.avatar,banner=excluded.banner;
$$;
revoke all on function public.hb_save_profile15(text,text,text,text) from public,anon;
grant execute on function public.hb_save_profile15(text,text,text,text) to authenticated;
create or replace view public.hb_stats15 with (security_barrier=true) as
 select owner,count(*) posts,sum(likes) likes from public.hb_gallery group by owner;
grant select on public.hb_stats15 to anon,authenticated;
commit;
