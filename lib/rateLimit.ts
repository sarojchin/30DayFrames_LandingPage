/**
 * Dev-grade in-memory IP rate limiter.
 *
 * WARNING: This only works within a single server process. On serverless
 * platforms like Vercel, each instance has its own memory, so enforcement is
 * best-effort. For production, swap in Upstash Ratelimit or similar — call
 * sites only use `limit()` so the swap is a one-file change.
 */

type Bucket = { count: number; resetAt: number };

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const buckets = new Map<string, Bucket>();

export type RateLimitResult = {
  ok: boolean;
  remaining: number;
  resetAt: number;
};

export function limit(key: string): RateLimitResult {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt < now) {
    const fresh: Bucket = { count: 1, resetAt: now + WINDOW_MS };
    buckets.set(key, fresh);
    return { ok: true, remaining: MAX_REQUESTS - 1, resetAt: fresh.resetAt };
  }

  if (existing.count >= MAX_REQUESTS) {
    return { ok: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    ok: true,
    remaining: MAX_REQUESTS - existing.count,
    resetAt: existing.resetAt,
  };
}
