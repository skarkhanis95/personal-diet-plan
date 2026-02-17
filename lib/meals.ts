import type { FamilyMeal, MealDetails, ProfileId } from "@/types/diet";

export const PROFILE_IDS: ProfileId[] = ["husband", "wife"];

export function getProfileLabel(id: ProfileId): string {
  return id === "husband" ? "Husband" : "Wife";
}

function collectText(details?: MealDetails): string[] {
  if (!details) return [];
  const parts: string[] = [];
  if (details.description) parts.push(details.description);
  if (details.add) parts.push(`+ ${details.add}`);
  if (details.portion) parts.push(details.portion);
  if (details.swap) parts.push(details.swap);
  if (details.reduce) parts.push(details.reduce);
  return parts;
}

export function describeMealForProfile(
  meal: FamilyMeal,
  profile: ProfileId
): string {
  const base = meal.base;
  const override = meal.overrides?.[profile];
  const title = (override && override.title) || base.title || "";
  const extras = [...collectText(base), ...collectText(override)];
  if (!extras.length) return title;
  return `${title} (${extras.join(" · ")})`;
}

export function mealHasOverrides(meal: FamilyMeal): boolean {
  const ov = meal.overrides;
  if (!ov) return false;
  return Boolean(ov.husband || ov.wife);
}

