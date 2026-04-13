import { ReactNode } from "react";

/**
 * A pure-Tailwind phone frame. Renders children into a 9:19.5-ish screen.
 * No images / no external deps.
 */
export function PhoneMockup({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto aspect-[9/19] w-[280px] shrink-0 rounded-[2.5rem] bg-ink p-2 shadow-phone md:w-[320px] ${className}`}
    >
      {/* Speaker / notch */}
      <div className="pointer-events-none absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
      {/* Screen */}
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-bg">
        {children}
      </div>
      {/* Side buttons */}
      <div className="pointer-events-none absolute -left-[3px] top-24 h-10 w-[3px] rounded-l bg-ink/70" />
      <div className="pointer-events-none absolute -left-[3px] top-40 h-16 w-[3px] rounded-l bg-ink/70" />
      <div className="pointer-events-none absolute -right-[3px] top-32 h-20 w-[3px] rounded-r bg-ink/70" />
    </div>
  );
}
