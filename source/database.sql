-- Supabase database for the live dashboard, as it runs now.
-- The access codes are not in this file. Set them privately with:
--   insert into private.codes values ('till', encode(sha256('CODE'::bytea),'hex')), ('dash', encode(sha256('CODE'::bytea),'hex'));
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table private.codes (kind text primary key, hash text not null);
create table private.sales (
  id text primary key check (length(id) between 8 and 40),
  till text not null check (till in ('food1','food2','food3','food4','wear','wear2')),
  sold_at timestamptz not null,
  items jsonb not null,
  total int not null check (total between 0 and 1000000),
  pay text not null check (pay in ('cash','card')),
  voided_at timestamptz,
  received_at timestamptz not null default now()
);
create index on private.sales (sold_at);
create table private.tills (till text primary key, seen_at timestamptz not null);
alter table private.codes enable row level security;
alter table private.sales enable row level security;
alter table private.tills enable row level security;

create function private.code_ok(k text, code text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from private.codes c where c.kind = k
    and c.hash = encode(sha256(convert_to(coalesce(code,''),'UTF8')),'hex'))
$$;

-- A tablet sends its unsent sales; sending the same sale twice is harmless.
create function public.till_sync(code text, till_name text, rows jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if not private.code_ok('till', code) then
    raise exception 'wrong code' using errcode = '28000';
  end if;
  if jsonb_typeof(rows) <> 'array' or jsonb_array_length(rows) > 200 then
    raise exception 'bad batch' using errcode = '22023';
  end if;
  insert into private.sales (id, till, sold_at, items, total, pay, voided_at)
  select r->>'id', till_name, to_timestamp((r->>'t')::float8/1000), r->'items',
         (r->>'total')::int, r->>'pay', to_timestamp(nullif(r->>'void','')::float8/1000)
  from jsonb_array_elements(rows) r
  on conflict (id) do update set voided_at = coalesce(private.sales.voided_at, excluded.voided_at);
  insert into private.tills values (till_name, now())
  on conflict (till) do update set seen_at = now();
  return jsonb_build_object('ok', true);
end $$;

create function public.till_overview(code text, since timestamptz) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.code_ok('dash', code) then
    raise exception 'wrong code' using errcode = '28000';
  end if;
  return jsonb_build_object(
    'now', now(),
    'tills', (select coalesce(jsonb_object_agg(x.till, to_jsonb(x) - 'till'), '{}') from (
       select t.k as till,
         coalesce(sum(s.total) filter (where s.pay='cash' and s.voided_at is null),0) as cash,
         coalesce(sum(s.total) filter (where s.pay='card' and s.voided_at is null),0) as card,
         count(s.id) filter (where s.voided_at is null) as customers,
         count(s.id) filter (where s.voided_at is not null) as voids,
         max(s.sold_at) filter (where s.voided_at is null) as last_sale,
         (select seen_at from private.tills p where p.till = t.k) as seen
       from unnest(array['food1','food2','food3','food4','wear','wear2']) t(k)
       left join private.sales s on s.till = t.k and s.sold_at >= since
       group by t.k) x),
    'items', (select coalesce(jsonb_object_agg(i.key, i.q), '{}') from (
       select e.key, sum(e.value::int) as q
       from private.sales s, jsonb_each_text(s.items) e
       where s.voided_at is null and s.sold_at >= since group by e.key) i));
end $$;

revoke all on function private.code_ok(text,text) from public, anon, authenticated;
revoke all on function public.till_sync(text,text,jsonb) from public;
revoke all on function public.till_overview(text,timestamptz) from public;
grant execute on function public.till_sync(text,text,jsonb) to anon;
grant execute on function public.till_overview(text,timestamptz) to anon;
