import { MetricEntry } from "@/types";

interface InsightSummary {
  id: string;
  text: string;
}

export function deriveCorrelations(metrics: MetricEntry[]): InsightSummary[] {
  if (metrics.length < 2) {
    return [
      {
        id: "insight-baseline",
        text: "Once we have a few more data points we'll surface personalized correlations."
      }
    ];
  }

  const avgSleep =
    metrics.reduce((acc, entry) => acc + entry.sleepHours, 0) / metrics.length;
  const avgActivity =
    metrics.reduce((acc, entry) => acc + entry.activityMinutes, 0) /
    metrics.length;

  const workoutDays = metrics.filter((entry) => entry.activityMinutes >= 45);
  const workoutSleep =
    workoutDays.reduce((acc, entry) => acc + entry.sleepHours, 0) ||
    metrics.length;
  const workoutAvgSleep =
    workoutDays.length === 0 ? avgSleep : workoutSleep / workoutDays.length;

  const nonWorkoutDays = metrics.filter(
    (entry) => entry.activityMinutes < 45
  );
  const nonWorkoutSleep =
    nonWorkoutDays.reduce((acc, entry) => acc + entry.sleepHours, 0) ||
    metrics.length;
  const nonWorkoutAvgSleep =
    nonWorkoutDays.length === 0 ? avgSleep : nonWorkoutSleep / nonWorkoutDays.length;

  const highStressDays = metrics.filter((entry) => entry.stressLevel >= 7);
  const highStressAvgSleep =
    highStressDays.reduce((acc, entry) => acc + entry.sleepHours, 0) ||
    metrics.length;
  const stressAvgSleep =
    highStressDays.length === 0
      ? avgSleep
      : highStressAvgSleep / highStressDays.length;

  const insights: InsightSummary[] = [];

  insights.push({
    id: "sleep-activity",
    text: `You sleep ${(nonWorkoutAvgSleep - workoutAvgSleep).toFixed(
      1
    )} hrs ${nonWorkoutAvgSleep > workoutAvgSleep ? "more" : "less"} on workout days.`
  });

  if (highStressDays.length > 0) {
    insights.push({
      id: "stress-sleep",
      text: `High stress days (score ≥7) coincide with ${(
        avgSleep - stressAvgSleep
      ).toFixed(1)} hrs less sleep.`
    });
  } else {
    insights.push({
      id: "stress-sleep",
      text: "Stress scores haven't crossed 7 recently — keep logging to unlock deeper insights."
    });
  }

  const highSleepDays = metrics.filter((entry) => entry.sleepHours >= 7);
  insights.push({
    id: "energy-sleep",
    text: `When you sleep 7+ hrs, activity minutes climb to ${(
      highSleepDays.reduce((acc, entry) => acc + entry.activityMinutes, 0) /
      (highSleepDays.length || 1)
    ).toFixed(0)} on average.`
  });

  return insights;
}
