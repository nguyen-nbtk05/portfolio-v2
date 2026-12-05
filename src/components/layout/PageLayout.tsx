"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { unlocalizedPath } from "@/lib/i18n";

export default function PageLayout({ children, profile }: { children: ReactNode; profile: ReactNode }) {
  const showProfile = !unlocalizedPath(usePathname()).startsWith("/blogs/");

  return (
    <>
      {showProfile && (
        <aside className="hidden overflow-y-auto lg:sticky lg:top-0 lg:block lg:h-screen lg:w-[45%]">
          {profile}
        </aside>
      )}

      <main className="min-w-0 pb-10 sm:pb-20 lg:flex-1 lg:pb-0">{children}</main>
    </>
  );
}
