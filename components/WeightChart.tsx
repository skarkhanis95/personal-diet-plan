"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import type { WeightEntry } from "@/types/diet";

export function WeightChart({
  data,
  targetWeight,
  startWeight,
}: {
  data: WeightEntry[];
  targetWeight: number;
  startWeight: number;
}) {
  const chartData = data.map((e) => ({
    date: e.date,
    weight: e.value,
    displayDate: new Date(e.date).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    }),
  }));

  if (chartData.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-slate-200/80 dark:border-slate-600/50 bg-slate-50/80 dark:bg-slate-800/30 text-sm text-slate-500 dark:text-slate-400">
        Log some weights to see your progress
      </div>
    );
  }

  const allWeights = chartData.map((d) => d.weight);
  const yMin = Math.min(targetWeight - 2, ...allWeights);
  const yMax = Math.max(startWeight + 2, ...allWeights);

  return (
    <div className="h-64 w-full rounded-xl border border-slate-200/80 dark:border-slate-600/50 bg-white/80 dark:bg-slate-800/20 p-2">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-600" />
          <XAxis
            dataKey="displayDate"
            tick={{ fontSize: 11 }}
            className="text-slate-500 dark:text-slate-400"
          />
          <YAxis
            domain={[yMin, yMax]}
            tick={{ fontSize: 11 }}
            unit=" kg"
            className="text-slate-500 dark:text-slate-400"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--background)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
            }}
            labelFormatter={(_, payload) =>
              payload?.[0]?.payload?.date ?? ""
            }
            formatter={(value: number) => [`${value} kg`, "Weight"]}
          />
          <ReferenceLine
            y={targetWeight}
            stroke="var(--primary)"
            strokeDasharray="4 4"
            label={{ value: "Target", position: "right", fontSize: 10 }}
          />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="var(--primary)"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
