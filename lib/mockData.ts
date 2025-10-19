import { FeedItem, MealRecommendation, MetricEntry } from "@/types";

export const sampleMetrics: MetricEntry[] = [
  { date: "2024-05-10", sleepHours: 6.2, activityMinutes: 30, stressLevel: 4 },
  { date: "2024-05-11", sleepHours: 5.4, activityMinutes: 50, stressLevel: 7 },
  { date: "2024-05-12", sleepHours: 7.1, activityMinutes: 40, stressLevel: 5 },
  { date: "2024-05-13", sleepHours: 6.8, activityMinutes: 60, stressLevel: 6 },
  { date: "2024-05-14", sleepHours: 5.8, activityMinutes: 55, stressLevel: 8 },
  { date: "2024-05-15", sleepHours: 7.5, activityMinutes: 20, stressLevel: 3 },
  { date: "2024-05-16", sleepHours: 6.1, activityMinutes: 35, stressLevel: 5 }
];

export const seedMeals: MealRecommendation[] = [
  {
    mealType: "breakfast",
    mealName: "Matcha Chia Overnight Oats",
    description:
      "Almond milk, chia seeds, matcha, blueberries, and hemp hearts layered for a slow-release energy boost.",
    macros: { protein: 18, carbs: 42, fat: 14 },
    why: "Sleep dipped below 6 hours — complex carbs paired with matcha support steady alertness.",
    imageUrl:
      "https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=800&q=80"
  },
  {
    mealType: "lunch",
    mealName: "Kale Citrus Power Bowl",
    description:
      "Grilled salmon, massaged kale, quinoa, grapefruit, pumpkin seeds, and tahini dressing.",
    macros: { protein: 35, carbs: 46, fat: 20 },
    why: "High activity day detected — prioritizing 35g protein for muscle recovery and satiety.",
    imageUrl:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80"
  },
  {
    mealType: "dinner",
    mealName: "Magnesium Calming Stir-Fry",
    description:
      "Tempeh, bok choy, shiitake mushrooms, edamame, and soba noodles tossed in sesame miso sauce.",
    macros: { protein: 28, carbs: 48, fat: 16 },
    why: "Stress level above 7 — tempeh and greens supply magnesium to support nervous system balance.",
    imageUrl:
      "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=80"
  }
];

export const curatedFeed: FeedItem[] = [
  {
    id: "hl-001",
    title: "5 Circadian Tweaks to Improve Sleep Quality",
    url: "https://www.healthline.com/health/sleep-hygiene",
    category: "sleep",
    summary:
      "Evidence-backed adjustments to timing, light, and evening routines that nudge melatonin production.",
    publishedAt: "2024-05-08T09:30:00Z"
  },
  {
    id: "mbg-002",
    title: "How Magnesium-Rich Dinners Lower Evening Stress",
    url: "https://www.mindbodygreen.com/articles/magnesium-for-stress",
    category: "stress",
    summary:
      "Dietitians break down the best whole-food sources of magnesium and how to stack them in a calming plate.",
    publishedAt: "2024-05-09T13:10:00Z"
  },
  {
    id: "hl-003",
    title: "Protein Timing for Active Professionals",
    url: "https://www.healthline.com/nutrition/protein-timing",
    category: "exercise",
    summary:
      "Pairing workout windows with the right macros improves muscle synthesis and keeps energy stable.",
    publishedAt: "2024-05-11T07:00:00Z"
  },
  {
    id: "hl-004",
    title: "Plant-Based Keto: Is It Possible?",
    url: "https://www.healthline.com/nutrition/plant-based-keto-diet",
    category: "nutrition",
    summary:
      "A practical walkthrough to keep carbs low while still centering plants and fiber for microbiome health.",
    publishedAt: "2024-05-12T15:45:00Z"
  },
  {
    id: "mbg-005",
    title: "Active Recovery When Your Stress Score Spikes",
    url: "https://www.mindbodygreen.com/articles/active-recovery-tips",
    category: "stress",
    summary:
      "Stretch-based flows and breathwork that ease cortisol without sacrificing your training cadence.",
    publishedAt: "2024-05-14T10:20:00Z"
  }
];
