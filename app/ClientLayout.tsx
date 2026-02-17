"use client";

import { ProfileProvider, useActiveProfile } from "./ProfileProvider";
import { Navbar } from "@/components/Navbar";

function LayoutNav() {
  const { activeSlug, setActiveSlug } = useActiveProfile();
  return <Navbar activeSlug={activeSlug} onSwitch={setActiveSlug} />;
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProfileProvider>
      <LayoutNav />
      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 min-h-[calc(100vh-3.5rem)]">{children}</main>
    </ProfileProvider>
  );
}
