export type DietaryPreference = "keto" | "balanced" | "vegan" | "paleo" | "other";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  dietaryPreference: DietaryPreference;
  timezone?: string;
}

export interface MetricEntry {
  date: string;
  sleepHours: number;
  activityMinutes: number;
  stressLevel: number;
}

export interface MealRecommendation {
  mealType: "breakfast" | "lunch" | "dinner";
  mealName: string;
  description: string;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  why: string;
  imageUrl: string;
}

export interface FeedItem {
  id: string;
  title: string;
  url: string;
  category: "nutrition" | "sleep" | "stress" | "exercise";
  summary: string;
  publishedAt: string;
}
