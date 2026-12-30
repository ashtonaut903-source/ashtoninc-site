import { randomUUID } from "node:crypto";
import { parseAuditLead } from "@/lib/audit";
import { sql } from "@/lib/db";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function allowRequest(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json({ error: "Send the form as JSON." }, { status: 415 });
  }

  if (!allowRequest(clientKey(request))) {
    return Response.json(
      { error: "Too many requests. Wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please complete the form and try again." }, { status: 400 });
  }

  const parsed = parseAuditLead(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const id = randomUUID();
  await sql(
    `insert into audit_leads (
       id, name, company, trade, contact, monthly_missed_calls, services, business_type, message
     )
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      id,
      parsed.data.name,
      parsed.data.company,
      parsed.data.trade,
      parsed.data.contact,
      parsed.data.monthlyMissedCalls,
      parsed.data.services.length > 0 ? JSON.stringify(parsed.data.services) : null,
      parsed.data.businessType || null,
      parsed.data.message || null,
    ],
  );

  return Response.json({ ok: true });
}
