import { sql } from "@/lib/db";

export type LeadRow = {
  id: string;
  name: string;
  company: string;
  trade: string;
  contact: string;
  monthly_missed_calls: number;
  created_at: string | Date;
};

export async function listAuditLeads(): Promise<LeadRow[]> {
  return sql<LeadRow>(
    `select id, name, company, trade, contact, monthly_missed_calls, created_at
     from audit_leads
     order by created_at desc
     limit 200`,
  );
}

export function formatLeadWhen(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
