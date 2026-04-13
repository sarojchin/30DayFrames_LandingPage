# 30DayFrames — Landing Page

A marketing + waitlist landing page for **30DayFrames**, a mobile-only
photography habit app that teaches phone photography through 30 daily,
practical lessons.

Built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.
Waitlist submissions POST to `/api/waitlist` and are stored in **Supabase
Postgres**.

---

## Quick start

```bash
# 1. Install deps
npm install

# 2. Set up env vars
cp .env.local.example .env.local
# then fill in SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY

# 3. Create the waitlist table in Supabase (see SQL below)

# 4. Run locally
npm run dev
# → http://localhost:3000
```

> Note: if you don't set the Supabase env vars, the API route logs the
> submission to the server console and returns `ok: true` so you can test the
> UI flow without a DB. In production, the route returns 500.

---

## Supabase setup

Create a Supabase project (free tier works). In the SQL editor, run:

```sql
create table if not exists waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  source text not null default 'hero',
  ip_hash text,
  created_at timestamptz not null default now()
);

-- Helpful index for "how many signups today?" queries
create index if not exists waitlist_created_at_idx on waitlist (created_at desc);
```

Grab these from **Project settings → API** and put them in `.env.local`:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` — server-only. Never expose to the client.

**Why the service role key?** It bypasses Row-Level Security for the MVP, so
inserts just work. If you'd rather lock it down, switch to the anon key and
add an RLS policy like:

```sql
alter table waitlist enable row level security;
create policy "public can insert" on waitlist for insert with check (true);
```

Then update `lib/db.ts` to use `SUPABASE_ANON_KEY` instead.

---

## Project structure

```
app/
  layout.tsx             Root layout, fonts, metadata, OG
  page.tsx               Landing page — composes all sections
  globals.css            Tailwind + small custom styles
  not-found.tsx          404
  api/waitlist/route.ts  POST — validates, rate-limits, inserts
components/
  Header.tsx             Sticky nav
  Hero.tsx               Headline + waitlist + phone mockup
  SocialProof.tsx        Strip under hero
  HowItWorks.tsx         3-step + 30-day grid
  Categories.tsx         8 category tiles
  WhyItWorks.tsx         3 principle cards
  FAQ.tsx                Accordion
  FinalCTA.tsx           Repeat waitlist on dark panel
  Footer.tsx             Minimal footer
  WaitlistForm.tsx       Reusable client form (light + dark variants)
  ui/                    Section, Badge, PhoneMockup
lib/
  validation.ts          Zod schema for waitlist payload
  db.ts                  Supabase client + insertWaitlistEntry (single DB swap point)
  rateLimit.ts           In-memory IP throttle (dev-grade)
```

---

## Swapping the DB

All DB access goes through `lib/db.ts`. To move off Supabase, replace the body
of `insertWaitlistEntry` — nothing else in the app imports Supabase directly.

Drop-in alternatives:
- **Neon / Vercel Postgres** with `pg` or `@neondatabase/serverless`
- **Turso / libSQL** with `@libsql/client`
- **Upstash Redis** (use a list / sorted set keyed by email)

---

## Rate limiting

`lib/rateLimit.ts` is in-memory (5 requests / 10 min per IP). That's fine for
local + single-instance deployments, but on Vercel serverless each instance
has its own memory, so enforcement is best-effort.

For production, swap in Upstash Ratelimit:

```ts
// lib/rateLimit.ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const rl = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "10 m"),
});

export async function limit(key: string) {
  const r = await rl.limit(key);
  return { ok: r.success, remaining: r.remaining, resetAt: r.reset };
}
```

Then make the `limit()` call `await`-ed in `app/api/waitlist/route.ts`.

---

## Deploy

The easiest path is **Vercel**:

1. Push this repo to GitHub.
2. Import it in Vercel → it auto-detects Next.js.
3. Add env vars (`NEXT_PUBLIC_SITE_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`).
4. Deploy.

Point your domain at the Vercel project. Done.

---

## Manual QA checklist

- [ ] Loads clean at 375px / 768px / 1440px.
- [ ] Hero form submits → success state.
- [ ] Invalid email → inline error, no network request.
- [ ] Duplicate email → still shows success (idempotent upsert).
- [ ] Final CTA form submits and marks `source='final'` in DB.
- [ ] FAQ accordion opens/closes on click.
- [ ] Share preview (OG tags) renders in link previewers.
- [ ] `npm run build` passes without TS or lint errors.

---

## Copy + imagery

- Copy lives **inline** inside each component so it can be edited without a
  CMS. Grep for it and tweak freely.
- The hero phone mockup uses one free **Unsplash** photo as a placeholder.
  Swap `components/Hero.tsx` (`LessonScreen`) with real app screenshots once
  the app exists.
- Add a real OG image at `public/og-image.png` (1200×630).
