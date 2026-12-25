create table if not exists public.surprises (
 id text primary key,
 template text not null,
 data jsonb not null,
 owner_token text not null,
 paid boolean not null default false,
 paid_at timestamptz,
 razorpay_order_id text unique,
 razorpay_payment_id text unique,
 created_at timestamptz not null default now(),
 uploads text[] not null default '{}' check (cardinality(uploads)<=5),
 revision integer not null default 0
);
alter table public.surprises enable row level security;
revoke all on public.surprises from anon, authenticated;
grant select,insert,update,delete on public.surprises to service_role;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('photos','photos',false,2097152,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=false,file_size_limit=excluded.file_size_limit,
allowed_mime_types=excluded.allowed_mime_types;

create table if not exists public.request_windows (
 key_hash text not null,
 route text not null,
 window_start bigint not null,
 hits integer not null,
 primary key (key_hash,route,window_start)
);
alter table public.request_windows enable row level security;
revoke all on public.request_windows from anon,authenticated;
grant select,insert,update,delete on public.request_windows to service_role;
create index if not exists request_window_expiry on public.request_windows(window_start);

create or replace function public.take_request(p_hash text,p_route text,p_seconds integer,p_max integer)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare
 t bigint := floor(extract(epoch from now()))::bigint;
 n integer;
begin
 delete from public.request_windows where window_start < t-86400;
 insert into public.request_windows as w (key_hash,route,window_start,hits)
 values (p_hash,p_route,t-(t%p_seconds),1)
 on conflict (key_hash,route,window_start)
 do update set hits=w.hits+1 where w.hits<p_max
 returning hits into n;
 return n is not null;
end;
$$;
revoke all on function public.take_request(text,text,integer,integer) from public,anon,authenticated;
grant execute on function public.take_request(text,text,integer,integer) to service_role;
