import { NextResponse } from "next/server";
import {
  SESSION_MAX_AGE_SECONDS,
  allowLoginAttempt,
  clientKey,
  createSessionToken,
  inboxPassword,
  isSameOriginWrite,
  LEADS_SESSION_COOKIE,
  passwordsMatch,
  sessionCookieOptions,
} from "@/lib/leads-auth";

export const runtime = "nodejs";

function redirectToLeads(error?: string) {
  const location = error ? `/leads?error=${encodeURIComponent(error)}` : "/leads";
  return new NextResponse(null, {
    status: 303,
    headers: { Location: location },
  });
}

async function readPassword(request: Request): Promise<string> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const body = (await request.json().catch(() => null)) as { password?: unknown } | null;
    return typeof body?.password === "string" ? body.password : "";
  }
  const form = await request.formData().catch(() => null);
  const value = form?.get("password");
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  if (!isSameOriginWrite(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }

  if (!allowLoginAttempt(clientKey(request))) {
    return redirectToLeads("rate");
  }

  const expected = inboxPassword();
  const provided = await readPassword(request);
  const dummy = "unavailable-inbox-password";
  const matches = passwordsMatch(provided, expected ?? dummy);

  if (!expected || !matches) {
    return redirectToLeads("invalid");
  }

  const response = redirectToLeads();
  response.cookies.set(LEADS_SESSION_COOKIE, await createSessionToken(), sessionCookieOptions(SESSION_MAX_AGE_SECONDS));
  return response;
}
