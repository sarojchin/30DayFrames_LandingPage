import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-content flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        404
      </p>
      <h1 className="mt-4 font-display text-5xl text-ink">
        This frame doesn't exist.
      </h1>
      <p className="mt-4 max-w-md text-ink/70">
        The page you're looking for isn't here. Maybe try the front page?
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-ink/90"
      >
        Back to 30DayFrames
      </Link>
    </main>
  );
}
