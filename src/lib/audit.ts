export const TRADES = ["HVAC", "Plumbing", "Roofing", "Other"] as const;
export type Trade = (typeof TRADES)[number];

export const SERVICES = [
  "Website",
  "Google Business Profile Cleanup",
  "Missed-Call Text Back",
  "Contractor Automation Package",
  "Not sure yet",
] as const;
export type Service = (typeof SERVICES)[number];

export type AuditLeadInput = {
  name: string;
  company: string;
  trade: string;
  contact: string;
  monthlyMissedCalls: number | null;
  services: Service[];
  businessType: string;
  message: string;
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

export function isService(value: string): value is Service {
  return (SERVICES as readonly string[]).includes(value);
}

export function isContact(value: string): boolean {
  const trimmed = value.trim();
  return EMAIL_RE.test(trimmed) || PHONE_RE.test(trimmed);
}

export function needsMissedCalls(services: readonly string[]): boolean {
  return services.includes("Missed-Call Text Back") || services.includes("Contractor Automation Package");
}

function parseServices(raw: unknown): Service[] | null {
  if (raw == null) return [];
  if (!Array.isArray(raw)) return null;
  const services: Service[] = [];
  for (const item of raw) {
    if (typeof item !== "string" || !isService(item.trim())) return null;
    const service = item.trim() as Service;
    if (!services.includes(service)) services.push(service);
  }
  return services;
}

function parseMissedCalls(raw: unknown): number | null | undefined {
  if (raw == null || raw === "") return null;
  const value = typeof raw === "number" ? raw : typeof raw === "string" ? Number(raw) : NaN;
  if (!Number.isInteger(value) || value < 0 || value > 1000) return undefined;
  return value;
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
  const businessType = typeof raw.businessType === "string" ? raw.businessType.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  const services = parseServices(raw.services);
  const monthlyMissedCalls = parseMissedCalls(raw.monthlyMissedCalls);
  const legacySubmission = services !== null && services.length === 0 && isTrade(trade);

  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: "Enter your name." };
  }
  if (company.length < 2 || company.length > 120) {
    return { ok: false, error: "Enter your business name." };
  }
  if (!isContact(contact) || contact.length > 120) {
    return { ok: false, error: "Enter a phone number or email we can reach you at." };
  }
  if (services === null) {
    return { ok: false, error: "Choose what you need." };
  }
  if (!legacySubmission && services.length === 0) {
    return { ok: false, error: "Choose what you need." };
  }
  if (businessType.length > 80) {
    return { ok: false, error: "Keep the business type under 80 characters." };
  }
  if (message.length > 1000) {
    return { ok: false, error: "Keep the message under 1,000 characters." };
  }
  if (monthlyMissedCalls === undefined) {
    return { ok: false, error: "Enter a monthly missed-call estimate between 0 and 1,000." };
  }
  if (legacySubmission && monthlyMissedCalls === null) {
    return { ok: false, error: "Enter a monthly missed-call estimate between 0 and 1,000." };
  }

  const storedTrade = isTrade(trade) ? trade : businessType || "Not specified";

  return {
    ok: true,
    data: {
      name,
      company,
      trade: storedTrade,
      contact,
      monthlyMissedCalls,
      services,
      businessType,
      message,
    },
  };
}

export function parseStoredServices(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
}
