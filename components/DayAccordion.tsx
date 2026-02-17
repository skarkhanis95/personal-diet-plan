"use client";

import { useState } from "react";
import type { FamilyDayPlan } from "@/types/diet";
import { MealCard } from "./MealCard";

const DAY_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const DAY_ACCENT = [
  "from-violet-100 to-violet-50 dark:from-violet-900/40 dark:to-violet-950/30",
  "from-teal-100 to-teal-50 dark:from-teal-900/40 dark:to-teal-950/30",
  "from-amber-100 to-amber-50 dark:from-amber-900/40 dark:to-amber-950/30",
  "from-rose-100 to-rose-50 dark:from-rose-900/40 dark:to-rose-950/30",
  "from-sky-100 to-sky-50 dark:from-sky-900/40 dark:to-sky-950/30",
  "from-lime-100 to-lime-50 dark:from-lime-900/40 dark:to-lime-950/30",
  "from-fuchsia-100 to-fuchsia-50 dark:from-fuchsia-900/40 dark:to-fuchsia-950/30",
];

export function DayAccordion({
  days,
}: {
  days: Record<string, FamilyDayPlan>;
}) {
  const [openDay, setOpenDay] = useState<string | null>(null);

  return (
    <div className="space-y-2 md:hidden">
      {DAY_ORDER.filter((d) => days[d]).map((day, index) => {
        const dayPlan = days[day];
        const isOpen = openDay === day;
        const mealKeys = Object.keys(dayPlan);
        const accent = DAY_ACCENT[index % DAY_ACCENT.length];
        return (
          <div
            key={day}
            className="rounded-xl border border-slate-200/80 dark:border-slate-600/50 overflow-hidden shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenDay(isOpen ? null : day)}
              className={`flex w-full items-center justify-between bg-gradient-to-r ${accent} px-4 py-3 text-left font-semibold text-slate-800 dark:text-slate-100 border-b border-slate-200/50 dark:border-slate-600/50`}
            >
              {day}
              <span className="text-slate-500 dark:text-slate-400 text-lg leading-none">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && (
              <div className="border-t border-slate-200/50 dark:border-slate-600/50 bg-slate-50/30 dark:bg-slate-800/20 p-3 space-y-2">
                {mealKeys.map((key) => (
                  <MealCard key={key} mealKey={key} meal={dayPlan[key]} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
