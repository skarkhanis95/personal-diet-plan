export type ProfileId = "husband" | "wife";

export interface Profile {
  id: ProfileId;
  name: string;
  startWeight: number;
  targetWeight: number;
  startDate: string; // YYYY-MM-DD
  allergies?: string[];
  notes?: string;
}

/**
 * Base/override meal details for a given person.
 * For base, `title` is required. For overrides, it can be omitted if only
 * providing modifiers like `add`, `portion`, `swap`, or `reduce`.
 */
export interface MealDetails {
  title?: string;
  description?: string;
  calories?: number;
  protein?: number;
  add?: string;
  portion?: string;
  swap?: string;
  reduce?: string;
}

/**
 * One logical meal: a shared base plus optional per-profile overrides.
 */
export interface FamilyMeal {
  base: MealDetails;
  overrides?: Partial<Record<ProfileId, MealDetails>>;
}

/** One day: meal key -> family meal */
export type FamilyDayPlan = Record<string, FamilyMeal>;

export interface FamilyPlan {
  plan_id: string;
  weeks: number[];
  focus: string;
  days: Record<string, FamilyDayPlan>; // Monday .. Sunday
}

export interface FamilyMeta {
  startDate: string;
  totalWeeks: number;
  // Future fields allowed
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface FamilyPlanFile {
  profiles: Record<
    ProfileId,
    {
      startWeight: number;
      targetWeight: number;
      allergies?: string[];
      notes?: string;
    }
  >;
  meta: FamilyMeta;
  plans: FamilyPlan[];
}

export interface WeightEntry {
  date: string; // YYYY-MM-DD
  value: number;
}
