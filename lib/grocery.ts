import type { FamilyGroceryFile, GroceryWeekEntry } from "@/types/grocery";
import familyGroceryData from "@/data/family-grocery.json";

const FAMILY_GROCERY: FamilyGroceryFile =
  familyGroceryData as FamilyGroceryFile;

export function getFamilyGrocery(): FamilyGroceryFile {
  return FAMILY_GROCERY;
}

/**
 * Find the grocery entry where weekNumber is in weeks[].
 */
export function getGroceryForWeek(
  weekNumber: number
): GroceryWeekEntry | undefined {
  return FAMILY_GROCERY.weeks.find((entry) => entry.weeks.includes(weekNumber));
}

/**
 * Next week number; loops 8 → 1.
 */
export function getNextWeekNumber(currentWeek: number): number {
  const next = currentWeek + 1;
  return next > 8 ? 1 : next;
}
