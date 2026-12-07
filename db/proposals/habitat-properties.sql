-- Proposal only. Apply to an isolated staging database following review.
begin;
create table public.habitat_properties (
 id uuid primary key default gen_random_uuid(),
 shopify_customer_id text not null check(shopify_customer_id ~ '^[1-9][0-9]{0,19}$'),
 version integer not null default 1 check(version>0),
 document jsonb not null check(jsonb_typeof(document)='object'),
 updated_at timestamptz not null default now()
);
create index habitat_properties_owner_updated_idx on public.habitat_properties(shopify_customer_id,updated_at desc);
alter table public.habitat_properties enable row level security;
revoke all on public.habitat_properties from public,anon,authenticated;
grant select,insert,update on public.habitat_properties to service_role;
commit;
