"use client";

import { useEffect } from "react";

export function ScrollSync() {
  useEffect(() => {
    if (!CSS.supports("animation-timeline: scroll()")) return;
    const root = document.documentElement;
    const targets = () => document.querySelectorAll<HTMLElement>("[data-scroll-sync]");
    let size = "";
    let step = 0;
    let frame = 0;
    let timers: number[] = [];
    const nudge = () => {
      step = (step + 1) % 10;
      for (const target of targets()) target.style.setProperty("--scroll-sync", `${step / 100}px`);
    };
    const resync = () => {
      nudge();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(nudge);
      });
      timers.forEach(clearTimeout);
      timers = [150, 500].map((delay) => window.setTimeout(nudge, delay));
    };
    const check = () => {
      const next = `${innerHeight} ${root.scrollHeight}`;
      if (next === size) return;
      size = next;
      resync();
    };
    const unlock = (event: AnimationEvent) => {
      if (event.animationName === "page-loader-lock") resync();
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(document.body);
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    visualViewport?.addEventListener("resize", check);
    root.addEventListener("animationend", unlock);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      observer.disconnect();
      removeEventListener("scroll", check);
      removeEventListener("resize", check);
      visualViewport?.removeEventListener("resize", check);
      root.removeEventListener("animationend", unlock);
      for (const target of targets()) target.style.removeProperty("--scroll-sync");
    };
  }, []);

  return null;
}
