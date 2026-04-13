import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { waitlistPayloadSchema } from "@/lib/validation";
import { insertWaitlistEntry } from "@/lib/db";
import { limit } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

export async function POST(req: NextRequest) {
  const ip = getIp(req);

  // Rate limit per IP
  const gate = limit(`waitlist:${ip}`);
  if (!gate.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Try again in a bit." },
      {
        status: 429,
        headers: {
          "Retry-After": Math.max(
            1,
            Math.ceil((gate.resetAt - Date.now()) / 1000),
          ).toString(),
        },
      },
    );
  }

  // Parse + validate
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const parsed = waitlistPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a valid email.",
      },
      { status: 400 },
    );
  }

  // Insert
  const result = await insertWaitlistEntry({
    email: parsed.data.email,
    source: parsed.data.source,
    ipHash: ip === "unknown" ? null : hashIp(ip),
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status ?? 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
