"use client";

import { useActiveProfile } from "../ProfileProvider";
import { loadPlan } from "@/lib/loadPlan";
import { getWeekContext } from "@/lib/weekCalculator";
import { getLastWeight } from "@/lib/weightStorage";
import { downloadWeeklyPlanPdf } from "@/lib/pdfExport";
import { DayAccordion } from "@/components/DayAccordion";
import type { FamilyPlan, FamilyDayPlan } from "@/types/diet";
import { describeMealForProfile, mealHasOverrides, getProfileLabel } from "@/lib/meals";

const DAY_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function getMealKeys(plan: FamilyPlan): string[] {
  const keys = new Set<string>();
  for (const day of DAY_ORDER) {
    const d = plan.days[day];
    if (d) Object.keys(d).forEach((k) => keys.add(k));
  }
  return Array.from(keys);
}

function formatMealHeader(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

function cellText(meal: FamilyDayPlan[string]): string {
  if (!mealHasOverrides(meal)) {
    return meal.base.title ?? "";
  }
  const husband = describeMealForProfile(meal, "husband");
  const wife = describeMealForProfile(meal, "wife");
  return `${getProfileLabel("husband")}: ${husband}\n${getProfileLabel(
    "wife"
  )}: ${wife}`;
}

export default function WeekPage() {
  const { activeSlug } = useActiveProfile();
  const loaded = loadPlan(activeSlug);
  const { currentWeek, planForWeek } = getWeekContext(
    loaded.profile.startDate,
    loaded.plans
  );

  const handleDownloadPdf = () => {
    if (!planForWeek) return;
    const currentWeight = getLastWeight(loaded.profile.name);
    downloadWeeklyPlanPdf(
      loaded.profile.name,
      currentWeek,
      planForWeek,
      currentWeight,
      loaded.profile.targetWeight
    );
  };

  if (!planForWeek) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          Weekly plan
        </h1>
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-200">
          No plan defined for this week.
        </p>
      </div>
    );
  }

  const mealKeys = getMealKeys(planForWeek);
  const headers = ["Day", ...mealKeys.map(formatMealHeader)];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-gradient-to-br from-violet-50 to-teal-50 dark:from-violet-950/30 dark:to-teal-950/20 border border-violet-100/80 dark:border-violet-800/50 p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Week {currentWeek}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {planForWeek.focus}
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownloadPdf}
          className="inline-flex items-center justify-center rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 dark:focus:ring-offset-slate-900 shadow-sm"
        >
          Download weekly plan (PDF)
        </button>
      </div>

      {/* Mobile: accordion */}
      <DayAccordion days={planForWeek.days} />

      {/* Desktop: table */}
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm md:block bg-white dark:bg-slate-900/30">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-600">
          <thead>
            <tr className="bg-gradient-to-r from-violet-100 to-teal-100 dark:from-violet-900/40 dark:to-teal-900/30">
              {headers.map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={`px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide ${
                    i === 0 ? "text-slate-600 dark:text-slate-300" : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {DAY_ORDER.filter((d) => planForWeek.days[d]).map((day, rowIndex) => {
              const dayPlan = planForWeek.days[day] as FamilyDayPlan;
              const isEven = rowIndex % 2 === 0;
              return (
                <tr
                  key={day}
                  className={isEven ? "bg-slate-50/50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800/10"}
                >
                  <td className="whitespace-nowrap px-3 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 bg-violet-50/50 dark:bg-violet-950/20">
                    {day}
                  </td>
                  {mealKeys.map((key) => {
                    const meal = dayPlan[key];
                    return (
                      <td
                        key={key}
                        className="max-w-[220px] whitespace-pre-line px-3 py-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        {meal ? cellText(meal) : "—"}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
