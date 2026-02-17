"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { PROFILE_SLUGS, type ProfileSlug } from "@/lib/profiles";

const STORAGE_KEY = "active_profile";

function readStored(): ProfileSlug {
  if (typeof window === "undefined") return PROFILE_SLUGS[0];
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v && PROFILE_SLUGS.includes(v as ProfileSlug)) return v as ProfileSlug;
  } catch {
    // ignore
  }
  return PROFILE_SLUGS[0];
}

type ProfileContextValue = {
  activeSlug: ProfileSlug;
  setActiveSlug: (slug: ProfileSlug) => void;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [activeSlug, setState] = useState<ProfileSlug>(PROFILE_SLUGS[0]);

  useEffect(() => {
    setState(readStored());
  }, []);

  const setActiveSlug = useCallback((slug: ProfileSlug) => {
    setState(slug);
    try {
      localStorage.setItem(STORAGE_KEY, slug);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo(
    () => ({ activeSlug, setActiveSlug }),
    [activeSlug, setActiveSlug]
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useActiveProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useActiveProfile must be used within ProfileProvider");
  return ctx;
}
