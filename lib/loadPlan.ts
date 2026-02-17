import type { FamilyPlan, FamilyPlanFile, Profile } from "@/types/diet";
import { getFamilyPlan, getProfileForSlug, type ProfileSlug } from "./profiles";

export interface LoadedPlan {
  profile: Profile;
  meta: FamilyPlanFile["meta"];
  plans: FamilyPlan[];
  raw: FamilyPlanFile;
}

export function loadPlan(slug: ProfileSlug): LoadedPlan {
  const raw = getFamilyPlan();
  const profile = getProfileForSlug(slug);
  return {
    profile,
    meta: raw.meta,
    plans: raw.plans,
    raw,
  };
}
