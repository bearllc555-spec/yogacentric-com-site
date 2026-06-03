"use client";

import { usePathname } from "next/navigation";

/** Offset main content when the header is always visible (non-home pages). */
export function YogaCentricMain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <main id="main" className={isHome ? undefined : "pt-[5.5rem]"}>
      {children}
    </main>
  );
}
