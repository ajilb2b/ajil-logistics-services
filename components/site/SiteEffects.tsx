"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { initChrome, initPage, markNav } from "@/lib/site/effects";

/** Header, menus and scroll progress: set up once for the session. */
export function ChromeEffects() {
  const pathname = usePathname();
  useEffect(() => initChrome(), []);
  useEffect(() => { markNav(pathname); }, [pathname]);
  return null;
}

/** Per-page behaviour (carousels, rails, tabs, demos). Re-runs on every route change, after the new page is in the DOM. */
export function PageEffects({ rootId }: { rootId: string }) {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    return initPage(root);
  }, [pathname, rootId]);
  return null;
}
