"use client";

import { InsightsChart } from "@/components/InsightsChart";
import { deriveCorrelations } from "@/lib/insights";
import { useUserStore } from "@/store/userStore";

export default function InsightsPage() {
  const metrics = useUserStore((state) => state.metrics);
  const summaries = deriveCorrelations(metrics);

  return (
    <div className="grid gap-6">
      <InsightsChart metrics={metrics} />

      <section className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-charcoal">
          What we&apos;re observing
        </h2>
        <ul className="grid gap-3 text-sm text-slate-700">
          {summaries.map((summary) => (
            <li
              key={summary.id}
              className="rounded-xl bg-sage/30 px-4 py-3 font-medium text-charcoal"
            >
              {summary.text}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
