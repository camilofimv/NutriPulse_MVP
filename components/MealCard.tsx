import Image from "next/image";
import { MealRecommendation } from "@/types";

interface MealCardProps {
  meal: MealRecommendation;
}

export function MealCard({ meal }: MealCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wide text-slate-500">
          {meal.mealType}
        </span>
        <span className="text-xs font-medium text-slate-600">
          {meal.macros.protein}P · {meal.macros.carbs}C · {meal.macros.fat}F
        </span>
      </div>

      <div className="relative h-40 w-full overflow-hidden rounded-xl">
        <Image
          src={meal.imageUrl}
          alt={meal.mealName}
          fill
          className="object-cover"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold text-charcoal">{meal.mealName}</h3>
        <p className="mt-1 text-sm text-slate-600">{meal.description}</p>
      </div>

      <p className="rounded-lg bg-sky/30 p-3 text-sm font-medium text-slate-700">
        {meal.why}
      </p>
    </article>
  );
}
