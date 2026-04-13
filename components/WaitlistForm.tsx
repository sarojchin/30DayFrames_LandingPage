"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  source: "hero" | "final";
  /** Light variant for use on dark backgrounds. */
  variant?: "light" | "dark";
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistForm({ source, variant = "light" }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const isDark = variant === "dark";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setError("That doesn't look like a valid email.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setError(data.error || "Something went wrong. Try again in a moment.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Network issue. Try again?");
    }
  }

  if (status === "success") {
    return (
      <div
        className={`flex items-center gap-3 rounded-2xl px-5 py-4 ${
          isDark
            ? "bg-white/10 text-white"
            : "bg-ink text-white"
        }`}
        role="status"
        aria-live="polite"
      >
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-white">
          <Check className="h-4 w-4" />
        </span>
        <div className="text-sm">
          <div className="font-medium">You're on the list.</div>
          <div className="opacity-80">
            We'll send you your first photo challenge soon.
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <div
        className={`flex flex-col gap-2 rounded-2xl p-2 sm:flex-row sm:items-center ${
          isDark
            ? "bg-white/10 ring-1 ring-white/15"
            : "bg-white shadow-[0_1px_0_0_rgba(0,0,0,0.04)] ring-1 ring-ink/10"
        }`}
      >
        <label htmlFor={`email-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${source}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "submitting"}
          required
          className={`min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 text-base outline-none ${
            isDark
              ? "text-white placeholder:text-white/50"
              : "text-ink placeholder:text-ink/40"
          }`}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Joining…
            </>
          ) : (
            <>
              Join the waitlist
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
      {error && (
        <p
          className={`mt-2 text-sm ${isDark ? "text-white/80" : "text-red-600"}`}
          role="alert"
        >
          {error}
        </p>
      )}
    </form>
  );
}
