import { NextResponse } from "next/server";
import {
  isSameOriginWrite,
  LEADS_SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/leads-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOriginWrite(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }

  const response = new NextResponse(null, {
    status: 303,
    headers: { Location: "/leads" },
  });
  response.cookies.set(LEADS_SESSION_COOKIE, "", sessionCookieOptions(0));
  return response;
}
