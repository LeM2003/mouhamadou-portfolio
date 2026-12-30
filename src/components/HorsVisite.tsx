"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** La visite 3D gère elle-même son écran : ni rideau d'entrée, ni défilement lissé, ni curseur dessiné. */
export function HorsVisite({ children }: { children: ReactNode }) {
  return usePathname() === "/visite" ? null : <>{children}</>;
}
