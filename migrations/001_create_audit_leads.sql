create table if not exists audit_leads (
  id text primary key,
  name text not null,
  company text not null,
  trade text not null,
  contact text not null,
  monthly_missed_calls integer not null,
  created_at timestamptz not null default now()
);

create index if not exists audit_leads_created_at_idx
  on audit_leads (created_at desc);
