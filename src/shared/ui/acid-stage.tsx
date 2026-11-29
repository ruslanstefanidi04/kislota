"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export function AcidStage({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="acid-stage">
      {children}
    </div>
  );
}
