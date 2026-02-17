"use client";

import { useActiveProfile } from "../ProfileProvider";
import { loadPlan } from "@/lib/loadPlan";
import {
  getWeightLog,
  addWeightEntry,
  updateLastEntry,
  getLastWeight,
} from "@/lib/weightStorage";
import { WeightForm } from "@/components/WeightForm";
import { WeightChart } from "@/components/WeightChart";
import { useCallback, useEffect, useState } from "react";

export default function ProgressPage() {
  const { activeSlug } = useActiveProfile();
  const loaded = loadPlan(activeSlug);
  const { profile } = loaded;

  const [log, setLog] = useState<ReturnType<typeof getWeightLog>>([]);

  const refreshLog = useCallback(() => {
    setLog(getWeightLog(profile.name));
  }, [profile.name]);

  useEffect(() => {
    refreshLog();
  }, [refreshLog]);

  const lastEntry = log.length > 0 ? log[log.length - 1] : null;
  const lastWeight = getLastWeight(profile.name);
  const startWeight = profile.startWeight;
  const targetWeight = profile.targetWeight;
  const totalLoss =
    lastWeight != null ? startWeight - lastWeight : null;
  const progressPct =
    totalLoss != null && startWeight > targetWeight
      ? Math.min(
          100,
          (totalLoss / (startWeight - targetWeight)) * 100
        ).toFixed(1)
      : null;

  const handleAdd = (date: string, value: number) => {
    addWeightEntry(profile.name, date, value);
    refreshLog();
  };

  const handleEditLast = (value: number) => {
    updateLastEntry(profile.name, value);
    refreshLog();
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-violet-50 to-teal-50 dark:from-violet-950/30 dark:to-teal-950/20 border border-violet-100/80 dark:border-violet-800/50 p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          Weight progress
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {profile.name}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <WeightForm
          onAdd={handleAdd}
          onEditLast={handleEditLast}
          lastValue={lastEntry?.value ?? null}
          lastDate={lastEntry?.date ?? null}
        />

        <div className="rounded-xl border border-slate-200/80 dark:border-slate-600/50 bg-gradient-to-br from-teal-50/80 to-sky-50/80 dark:from-teal-950/20 dark:to-sky-950/20 p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-3">
            Summary
          </h2>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <dt className="text-slate-500 dark:text-slate-400">Start</dt>
            <dd className="font-medium text-slate-800 dark:text-slate-200">{startWeight} kg</dd>
            <dt className="text-slate-500 dark:text-slate-400">Target</dt>
            <dd className="font-medium text-slate-800 dark:text-slate-200">{targetWeight} kg</dd>
            <dt className="text-slate-500 dark:text-slate-400">Current</dt>
            <dd className="font-medium text-slate-800 dark:text-slate-200">
              {lastWeight != null ? `${lastWeight} kg` : "—"}
            </dd>
            <dt className="text-slate-500 dark:text-slate-400">Total loss</dt>
            <dd className="font-medium text-slate-800 dark:text-slate-200">
              {totalLoss != null ? `${totalLoss.toFixed(1)} kg` : "—"}
            </dd>
            <dt className="text-slate-500 dark:text-slate-400">Progress</dt>
            <dd className="font-medium text-slate-800 dark:text-slate-200">
              {progressPct != null ? `${progressPct}%` : "—"}
            </dd>
          </dl>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200/80 dark:border-slate-600/50 bg-white/80 dark:bg-slate-800/20 p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-3">
          Chart
        </h2>
        <WeightChart
          data={log}
          targetWeight={targetWeight}
          startWeight={startWeight}
        />
      </div>
    </div>
  );
}
