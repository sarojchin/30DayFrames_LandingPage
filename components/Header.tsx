import Link from "next/link";
import { Camera } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-bg/80 backdrop-blur supports-[backdrop-filter]:bg-bg/60">
      <div className="mx-auto flex w-full max-w-content items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-accent">
            <Camera className="h-4 w-4" />
          </span>
          <span className="font-display text-lg text-ink">30DayFrames</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-ink/70 md:flex">
          <a href="#how-it-works" className="hover:text-ink">
            How it works
          </a>
          <a href="#categories" className="hover:text-ink">
            Categories
          </a>
          <a href="#faq" className="hover:text-ink">
            FAQ
          </a>
        </nav>
        <a
          href="#join"
          className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/90"
        >
          Join waitlist
        </a>
      </div>
    </header>
  );
}
