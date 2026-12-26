import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "@/lib/db";

export const LEADS_SESSION_COOKIE = "ashtoninc_leads_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const SESSION_SECRET_NAME = "leads_session_hmac";
const LOCAL_FALLBACK_PASSWORD = "ashtoninc-local-leads";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const loginHits = new Map<string, number[]>();

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

export function inboxPasswordConfigured(): boolean {
  return inboxPassword() !== null;
}

export function inboxPassword(): string | null {
  const configured = process.env.LEADS_INBOX_PASSWORD?.trim() ?? "";
  if (configured !== "") return configured;
  // Published hosts receive the generated secret. This VM never does, so local
  // preview uses a fallback that is not the production password.
  if (!published()) return LOCAL_FALLBACK_PASSWORD;
  return null;
}

export function passwordsMatch(provided: string, expected: string): boolean {
  const left = createHmac("sha256", "ashtoninc-leads-inbox").update(provided).digest();
  const right = createHmac("sha256", "ashtoninc-leads-inbox").update(expected).digest();
  return timingSafeEqual(left, right);
}

export function allowLoginAttempt(key: string): boolean {
  const now = Date.now();
  const recent = (loginHits.get(key) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    loginHits.set(key, recent);
    return false;
  }
  recent.push(now);
  loginHits.set(key, recent);
  return true;
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function isSameOriginWrite(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin" || site === "none";
  const origin = request.headers.get("origin");
  return Boolean(origin && origin !== "null");
}

export function cookieSecure(): boolean {
  return published();
}

async function getSessionSecret(): Promise<Buffer> {
  const existing = await sql<{ value: string }>(
    "select value from app_secrets where name = $1",
    [SESSION_SECRET_NAME],
  );
  if (existing[0]?.value) return Buffer.from(existing[0].value, "hex");

  const value = randomBytes(32).toString("hex");
  await sql(
    `insert into app_secrets (name, value) values ($1, $2)
     on conflict (name) do nothing`,
    [SESSION_SECRET_NAME, value],
  );
  const stored = await sql<{ value: string }>(
    "select value from app_secrets where name = $1",
    [SESSION_SECRET_NAME],
  );
  if (!stored[0]?.value) {
    throw new Error("Could not persist the leads session secret");
  }
  return Buffer.from(stored[0].value, "hex");
}

function signPayload(secret: Buffer, payload: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export async function createSessionToken(): Promise<string> {
  const secret = await getSessionSecret();
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + SESSION_TTL_MS }), "utf8").toString(
    "base64url",
  );
  return `${payload}.${signPayload(secret, payload)}`;
}

export async function sessionTokenValid(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  const secret = await getSessionSecret();
  const expected = signPayload(secret, payload);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp?: unknown };
    return typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export async function hasLeadsSession(token?: string): Promise<boolean> {
  if (!inboxPasswordConfigured()) return false;
  if (token !== undefined) return sessionTokenValid(token);
  const cookieStore = await cookies();
  return sessionTokenValid(cookieStore.get(LEADS_SESSION_COOKIE)?.value);
}

export function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [rawName, ...rest] = part.trim().split("=");
    if (rawName === name) return rest.join("=");
  }
  return undefined;
}

export function sessionCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    secure: cookieSecure(),
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export const SESSION_MAX_AGE_SECONDS = Math.floor(SESSION_TTL_MS / 1000);
