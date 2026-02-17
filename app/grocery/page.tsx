"use client";

import { useActiveProfile } from "../ProfileProvider";
import { loadPlan } from "@/lib/loadPlan";
import { getCurrentWeek } from "@/lib/weekCalculator";
import {
  getGroceryForWeek,
  getNextWeekNumber,
} from "@/lib/grocery";
import type { GroceryCategories, GroceryWeekEntry } from "@/types/grocery";
import { useCallback, useEffect, useState } from "react";

const CATEGORY_ORDER: (keyof GroceryCategories)[] = [
  "proteins",
  "grains",
  "vegetables",
  "fruits",
  "nuts_seeds",
  "others",
];

const CATEGORY_LABELS: Record<keyof GroceryCategories, string> = {
  proteins: "Proteins",
  grains: "Grains",
  vegetables: "Vegetables",
  fruits: "Fruits",
  nuts_seeds: "Nuts & Seeds",
  others: "Others",
};

const STORAGE_KEY_PREFIX = "grocery_checklist_week_";

function getChecklistKey(weekNumber: number): string {
  return `${STORAGE_KEY_PREFIX}${weekNumber}`;
}

function loadChecklist(weekNumber: number): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(getChecklistKey(weekNumber));
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveChecklist(weekNumber: number, checked: Set<string>): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      getChecklistKey(weekNumber),
      JSON.stringify(Array.from(checked))
    );
  } catch {
    // ignore
  }
}

function itemId(categoryKey: keyof GroceryCategories, item: string): string {
  return `${categoryKey}|${item}`;
}

function GroceryCard({
  title,
  categoryKey,
  items,
  weekNumber,
  checkedSet,
  onToggle,
}: {
  title: string;
  categoryKey: keyof GroceryCategories;
  items: { item: string; quantity: string }[];
  weekNumber: number;
  checkedSet: Set<string>;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/50 shadow-sm overflow-hidden">
      <h3 className="px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-600">
        {title}
      </h3>
      <ul className="divide-y divide-slate-100 dark:divide-slate-700">
        {items.map(({ item, quantity }) => {
          const id = itemId(categoryKey, item);
          const isChecked = checkedSet.has(id);
          return (
            <li
              key={id}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300"
            >
              <label className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggle(id)}
                  className="rounded border-slate-300 dark:border-slate-500 text-violet-500 focus:ring-violet-400 shrink-0"
                />
                <span className={isChecked ? "line-through text-slate-500 dark:text-slate-400" : ""}>
                  {item} — {quantity}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function GroceryBlock({
  entry,
  weekNumber,
  heading,
}: {
  entry: GroceryWeekEntry;
  weekNumber: number;
  heading: string;
}) {
  const [checked, setChecked] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setChecked(loadChecklist(weekNumber));
  }, [weekNumber]);

  const handleToggle = useCallback(
    (id: string) => {
      setChecked((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        saveChecklist(weekNumber, next);
        return next;
      });
    },
    [weekNumber]
  );

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
        {heading}
      </h2>
      <div className="grid gap-4 sm:grid-cols-1">
        {CATEGORY_ORDER.map((key) => {
          const items = entry.grocery[key];
          if (!items || items.length === 0) return null;
          return (
            <GroceryCard
              key={key}
              title={CATEGORY_LABELS[key]}
              categoryKey={key}
              items={items}
              weekNumber={weekNumber}
              checkedSet={checked}
              onToggle={handleToggle}
            />
          );
        })}
      </div>
    </section>
  );
}

export default function GroceryPage() {
  const { activeSlug } = useActiveProfile();
  const loaded = loadPlan(activeSlug);
  const currentWeek = getCurrentWeek(loaded.profile.startDate);
  const currentGrocery = getGroceryForWeek(currentWeek);
  const [showNextWeek, setShowNextWeek] = useState(false);

  const nextWeekNumber = getNextWeekNumber(currentWeek);
  const nextWeekGrocery = getGroceryForWeek(nextWeekNumber);

  if (!currentGrocery) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          Weekly Grocery
        </h1>
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-200">
          No grocery list defined for this week.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="rounded-2xl bg-gradient-to-br from-violet-50 to-teal-50 dark:from-violet-950/30 dark:to-teal-950/20 border border-violet-100/80 dark:border-violet-800/50 p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          Weekly Grocery
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Week {currentWeek} · Plan {currentGrocery.plan_id}
        </p>
      </div>

      <div className="overflow-x-hidden">
        <GroceryBlock
          entry={currentGrocery}
          weekNumber={currentWeek}
          heading="This week"
        />
      </div>

      <div>
        <button
          type="button"
          onClick={() => setShowNextWeek((v) => !v)}
          className="inline-flex items-center justify-center rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 dark:focus:ring-offset-slate-900 shadow-sm"
        >
          {showNextWeek ? "Hide next week" : "View Next Week Grocery"}
        </button>
      </div>

      {showNextWeek && nextWeekGrocery && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700 overflow-x-hidden">
          <GroceryBlock
            entry={nextWeekGrocery}
            weekNumber={nextWeekNumber}
            heading={`Next week (Week ${nextWeekNumber}, Plan ${nextWeekGrocery.plan_id})`}
          />
        </div>
      )}
    </div>
  );
}
