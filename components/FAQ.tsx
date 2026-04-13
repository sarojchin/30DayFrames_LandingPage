import { Plus } from "lucide-react";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";

const faqs = [
  {
    q: "When does it launch?",
    a: "Soon. We're building the MVP now and opening early access to the waitlist first. Sign up and you'll be among the first to try it.",
  },
  {
    q: "Is it free?",
    a: "The first week of lessons will be free for everyone. We're deciding on pricing for the full 30-day path — waitlist members will get a launch discount either way.",
  },
  {
    q: "iPhone or Android?",
    a: "Both. It's built for whatever phone you already have. That's the whole point.",
  },
  {
    q: "Do I need a fancy camera or gear?",
    a: "No. No DSLR, no tripod, no editing software. Your phone is enough — we'll show you how to get way more out of it.",
  },
  {
    q: "What do you do with my email?",
    a: "We email you when we launch, plus the occasional tip. No spam, no sharing. Unsubscribe anytime.",
  },
];

export function FAQ() {
  return (
    <Section id="faq">
      <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-20">
        <div>
          <Badge>FAQ</Badge>
          <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Questions, asked.
          </h2>
          <p className="mt-5 text-ink/70">
            Didn't see yours?{" "}
            <a
              href="mailto:hello@30dayframes.com"
              className="font-medium text-accent hover:underline"
            >
              Ask us directly.
            </a>
          </p>
        </div>

        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex items-center justify-between gap-4 text-left font-display text-xl text-ink">
                <span>{item.q}</span>
                <Plus className="h-5 w-5 shrink-0 text-ink/50 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-ink/70">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
