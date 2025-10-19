import { MealRecommendation, MetricEntry } from "@/types";

interface MealTemplate {
  diet: "keto" | "balanced" | "vegan";
  mealType: MealRecommendation["mealType"];
  tags: Array<"energy" | "protein" | "magnesium">;
  meal: Omit<MealRecommendation, "why">;
}

const templates: MealTemplate[] = [
  {
    diet: "balanced",
    mealType: "breakfast",
    tags: ["energy"],
    meal: {
      mealType: "breakfast",
      mealName: "Matcha Chia Overnight Oats",
      description:
        "Almond milk, chia seeds, matcha, blueberries, and hemp hearts layered for a slow-release energy boost.",
      macros: { protein: 18, carbs: 42, fat: 14 },
      imageUrl:
        "https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=800&q=80"
    }
  },
  {
    diet: "keto",
    mealType: "breakfast",
    tags: ["energy"],
    meal: {
      mealType: "breakfast",
      mealName: "Smoked Salmon Egg Cups",
      description:
        "Cage-free eggs baked with smoked salmon, spinach, and goat cheese for steady energy.",
      macros: { protein: 22, carbs: 4, fat: 21 },
      imageUrl:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
    }
  },
  {
    diet: "vegan",
    mealType: "breakfast",
    tags: ["energy"],
    meal: {
      mealType: "breakfast",
      mealName: "Cacao Quinoa Porridge",
      description:
        "Quinoa cooked in oat milk with cacao, banana, almond butter, and pumpkin seeds.",
      macros: { protein: 16, carbs: 48, fat: 18 },
      imageUrl:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
    }
  },
  {
    diet: "balanced",
    mealType: "lunch",
    tags: ["protein"],
    meal: {
      mealType: "lunch",
      mealName: "Kale Citrus Power Bowl",
      description:
        "Grilled salmon, massaged kale, quinoa, grapefruit, pumpkin seeds, and tahini dressing.",
      macros: { protein: 35, carbs: 46, fat: 20 },
      imageUrl:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80"
    }
  },
  {
    diet: "keto",
    mealType: "lunch",
    tags: ["protein"],
    meal: {
      mealType: "lunch",
      mealName: "Herb-Grilled Chicken with Avocado Slaw",
      description:
        "Chicken thighs with rosemary rub, paired with crunchy cabbage, avocado, and lime crema.",
      macros: { protein: 38, carbs: 9, fat: 24 },
      imageUrl:
        "https://images.unsplash.com/photo-1510130387422-82bed34b37e3?auto=format&fit=crop&w=800&q=80"
    }
  },
  {
    diet: "vegan",
    mealType: "lunch",
    tags: ["protein"],
    meal: {
      mealType: "lunch",
      mealName: "Tofu Tempeh Rainbow Wrap",
      description:
        "Marinated tofu and tempeh, pickled veggies, baby greens, and cashew miso spread.",
      macros: { protein: 32, carbs: 44, fat: 18 },
      imageUrl:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80"
    }
  },
  {
    diet: "balanced",
    mealType: "dinner",
    tags: ["magnesium"],
    meal: {
      mealType: "dinner",
      mealName: "Magnesium Calming Stir-Fry",
      description:
        "Tempeh, bok choy, shiitake mushrooms, edamame, and soba noodles tossed in sesame miso sauce.",
      macros: { protein: 28, carbs: 48, fat: 16 },
      imageUrl:
        "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=80"
    }
  },
  {
    diet: "keto",
    mealType: "dinner",
    tags: ["magnesium"],
    meal: {
      mealType: "dinner",
      mealName: "Zucchini Noodles with Pesto Sardines",
      description:
        "Sardines, toasted pine nuts, roasted tomatoes, and basil pesto over spiralized zucchini.",
      macros: { protein: 30, carbs: 11, fat: 28 },
      imageUrl:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
    }
  },
  {
    diet: "vegan",
    mealType: "dinner",
    tags: ["magnesium"],
    meal: {
      mealType: "dinner",
      mealName: "Tahini Greens Glow Bowl",
      description:
        "Sauteed Swiss chard, lentils, roasted sweet potato, toasted sesame seeds, and lemon tahini sauce.",
      macros: { protein: 24, carbs: 52, fat: 20 },
      imageUrl:
        "https://images.unsplash.com/photo-1506086679524-493c64fdfaa6?auto=format&fit=crop&w=800&q=80"
    }
  }
];

const defaultMeals: Record<
  MealRecommendation["mealType"],
  MealRecommendation
> = {
  breakfast: {
    mealType: "breakfast",
    mealName: "Sunrise Yogurt Parfait",
    description:
      "Greek yogurt with seasonal fruit, flaxseed, and toasted almonds.",
    macros: { protein: 20, carbs: 40, fat: 12 },
    why: "Balanced macros to start the day steady.",
    imageUrl:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80"
  },
  lunch: {
    mealType: "lunch",
    mealName: "Mediterranean Chickpea Bowl",
    description:
      "Chickpeas, roasted veggies, mixed greens, feta, and lemon herb dressing.",
    macros: { protein: 24, carbs: 52, fat: 18 },
    why: "Fiber and plant protein support mid-day energy.",
    imageUrl:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
  },
  dinner: {
    mealType: "dinner",
    mealName: "Herbed Turkey & Quinoa Skillet",
    description:
      "Lean turkey with quinoa, spinach, and roasted peppers finished in olive oil.",
    macros: { protein: 32, carbs: 45, fat: 14 },
    why: "High protein dinner supports recovery and satiety.",
    imageUrl:
      "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&fit=crop&w=800&q=80"
  }
};

const sleepThreshold = 6;
const activityThreshold = 45;
const stressThreshold = 7;

export function generateMealPlan(
  metrics: MetricEntry[],
  diet: "keto" | "balanced" | "vegan" | "paleo" | "other"
): MealRecommendation[] {
  const latest = metrics[metrics.length - 1];

  if (!latest) {
    return Object.values(defaultMeals);
  }

  const primaryDiet: "keto" | "balanced" | "vegan" =
    diet === "keto" || diet === "vegan" ? diet : "balanced";

  const recommendations: MealRecommendation[] = [];

  // Breakfast
  const breakfastRule =
    latest.sleepHours < sleepThreshold
      ? "energy"
      : ("protein" as MealTemplate["tags"][number]);
  recommendations.push(
    pickMeal(primaryDiet, "breakfast", breakfastRule) ??
      defaultMeals.breakfast
  );

  // Lunch
  const lunchRule =
    latest.activityMinutes > activityThreshold ? "protein" : "energy";
  recommendations.push(
    pickMeal(primaryDiet, "lunch", lunchRule) ?? defaultMeals.lunch
  );

  // Dinner
  const dinnerRule =
    latest.stressLevel > stressThreshold ? "magnesium" : "protein";
  recommendations.push(
    pickMeal(primaryDiet, "dinner", dinnerRule) ?? defaultMeals.dinner
  );

  return recommendations.map((meal) => ({
    ...meal,
    why: explainChoice(meal.mealType, {
      sleep: latest.sleepHours,
      activity: latest.activityMinutes,
      stress: latest.stressLevel
    })
  }));
}

function pickMeal(
  diet: MealTemplate["diet"],
  mealType: MealTemplate["mealType"],
  tag: MealTemplate["tags"][number]
): MealRecommendation | undefined {
  const template = templates.find(
    (option) =>
      option.diet === diet &&
      option.mealType === mealType &&
      option.tags.includes(tag)
  );

  if (!template) {
    return undefined;
  }

  return {
    ...template.meal,
    why: ""
  };
}

function explainChoice(
  mealType: MealRecommendation["mealType"],
  inputs: { sleep: number; activity: number; stress: number }
) {
  if (mealType === "breakfast" && inputs.sleep < sleepThreshold) {
    return `Sleep averaged ${inputs.sleep.toFixed(
      1
    )} hrs — front-loading complex carbs and matcha for alertness.`;
  }
  if (mealType === "lunch" && inputs.activity > activityThreshold) {
    return `Activity minutes reached ${inputs.activity} — focusing on 30g+ protein for muscle repair.`;
  }
  if (mealType === "dinner" && inputs.stress > stressThreshold) {
    return `Stress level at ${inputs.stress}/10 — magnesium-rich ingredients calm the nervous system.`;
  }
  return "Balanced macros tailored to your current recovery window.";
}
