import type { FamilyPlan } from "@/types/diet";

const TOTAL_WEEKS = 8;

/**
 * Compute 1-based week number from start date to today.
 * Loops after week TOTAL_WEEKS (e.g. week 9 -> 1).
 */
export function getCurrentWeek(startDateStr: string): number {
  const start = new Date(startDateStr);
  const today = new Date();
  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  const diffMs = today.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000));
  const week = Math.floor(diffDays / 7) + 1;
  const wrapped = ((week - 1) % TOTAL_WEEKS) + 1;
  return wrapped >= 1 ? wrapped : TOTAL_WEEKS;
}

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export function getTodayDayName(): string {
  return DAY_NAMES[new Date().getDay()];
}

/**
 * Next day name; Sunday → Monday.
 */
export function getNextDayName(dayName: string): string {
  const i = DAY_NAMES.indexOf(dayName as (typeof DAY_NAMES)[number]);
  const next = i < 0 ? 0 : (i + 1) % DAY_NAMES.length;
  return DAY_NAMES[next];
}

export function getPlanForWeek(
  plans: FamilyPlan[],
  week: number
): FamilyPlan | undefined {
  return plans.find((p) => p.weeks.includes(week));
}

export interface WeekContext {
  currentWeek: number;
  planForWeek: FamilyPlan | undefined;
  todayDayName: string;
}

export function getWeekContext(
  startDate: string,
  plans: FamilyPlan[]
): WeekContext {
  const currentWeek = getCurrentWeek(startDate);
  const planForWeek = getPlanForWeek(plans, currentWeek);
  const todayDayName = getTodayDayName();
  return { currentWeek, planForWeek, todayDayName };
}
