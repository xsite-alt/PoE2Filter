-- HELLBOUND v2.0 / 60. Run once in Supabase SQL Editor after profile15.sql.
begin;
create table if not exists public.hb_clips60(
 id uuid primary key default gen_random_uuid(),
 owner uuid references auth.users(id) on delete cascade,
 title text not null check(length(btrim(title)) between 1 and 64),
 created_at timestamptz not null default now(),
 seconds numeric not null check(seconds>0 and seconds<=30),
 audio bytea not null check(octet_length(audio) between 128 and 1000000),
 fingerprint bytea not null unique,
 removal bytea not null
);
create index if not exists hb_clips60_time on public.hb_clips60(created_at desc);
alter table public.hb_clips60 enable row level security;
revoke all on public.hb_clips60 from public,anon,authenticated;
create or replace view public.hb_sounds60 with(security_barrier=true) as
 select c.id,c.title,c.created_at,c.seconds,c.owner,
 case when c.owner is null then 'Аноним' else coalesce(nullif(btrim(p.nick),''),'Игрок '||left(c.owner::text,8)) end as author
 from public.hb_clips60 c left join public.hb_profiles15 p on p.owner=c.owner;
revoke all on public.hb_sounds60 from public,anon,authenticated;
grant select on public.hb_sounds60 to anon,authenticated;
create or replace function public.hb_publish60(label text,mp3 text,duration numeric,secret text)
returns uuid language plpgsql security definer set search_path='' as $$
declare data bytea; u uuid:=auth.uid(); k uuid;
begin
 if length(mp3)>1333336 or secret is null or secret !~ '^[a-f0-9]{64}$' then raise exception 'Invalid clip'; end if;
 data:=decode(mp3,'base64');
 if not (substring(data from 1 for 3)=decode('494433','hex') or (get_byte(data,0)=255 and (get_byte(data,1)&224)=224)) then raise exception 'MP3 required'; end if;
 perform pg_advisory_xact_lock(608116055);
 if (select count(*) from public.hb_clips60 where created_at>now()-interval '1 hour' and owner is not distinct from u)>=(case when u is null then 30 else 12 end)
 or (select count(*) from public.hb_clips60)>=1500 then raise exception 'Upload limit'; end if;
 insert into public.hb_clips60(owner,title,audio,seconds,fingerprint,removal)
 values(u,btrim(label),data,duration,sha256(data),sha256(convert_to(secret,'UTF8'))) returning id into k;
 return k;
end $$;
create or replace function public.hb_audio60(clip uuid) returns text
 language sql stable security definer set search_path='' as $$
 select replace(encode(audio,'base64'),chr(10),'') from public.hb_clips60 where id=clip
$$;
create or replace function public.hb_remove60(clip uuid,secret text) returns boolean
 language plpgsql security definer set search_path='' as $$
begin
 delete from public.hb_clips60 where id=clip and (owner=auth.uid() or
 (owner is null and removal=sha256(convert_to(secret,'UTF8'))));
 return found;
end $$;
revoke all on function public.hb_publish60(text,text,numeric,text),public.hb_audio60(uuid),public.hb_remove60(uuid,text) from public;
grant execute on function public.hb_publish60(text,text,numeric,text),public.hb_audio60(uuid),public.hb_remove60(uuid,text) to anon,authenticated;
notify pgrst,'reload schema';
commit;
