import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-10 text-center">
      <div className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
          NutriPulse MVP
        </p>
        <h1 className="max-w-2xl text-4xl font-bold text-charcoal sm:text-5xl">
          Adaptive nutrition insights powered by your daily rhythm.
        </h1>
        <p className="mx-auto max-w-xl text-base text-slate-600">
          Sync your sleep, activity, and stress data to unlock personalized meal
          plans and actionable insights that evolve with you.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/login"
          className="rounded-xl bg-charcoal px-6 py-3 text-base font-semibold text-white transition hover:bg-slate-800"
        >
          Launch Dashboard
        </Link>
        <Link
          href="/feed"
          className="rounded-xl border border-charcoal px-6 py-3 text-base font-semibold text-charcoal transition hover:bg-white"
        >
          Browse Wellness Feed
        </Link>
      </div>
    </main>
  );
}
