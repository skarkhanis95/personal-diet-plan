"use client";

import { useState } from "react";

function todayStr(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

export function WeightForm({
  onAdd,
  onEditLast,
  lastValue,
  lastDate,
}: {
  onAdd: (date: string, value: number) => void;
  onEditLast: (value: number) => void;
  lastValue: number | null;
  lastDate: string | null;
}) {
  const [date, setDate] = useState(todayStr());
  const [value, setValue] = useState(lastValue?.toString() ?? "");
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = parseFloat(value);
    if (Number.isNaN(v) || v <= 0) return;
    onAdd(date, v);
    setValue(v.toString());
    setDate(todayStr());
  };

  const handleEditLast = (e: React.FormEvent) => {
    e.preventDefault();
    const v = parseFloat(value);
    if (Number.isNaN(v) || v <= 0 || lastDate == null) return;
    onEditLast(v);
    setValue(v.toString());
    setIsEditing(false);
  };

  return (
    <div className="space-y-4 rounded-xl border border-slate-200/80 dark:border-slate-600/50 bg-gradient-to-br from-violet-50/80 to-rose-50/80 dark:from-violet-950/20 dark:to-rose-950/20 p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
        Log weight
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor="weight-date" className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            Date
          </label>
          <input
            id="weight-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-violet-300 dark:focus:ring-violet-700"
          />
        </div>
        <div>
          <label htmlFor="weight-value" className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            Weight (kg)
          </label>
          <input
            id="weight-value"
            type="number"
            step="0.1"
            min="0"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 85.5"
            className="w-24 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-violet-300 dark:focus:ring-violet-700"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-violet-500 px-4 py-2 text-sm font-medium text-white hover:bg-violet-600 shadow-sm"
        >
          Add
        </button>
      </form>

      {lastDate != null && lastValue != null && (
        <div className="border-t border-slate-200 dark:border-slate-600 pt-3">
          {!isEditing ? (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Last: <strong>{lastValue} kg</strong> on {lastDate}
              {" · "}
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="text-violet-600 dark:text-violet-400 hover:underline font-medium"
              >
                Edit last
              </button>
            </p>
          ) : (
            <form onSubmit={handleEditLast} className="flex items-end gap-2">
              <input
                type="number"
                step="0.1"
                min="0"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-24 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
              <button type="submit" className="rounded-lg bg-violet-600 px-3 py-2 text-sm text-white hover:bg-violet-700">
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-sm text-slate-500 hover:underline"
              >
                Cancel
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
