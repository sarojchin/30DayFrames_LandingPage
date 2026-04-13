import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Single DB swap point for the landing page.
 * If you want to move off Supabase (Neon, Vercel Postgres, Turso, etc.),
 * replace `insertWaitlistEntry` with your driver of choice. Nothing else in
 * the app imports Supabase directly.
 */

let cached: SupabaseClient | null = null;

function getClient(): SupabaseClient | null {
  if (cached) return cached;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  cached = createClient(url, key, {
    auth: { persistSession: false },
  });
  return cached;
}

export type InsertResult =
  | { ok: true }
  | { ok: false; error: string; status?: number };

export async function insertWaitlistEntry(params: {
  email: string;
  source: "hero" | "final";
  ipHash?: string | null;
}): Promise<InsertResult> {
  const client = getClient();

  // Dev-friendly fallback: if env isn't configured, don't crash the API.
  // Log so the developer sees it, return ok so the UI flow can be tested.
  if (!client) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.warn(
        "[waitlist] SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set — skipping DB write.",
        params,
      );
      return { ok: true };
    }
    return {
      ok: false,
      error: "Waitlist storage not configured.",
      status: 500,
    };
  }

  const { error } = await client
    .from("waitlist")
    .upsert(
      {
        email: params.email,
        source: params.source,
        ip_hash: params.ipHash ?? null,
      },
      { onConflict: "email", ignoreDuplicates: false },
    );

  if (error) {
    // Unique-violation style errors → still treat as success for idempotency.
    if (error.code === "23505") return { ok: true };
    return { ok: false, error: error.message, status: 500 };
  }

  return { ok: true };
}
