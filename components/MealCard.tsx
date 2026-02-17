import type { FamilyMeal } from "@/types/diet";
import { PROFILE_IDS, describeMealForProfile, getProfileLabel, mealHasOverrides } from "@/lib/meals";

function formatMealLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

const MEAL_ACCENT: Record<string, string> = {
  breakfast: "border-l-4 border-amber-300 bg-amber-50/70 dark:bg-amber-950/20 dark:border-amber-700",
  midMorning: "border-l-4 border-lime-300 bg-lime-50/70 dark:bg-lime-950/20 dark:border-lime-700",
  lunch: "border-l-4 border-teal-300 bg-teal-50/70 dark:bg-teal-950/20 dark:border-teal-700",
  eveningSnack: "border-l-4 border-sky-300 bg-sky-50/70 dark:bg-sky-950/20 dark:border-sky-700",
  snack: "border-l-4 border-sky-300 bg-sky-50/70 dark:bg-sky-950/20 dark:border-sky-700",
  dinner: "border-l-4 border-violet-300 bg-violet-50/70 dark:bg-violet-950/20 dark:border-violet-700",
  lateSnack: "border-l-4 border-rose-300 bg-rose-50/70 dark:bg-rose-950/20 dark:border-rose-700",
};

function getMealAccent(mealKey: string): string {
  return MEAL_ACCENT[mealKey] ?? "border-l-4 border-slate-300 bg-slate-50/70 dark:bg-slate-800/30 dark:border-slate-600";
}

export function MealCard({
  mealKey,
  meal,
}: {
  mealKey: string;
  meal: FamilyMeal;
}) {
  const accent = getMealAccent(mealKey);
  return (
    <div className={`rounded-xl border border-slate-200/80 dark:border-slate-600/50 p-4 shadow-sm ${accent}`}>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {formatMealLabel(mealKey)}
      </p>

      {!mealHasOverrides(meal) ? (
        <>
          <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-100">
            {meal.base.title}
          </p>
          {describeMealForProfile(meal, "husband") !== meal.base.title && (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {describeMealForProfile(meal, "husband")}
            </p>
          )}
        </>
      ) : (
        <div className="mt-2 space-y-2">
          {PROFILE_IDS.map((id) => (
            <div
              key={id}
              className={`rounded-lg border px-3 py-2 text-xs sm:text-sm ${
                id === "husband"
                  ? "border-violet-200 bg-violet-50/80 text-violet-900 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-100"
                  : "border-rose-200 bg-rose-50/80 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100"
              }`}
            >
              <p className="font-semibold flex items-center gap-1">
                <span>{id === "husband" ? "🧔" : "👩"}</span>
                <span>{getProfileLabel(id)}:</span>
              </p>
              <p className="mt-0.5">
                {describeMealForProfile(meal, id)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
