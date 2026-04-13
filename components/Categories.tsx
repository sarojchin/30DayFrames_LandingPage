import {
  UserCircle2,
  Users,
  Smile,
  Building2,
  Leaf,
  Coffee,
  Sun,
  Aperture,
  type LucideIcon,
} from "lucide-react";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";

type Category = {
  name: string;
  blurb: string;
  icon: LucideIcon;
};

const categories: Category[] = [
  {
    name: "Selfies",
    blurb: "Angles and lighting that actually flatter.",
    icon: Smile,
  },
  {
    name: "Portraits",
    blurb: "Make someone look like they belong on a magazine.",
    icon: UserCircle2,
  },
  {
    name: "Friends",
    blurb: "Group shots nobody hates.",
    icon: Users,
  },
  {
    name: "Street",
    blurb: "Capture a moment without being weird about it.",
    icon: Building2,
  },
  {
    name: "Nature",
    blurb: "Trees, skies, water — without the \u201cmeh\u201d look.",
    icon: Leaf,
  },
  {
    name: "Objects",
    blurb: "Food, coffee, the everyday, made cinematic.",
    icon: Coffee,
  },
  {
    name: "Lighting",
    blurb: "Read light like a photographer does.",
    icon: Sun,
  },
  {
    name: "Camera Basics",
    blurb: "The four buttons that change everything.",
    icon: Aperture,
  },
];

export function Categories() {
  return (
    <Section id="categories" className="bg-white/60">
      <div className="max-w-2xl">
        <Badge>8 categories</Badge>
        <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
          Real-life photos.{" "}
          <span className="text-ink/50">
            Not the kind of stuff nobody actually takes.
          </span>
        </h2>
        <p className="mt-5 text-lg text-ink/70">
          Every lesson lands in one of these. So you're not learning abstract
          theory — you're learning the shots you actually want to take.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => (
          <li
            key={c.name}
            className="group rounded-3xl border border-ink/10 bg-bg p-6 transition hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-white">
              <c.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl text-ink">{c.name}</h3>
            <p className="mt-1.5 text-sm text-ink/70">{c.blurb}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
