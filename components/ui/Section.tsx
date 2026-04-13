import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Inner max-width. Defaults to `max-w-content` (72rem). */
  bleed?: boolean;
};

export function Section({ id, children, className = "", bleed = false }: SectionProps) {
  return (
    <section id={id} className={`px-6 py-20 md:py-28 ${className}`}>
      <div className={bleed ? "" : "mx-auto w-full max-w-content"}>{children}</div>
    </section>
  );
}
