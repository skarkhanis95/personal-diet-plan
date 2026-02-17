"use client";

import { useState } from "react";
import { useActiveProfile } from "./ProfileProvider";
import { loadPlan } from "@/lib/loadPlan";
import { getWeekContext, getNextDayName } from "@/lib/weekCalculator";
import { MealCard } from "@/components/MealCard";
import type { FamilyDayPlan } from "@/types/diet";

export default function TodayPage() {
  const { activeSlug } = useActiveProfile();
  const loaded = loadPlan(activeSlug);
  const { currentWeek, planForWeek, todayDayName } = getWeekContext(
    loaded.profile.startDate,
    loaded.plans
  );

  const [viewTomorrow, setViewTomorrow] = useState(false);
  const displayDayName = viewTomorrow ? getNextDayName(todayDayName) : todayDayName;
  const displayMeals: FamilyDayPlan | undefined = planForWeek?.days[displayDayName];
  const mealKeys = displayMeals ? Object.keys(displayMeals) : [];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-violet-50 to-teal-50 dark:from-violet-950/30 dark:to-teal-950/20 border border-violet-100/80 dark:border-violet-800/50 p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          {viewTomorrow ? "Tomorrow's meals" : "Today's meals"}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {loaded.profile.name} · Week {currentWeek}
          {planForWeek && ` · ${planForWeek.focus}`}
          {viewTomorrow && ` · ${displayDayName}`}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setViewTomorrow(false)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              !viewTomorrow
                ? "bg-violet-500 text-white shadow-sm"
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50"
            }`}
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setViewTomorrow(true)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              viewTomorrow
                ? "bg-violet-500 text-white shadow-sm"
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50"
            }`}
          >
            Tomorrow
          </button>
        </div>
      </div>

      {!planForWeek ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-200">
          No plan defined for this week. Check your plan JSON.
        </p>
      ) : !displayMeals ? (
        <p className="text-slate-500 dark:text-slate-400">
          No meals defined for {displayDayName}.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {mealKeys.map((key) => (
            <MealCard key={key} mealKey={key} meal={displayMeals[key]} />
          ))}
        </div>
      )}
    </div>
  );
}
