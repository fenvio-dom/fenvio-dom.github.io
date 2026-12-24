begin;
-- Only the administrator assigns the two seats. Accounts cannot enroll themselves.
create table public.household (
  seat smallint primary key check (seat in (1,2)),
  user_id uuid unique not null references auth.users(id) on delete cascade
);
alter table public.household enable row level security;
revoke all on public.household from public, anon, authenticated;
grant select on public.household to authenticated;
create policy own_seat on public.household for select to authenticated
  using (user_id = (select auth.uid()));

create table public.entries (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('photo','letter')),
  visibility text not null default 'members' check (visibility in ('public','members')),
  taken_on date not null default current_date,
  title text not null check(length(title) between 1 and 100),
  body text not null default '',
  object_path text unique,
  check ((kind='photo' and object_path is not null and length(object_path)>0)
      or (kind='letter' and object_path is null))
);
alter table public.entries enable row level security;
revoke all on public.entries from public, anon, authenticated;
grant select on public.entries to anon, authenticated;
grant update (visibility) on public.entries to authenticated;
create policy visitors_read on public.entries for select to anon, authenticated
  using (visibility='public');
create policy members_read on public.entries for select to authenticated
  using (exists(select 1 from public.household where user_id=(select auth.uid())));
create policy members_share on public.entries for update to authenticated
  using (exists(select 1 from public.household where user_id=(select auth.uid())))
  with check (exists(select 1 from public.household where user_id=(select auth.uid())));

-- Both public and members-only images use the private bucket. Visibility comes
-- from the matching entry, not a public bucket URL. Orphan files stay hidden.
insert into storage.buckets(id,name,public) values ('memories','memories',false);
create policy visible_memory on storage.objects for select to anon, authenticated
  using (bucket_id='memories' and exists (
    select 1 from public.entries e where e.kind='photo' and e.object_path=storage.objects.name
  ));

create table public.puppy (
  id int primary key check (id=1),
  food real not null default 78 check(food between 0 and 100),
  joy real not null default 90 check(joy between 0 and 100),
  energy real not null default 84 check(energy between 0 and 100),
  last_tick timestamptz not null default now(),
  revision bigint not null default 0
);
insert into public.puppy(id) values (1);
alter table public.puppy enable row level security;
revoke all on public.puppy from public, anon, authenticated;
grant select on public.puppy to authenticated;
create policy members_play on public.puppy for select to authenticated
  using (exists(select 1 from public.household where user_id=(select auth.uid())));

-- Serialize changes from both browsers. Never accept an absolute save or a user ID.
create function public.care(action text) returns public.puppy
language plpgsql security definer set search_path = '' as $$
declare updated public.puppy;
begin
  if not exists(select 1 from public.household where user_id=auth.uid()) then
    raise exception 'members only' using errcode='42501';
  end if;
  if action is null or action not in ('feed','play','pet','sleep','tick') then
    raise exception 'invalid action' using errcode='22023';
  end if;
  update public.puppy set
    food=least(100,greatest(0,food+case action when 'feed' then 32 when 'play' then -7 when 'tick' then -1.38 else 0 end)),
    joy=least(100,greatest(0,joy+case action when 'feed' then 4 when 'play' then 22 when 'pet' then 14 when 'tick' then -0.96 else 0 end)),
    energy=least(100,greatest(0,energy+case action when 'feed' then 3 when 'play' then -12 when 'sleep' then 100 when 'tick' then -0.66 else 0 end)),
    last_tick=case when action='tick' then now() else last_tick end,
    revision=revision+1
  where id=1 and (action<>'tick' or last_tick<=now()-interval '14 seconds') and (action<>'play' or (energy>=8 and food>=8))
  returning * into updated;
  if not found then select * into updated from public.puppy where id=1; end if;
  return updated;
end $$;
revoke all on function public.care(text) from public,anon,authenticated;
grant execute on function public.care(text) to authenticated;
-- Publish only the game state. Album and letter rows are fetched under RLS.
do $$
begin
  if exists(select from pg_publication where pubname='supabase_realtime' and not puballtables) then
    alter publication supabase_realtime add table public.puppy;
  end if;
end $$;
commit;
