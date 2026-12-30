import { NextResponse } from "next/server";
import { listAuditLeads } from "@/lib/leads";
import { hasLeadsSession, LEADS_SESSION_COOKIE, readCookie } from "@/lib/leads-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const token = readCookie(request, LEADS_SESSION_COOKIE);
  if (!(await hasLeadsSession(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const leads = await listAuditLeads();
  return NextResponse.json({
    leads: leads.map((lead) => ({
      id: lead.id,
      name: lead.name,
      company: lead.company,
      trade: lead.trade,
      contact: lead.contact,
      monthlyMissedCalls: lead.monthly_missed_calls,
      services: lead.services,
      businessType: lead.business_type,
      message: lead.message,
      createdAt: lead.created_at,
    })),
  });
}
