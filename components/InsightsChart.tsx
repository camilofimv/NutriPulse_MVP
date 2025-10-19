import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid
} from "recharts";
import { MetricEntry } from "@/types";

interface InsightsChartProps {
  metrics: MetricEntry[];
}

export function InsightsChart({ metrics }: InsightsChartProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-charcoal">
        Lifestyle Pulse (Last 7 Days)
      </h2>
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={metrics}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis yAxisId="left" orientation="left" stroke="#805ad5" />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#38a169"
              domain={[0, 100]}
            />
            <Tooltip />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="sleepHours"
              stroke="#805ad5"
              strokeWidth={3}
              name="Sleep (hrs)"
              dot={false}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="activityMinutes"
              stroke="#2b6cb0"
              strokeWidth={3}
              name="Activity (min)"
              dot={false}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="stressLevel"
              stroke="#38a169"
              strokeWidth={3}
              name="Stress (1-10)"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
