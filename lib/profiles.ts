import type { FamilyPlanFile, Profile, ProfileId } from "@/types/diet";
import familyPlanData from "@/data/family-plan.json";

export const PROFILE_SLUGS = ["husband", "wife"] as const;
export type ProfileSlug = (typeof PROFILE_SLUGS)[number];

const FAMILY_PLAN: FamilyPlanFile = familyPlanData as FamilyPlanFile;

export function getFamilyPlan(): FamilyPlanFile {
  return FAMILY_PLAN;
}

export function getDisplayName(slug: ProfileSlug): string {
  switch (slug) {
    case "husband":
      return "Husband";
    case "wife":
      return "Wife";
    default:
      return slug;
  }
}

export function getProfileForSlug(slug: ProfileSlug): Profile {
  const raw = FAMILY_PLAN.profiles[slug as ProfileId];
  if (!raw) {
    throw new Error(`Unknown profile: ${slug}`);
  }

  return {
    id: slug as ProfileId,
    name: getDisplayName(slug),
    startWeight: raw.startWeight,
    targetWeight: raw.targetWeight,
    startDate: FAMILY_PLAN.meta.startDate,
    allergies: raw.allergies,
    notes: raw.notes,
  };
}
