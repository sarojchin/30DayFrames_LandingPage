import { WaitlistForm } from "./WaitlistForm";

export function FinalCTA() {
  return (
    <section id="join" className="px-6 pb-24">
      <div className="mx-auto w-full max-w-content overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center text-white sm:px-12 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Join the waitlist
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight tracking-tight sm:text-6xl">
          30 days from now, your camera roll will look different.{" "}
          <span className="italic text-white/60">Get in.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-white/70">
          Be first to try 30DayFrames. We'll email you when early access opens
          — and send you one photo challenge to try today.
        </p>
        <div className="mx-auto mt-8 max-w-lg">
          <WaitlistForm source="final" variant="dark" />
        </div>
      </div>
    </section>
  );
}
