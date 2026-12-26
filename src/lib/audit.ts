export const TRADES = ["HVAC", "Plumbing", "Roofing", "Other"] as const;
export type Trade = (typeof TRADES)[number];

export type AuditLeadInput = {
  name: string;
  company: string;
  trade: Trade;
  contact: string;
  monthlyMissedCalls: number;
};

export type AuditLead = AuditLeadInput & {
  id: string;
  createdAt: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s().-]{7,20}$/;

export function isTrade(value: string): value is Trade {
  return (TRADES as readonly string[]).includes(value);
}

export function isContact(value: string): boolean {
  const trimmed = value.trim();
  return EMAIL_RE.test(trimmed) || PHONE_RE.test(trimmed);
}

export function parseAuditLead(body: unknown): { ok: true; data: AuditLeadInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Please complete the form and try again." };
  }

  const raw = body as Record<string, unknown>;
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return { ok: false, error: "Please complete the form and try again." };
  }

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const company = typeof raw.company === "string" ? raw.company.trim() : "";
  const trade = typeof raw.trade === "string" ? raw.trade.trim() : "";
  const contact = typeof raw.contact === "string" ? raw.contact.trim() : "";
  const missedRaw = raw.monthlyMissedCalls;

  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: "Enter your name." };
  }
  if (company.length < 2 || company.length > 120) {
    return { ok: false, error: "Enter your company name." };
  }
  if (!isTrade(trade)) {
    return { ok: false, error: "Select your trade." };
  }
  if (!isContact(contact) || contact.length > 120) {
    return { ok: false, error: "Enter a phone number or email we can reach you at." };
  }

  const monthlyMissedCalls =
    typeof missedRaw === "number"
      ? missedRaw
      : typeof missedRaw === "string"
        ? Number(missedRaw)
        : NaN;

  if (!Number.isInteger(monthlyMissedCalls) || monthlyMissedCalls < 0 || monthlyMissedCalls > 1000) {
    return { ok: false, error: "Enter a monthly missed-call estimate between 0 and 1,000." };
  }

  return {
    ok: true,
    data: { name, company, trade, contact, monthlyMissedCalls },
  };
}
