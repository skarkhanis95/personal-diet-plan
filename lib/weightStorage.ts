import type { WeightEntry } from "@/types/diet";

const KEY_PREFIX = "weight_logs_";

function storageKey(profileName: string): string {
  return KEY_PREFIX + profileName.replace(/\s+/g, "_");
}

function safeGetItem(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

export function getWeightLog(profileName: string): WeightEntry[] {
  const raw = safeGetItem(storageKey(profileName));
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw) as WeightEntry[];
    if (!Array.isArray(arr)) return [];
    return arr.sort((a, b) => a.date.localeCompare(b.date));
  } catch {
    return [];
  }
}

export function addWeightEntry(
  profileName: string,
  date: string,
  value: number
): WeightEntry[] {
  const log = getWeightLog(profileName);
  const existing = log.findIndex((e) => e.date === date);
  const entry: WeightEntry = { date, value };
  let next: WeightEntry[];
  if (existing >= 0) {
    next = [...log];
    next[existing] = entry;
  } else {
    next = [...log, entry].sort((a, b) => a.date.localeCompare(b.date));
  }
  safeSetItem(storageKey(profileName), JSON.stringify(next));
  return next;
}

export function updateLastEntry(
  profileName: string,
  value: number
): WeightEntry[] {
  const log = getWeightLog(profileName);
  if (log.length === 0) return log;
  const last = log[log.length - 1];
  return addWeightEntry(profileName, last.date, value);
}

export function getLastWeight(profileName: string): number | null {
  const log = getWeightLog(profileName);
  if (log.length === 0) return null;
  return log[log.length - 1].value;
}
