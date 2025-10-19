"use client";

import { MetricSummaryCard } from "@/components/MetricSummaryCard";
import { MealCard } from "@/components/MealCard";
import { generateMealPlan } from "@/lib/mealRecommender";
import { useUserStore } from "@/store/userStore";
import { MetricLogger } from "@/components/MetricLogger";

export default function DashboardPage() {
  const metrics = useUserStore((state) => state.metrics);
  const profile = useUserStore((state) => state.profile);

  const meals = generateMealPlan(
    metrics,
    profile?.dietaryPreference ?? "balanced"
  );

  return (
    <div className="grid gap-6">
      <MetricLogger />

      <section className="grid gap-4 sm:grid-cols-3">
        <MetricSummaryCard
          title="Sleep duration"
          metricKey="sleepHours"
          metrics={metrics}
          unit="h"
        />
        <MetricSummaryCard
          title="Active minutes"
          metricKey="activityMinutes"
          metrics={metrics}
          unit="m"
        />
        <MetricSummaryCard
          title="Stress level"
          metricKey="stressLevel"
          metrics={metrics}
        />
      </section>

      <section className="grid gap-4">
        <div>
          <h2 className="text-lg font-semibold text-charcoal">
            Today&apos;s adaptive meals
          </h2>
          <p className="text-sm text-slate-600">
            Aligned with your latest sleep, activity, and stress signals.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {meals.map((meal) => (
            <MealCard key={`${meal.mealType}-${meal.mealName}`} meal={meal} />
          ))}
        </div>
      </section>
    </div>
  );
}
