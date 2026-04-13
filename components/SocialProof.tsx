import { Users } from "lucide-react";

export function SocialProof() {
  return (
    <div className="border-y border-ink/10 bg-white/60">
      <div className="mx-auto flex w-full max-w-content flex-col items-center justify-between gap-3 px-6 py-5 text-sm text-ink/60 sm:flex-row">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-accent" />
          <span className="font-medium text-ink">
            Built for total beginners.
          </span>
          <span className="hidden sm:inline">
            If you can tap a screen, you can do this.
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs uppercase tracking-wider">
          <span>iPhone</span>
          <span className="h-1 w-1 rounded-full bg-ink/20" />
          <span>Android</span>
          <span className="h-1 w-1 rounded-full bg-ink/20" />
          <span>5 min a day</span>
        </div>
      </div>
    </div>
  );
}
