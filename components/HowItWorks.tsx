import { Smartphone, BookOpen, Camera } from "lucide-react";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";

const steps = [
  {
    icon: Smartphone,
    title: "Open the app.",
    body: "Today's lesson is already waiting. No menus to dig through.",
  },
  {
    icon: BookOpen,
    title: "Read it in 2 minutes.",
    body: "One simple idea. One diagram. One example. That's the whole thing.",
  },
  {
    icon: Camera,
    title: "Go take the shot.",
    body: "The lesson is the practice. You'll have a real photo by the end of the day.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <div className="max-w-2xl">
        <Badge>How it works</Badge>
        <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
          Five minutes a day.{" "}
          <span className="text-ink/50">That's the whole thing.</span>
        </h2>
      </div>

      <ol className="mt-14 grid gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="relative rounded-3xl border border-ink/10 bg-white p-7"
          >
            <span className="absolute -top-3 left-7 rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
              Step {i + 1}
            </span>
            <step.icon className="h-7 w-7 text-accent" />
            <h3 className="mt-5 font-display text-2xl text-ink">
              {step.title}
            </h3>
            <p className="mt-2 text-ink/70">{step.body}</p>
          </li>
        ))}
      </ol>

      {/* 30-day arc */}
      <div className="mt-16 rounded-3xl bg-ink p-8 text-white sm:p-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Your 30 days
            </p>
            <p className="mt-1 font-display text-2xl sm:text-3xl">
              Day 1 to Day 30, one challenge at a time.
            </p>
          </div>
          <p className="text-sm text-white/70 sm:max-w-xs sm:text-right">
            Built as a progression — each lesson stacks on the last, so by day
            30 you're pulling off shots you couldn't have imagined on day 1.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-10 gap-1.5 sm:grid-cols-[repeat(15,minmax(0,1fr))] md:grid-cols-[repeat(30,minmax(0,1fr))]">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className={`relative h-10 rounded-md ${
                i === 6
                  ? "bg-accent"
                  : i < 7
                  ? "bg-white/25"
                  : "bg-white/10"
              }`}
              aria-hidden
            >
              <span className="absolute inset-0 grid place-items-center text-[10px] font-medium text-white/60">
                {i + 1}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/50">
          ← You are here, on Day 7 in the sample. Every day is a new, tiny win.
        </p>
      </div>
    </Section>
  );
}
