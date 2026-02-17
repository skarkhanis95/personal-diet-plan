"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE_SLUGS, getDisplayName, type ProfileSlug } from "@/lib/profiles";

const ACTIVE_CLASS =
  "text-violet-600 dark:text-violet-300 font-medium border-b-2 border-violet-400 dark:border-violet-400 rounded-t-md bg-violet-50/80 dark:bg-violet-950/40 px-2 py-2 -mb-px";
const INACTIVE_CLASS =
  "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-slate-800/50 rounded-t-md px-2 py-2 -mb-px transition-colors";

export function Navbar({
  activeSlug,
  onSwitch,
}: {
  activeSlug: ProfileSlug;
  onSwitch: (slug: ProfileSlug) => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-10 border-b border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-sm">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-1">
            <Link
              href="/"
              className={`text-sm ${pathname === "/" ? ACTIVE_CLASS : INACTIVE_CLASS}`}
            >
              Today
            </Link>
            <Link
              href="/week"
              className={`text-sm ${pathname === "/week" ? ACTIVE_CLASS : INACTIVE_CLASS}`}
            >
              Week
            </Link>
            <Link
              href="/progress"
              className={`text-sm ${pathname === "/progress" ? ACTIVE_CLASS : INACTIVE_CLASS}`}
            >
              Progress
            </Link>
            <Link
              href="/grocery"
              className={`text-sm ${pathname === "/grocery" ? ACTIVE_CLASS : INACTIVE_CLASS}`}
            >
              Weekly Grocery
            </Link>
          </div>
          <div className="flex items-center gap-2">
            {PROFILE_SLUGS.map((slug) => (
              <button
                key={slug}
                type="button"
                onClick={() => onSwitch(slug)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  activeSlug === slug
                    ? "bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-200 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:bg-violet-100/70 dark:hover:bg-slate-800"
                }`}
              >
                {getDisplayName(slug)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
