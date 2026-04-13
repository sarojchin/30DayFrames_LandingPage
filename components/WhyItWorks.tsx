import { Flame, Hand, TrendingUp } from "lucide-react";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";

const principles = [
  {
    icon: Flame,
    title: "Daily practice.",
    body: "Don't binge Youtube videos. Build skill through daily practice",
  },
  {
    icon: Hand,
    title: "Learn by shooting.",
    body: "Every lesson ends with you taking a photo.",
  },
  {
    icon: TrendingUp,
    title: "See your own progress.",
    body: "Your Day-1 shots next to your Day-30 shots. That's the proof.",
  },
];

export function WhyItWorks() {
  return (
    <Section id="why">
      <div className="max-w-2xl">
        <Badge>Why this works</Badge>
        <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
          Great photos come from strong fundamentals.{" "}
          <span className="text-ink/50">They shape how every image looks and feels.</span>
        </h2>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {principles.map((p) => (
          <div
            key={p.title}
            className="rounded-3xl border border-ink/10 bg-white p-7"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-accent">
              <p.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-2xl text-ink">{p.title}</h3>
            <p className="mt-2 text-ink/70">{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
