"use client";

import { useEffect, useRef } from "react";
import { mountSky } from "@/lib/site/sky";

/** The animated skyline behind a page hero. Purely decorative; the hero's own gradient shows until it paints. */
export default function HeroSky() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    // Paint after first render work settles so the canvas never competes with LCP text.
    let stop: (() => void) | undefined;
    const id = requestIdleCallbackSafe(() => { stop = mountSky(cv); });
    return () => { cancelIdleSafe(id); stop?.(); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}

function requestIdleCallbackSafe(cb: () => void): number {
  if (typeof window.requestIdleCallback === "function") return window.requestIdleCallback(cb, { timeout: 600 });
  return window.setTimeout(cb, 1);
}
function cancelIdleSafe(id: number) {
  if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(id);
  else window.clearTimeout(id);
}
