import { MetricEntry } from "@/types";

interface MetricSummaryCardProps {
  title: string;
  metricKey: keyof MetricEntry;
  metrics: MetricEntry[];
  unit?: string;
}

export function MetricSummaryCard({
  title,
  metricKey,
  metrics,
  unit
}: MetricSummaryCardProps) {
  const latest = metrics[metrics.length - 1];
  const average =
    metrics.reduce((acc, entry) => acc + (entry[metricKey] as number), 0) /
    metrics.length;

  return (
    <div className="flex flex-col rounded-2xl bg-white p-5 shadow-sm">
      <span className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </span>
      <span className="mt-2 text-4xl font-semibold text-charcoal">
        {latest ? (latest[metricKey] as number).toFixed(1) : "--"}
        {unit}
      </span>
      <span className="mt-3 text-sm text-slate-600">
        7-day avg: {average.toFixed(1)}
        {unit}
      </span>
    </div>
  );
}
