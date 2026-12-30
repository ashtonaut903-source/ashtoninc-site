alter table audit_leads alter column monthly_missed_calls drop not null;

alter table audit_leads add column if not exists services text;
alter table audit_leads add column if not exists business_type text;
alter table audit_leads add column if not exists message text;
