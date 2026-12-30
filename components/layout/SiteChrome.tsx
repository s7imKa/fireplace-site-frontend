"use client";

import { usePathname } from "next/navigation";

/** Хедер, футер і кнопка «вгору» — лише на публічному сайті, в адмінці їх немає */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return usePathname()?.startsWith("/admin") ? null : children;
}
