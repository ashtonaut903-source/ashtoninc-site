import { parseStoredServices } from "@/lib/audit";
import { sql } from "@/lib/db";

export type LeadRow = {
  id: string;
  name: string;
  company: string;
  trade: string;
  contact: string;
  monthly_missed_calls: number | null;
  services: string | null;
  business_type: string | null;
  message: string | null;
  created_at: string | Date;
};

export async function listAuditLeads(): Promise<LeadRow[]> {
  return sql<LeadRow>(
    `select id, name, company, trade, contact, monthly_missed_calls, services, business_type, message, created_at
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

export function leadBusinessType(lead: LeadRow): string {
  return lead.business_type?.trim() || lead.trade?.trim() || "—";
}

export function leadServices(lead: LeadRow): string {
  const services = parseStoredServices(lead.services);
  return services.length > 0 ? services.join(", ") : "—";
}

export function leadMessage(lead: LeadRow): string {
  return lead.message?.trim() || "—";
}

export function leadMissedCalls(lead: LeadRow): string {
  return lead.monthly_missed_calls == null ? "—" : String(lead.monthly_missed_calls);
}
