import { Camera } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex w-full max-w-content flex-col items-start justify-between gap-6 px-6 py-10 text-sm text-ink/60 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink text-accent">
            <Camera className="h-4 w-4" />
          </span>
          <span className="font-display text-base text-ink">30DayFrames</span>
          <span className="hidden sm:inline">
            · Everyday photography, one day at a time.
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a href="mailto:hello@30dayframes.com" className="hover:text-ink">
            Contact
          </a>
          <a href="#faq" className="hover:text-ink">
            FAQ
          </a>
          <span>© {new Date().getFullYear()} 30DayFrames</span>
        </div>
      </div>
    </footer>
  );
}
