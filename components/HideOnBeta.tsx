"use client";

import { usePathname } from "next/navigation";

// These parlor pages render their own clean chrome instead of the legacy navbar/footer.
const CUSTOM_CHROME =
  /^\/(sv|how-to-play-pidro|regler|contact|kontakt|beta|new)(\/|$)/;

export default function HideOnBeta({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/" || CUSTOM_CHROME.test(pathname)) return null;
  return <>{children}</>;
}
