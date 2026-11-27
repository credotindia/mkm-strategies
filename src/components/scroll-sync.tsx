"use client";

import { useEffect } from "react";

export function ScrollSync() {
  useEffect(() => {
    if (!CSS.supports("animation-timeline: scroll()")) return;
    const root = document.documentElement;
    let size = "";
    let flip = false;
    let timers: number[] = [];
    const nudge = () => {
      flip = !flip;
      root.style.setProperty("--scroll-sync", flip ? "0.1px" : "0px");
    };
    const check = () => {
      const next = `${innerHeight} ${root.scrollHeight}`;
      if (next === size) return;
      size = next;
      nudge();
      timers.forEach(clearTimeout);
      timers = [150, 500].map((delay) => window.setTimeout(nudge, delay));
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(document.body);
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    visualViewport?.addEventListener("resize", check);
    return () => {
      timers.forEach(clearTimeout);
      observer.disconnect();
      removeEventListener("scroll", check);
      removeEventListener("resize", check);
      visualViewport?.removeEventListener("resize", check);
      root.style.removeProperty("--scroll-sync");
    };
  }, []);

  return null;
}
