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
