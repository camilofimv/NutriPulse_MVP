"use client";

import { useState } from "react";
import { useUserStore } from "@/store/userStore";

export function MetricLogger() {
  const upsertMetric = useUserStore((state) => state.upsertMetric);
  const [date, setDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().slice(0, 10);
  });
  const [sleepHours, setSleepHours] = useState(7);
  const [activityMinutes, setActivityMinutes] = useState(30);
  const [stressLevel, setStressLevel] = useState(5);
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    upsertMetric({
      date,
      sleepHours,
      activityMinutes,
      stressLevel
    });
    setStatus("Metrics saved locally. Sync to Supabase coming soon.");
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-charcoal">
        Log today&apos;s metrics
      </h2>
      <form
        onSubmit={handleSubmit}
        className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
          Date
          <input
            type="date"
            value={date}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(event) => setDate(event.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
          Sleep (hrs)
          <input
            type="number"
            step="0.1"
            min={0}
            max={12}
            value={sleepHours}
            onChange={(event) => setSleepHours(parseFloat(event.target.value))}
            className="rounded-xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
          Activity (min)
          <input
            type="number"
            min={0}
            max={300}
            value={activityMinutes}
            onChange={(event) =>
              setActivityMinutes(parseInt(event.target.value, 10))
            }
            className="rounded-xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
          Stress (1-10)
          <input
            type="number"
            min={1}
            max={10}
            value={stressLevel}
            onChange={(event) =>
              setStressLevel(parseInt(event.target.value, 10))
            }
            className="rounded-xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/40"
          />
        </label>

        <button
          type="submit"
          className="sm:col-span-2 lg:col-span-4 rounded-xl bg-charcoal px-4 py-3 text-base font-semibold text-white transition hover:bg-slate-800"
        >
          Save metrics
        </button>
      </form>
      {status && (
        <p className="mt-3 rounded-lg bg-sage/30 px-3 py-2 text-sm text-slate-700">
          {status}
        </p>
      )}
    </div>
  );
}
