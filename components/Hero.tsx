import Image from "next/image";
import { Camera, Sun } from "lucide-react";
import { Badge } from "./ui/Badge";
import { PhoneMockup } from "./ui/PhoneMockup";
import { WaitlistForm } from "./WaitlistForm";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grain" aria-hidden />
      <div className="mx-auto grid w-full max-w-content items-center gap-16 px-6 pb-20 pt-16 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:pb-28 md:pt-24">
        {/* Copy */}
        <div>
          <Badge>
            <Camera className="h-3.5 w-3.5" />
            30 days · 30 lessons
          </Badge>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Take better photos{" "}
            <span className="italic text-accent">in 30 days.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/70 sm:text-xl">
            One tiny lesson a day on the phone already in your pocket. No
            jargon, no fancy camera, no 2-hour YouTube rabbit holes — just
            simple, practical reps that make your photos look way better.
          </p>

          <div className="mt-8 max-w-lg">
            <WaitlistForm source="hero" />
            <p className="mt-3 text-sm text-ink/60">
              Be first in. We'll send you one photo challenge to try today.
            </p>
          </div>
        </div>

        {/* Phone mockup */}
        <div className="relative mx-auto flex items-center justify-center md:justify-end">
          <div className="absolute -left-8 top-10 hidden h-28 w-28 rounded-full bg-accent/10 blur-2xl md:block" />
          <div className="absolute -right-10 bottom-10 hidden h-36 w-36 rounded-full bg-accent/20 blur-3xl md:block" />
          <PhoneMockup>
            <LessonScreen />
          </PhoneMockup>
        </div>
      </div>
    </section>
  );
}

function LessonScreen() {
  return (
    <div className="flex h-full flex-col">
      {/* Status bar */}
      <div className="flex items-center justify-between px-5 pt-7 text-[10px] font-medium text-ink/60">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-ink/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink/50" />
        </span>
      </div>

      {/* Day header */}
      <div className="px-5 pt-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-accent">
            Day 07
          </span>
          <span className="text-[10px] font-medium text-ink/50">Portraits</span>
        </div>
        <h3 className="mt-1 font-display text-xl leading-tight text-ink">
          Shoot into the light
        </h3>
      </div>

      {/* Example photo */}
      <div className="relative mx-5 mt-3 aspect-[4/5] overflow-hidden rounded-xl bg-ink/5">
        {/* Using next/image with a free Unsplash photo as a placeholder.
            Photo: Unsplash (license: free to use). Swap for real shoot later. */}
        <Image
          src="https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=600&q=70"
          alt="Portrait photo with warm backlight"
          fill
          sizes="280px"
          className="object-cover"
          priority
        />
      </div>

      {/* Tip */}
      <div className="mx-5 mt-3 flex items-start gap-2 rounded-xl bg-ink/[0.04] p-3">
        <Sun className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
        <p className="text-[11px] leading-snug text-ink/80">
          Put the sun behind your subject. Tap their face on-screen to lock the
          exposure. Magic light.
        </p>
      </div>

      {/* CTA */}
      <div className="mt-auto px-5 pb-6 pt-4">
        <div className="grid h-10 place-items-center rounded-full bg-accent text-xs font-semibold text-white">
          Go take today's shot
        </div>
      </div>
    </div>
  );
}
