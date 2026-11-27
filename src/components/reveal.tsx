"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (root.getBoundingClientRect().top < innerHeight) return;

    let top = Number.NaN;
    let line = -1;
    for (const word of root.querySelectorAll<HTMLElement>("[data-word]")) {
      if (word.offsetTop !== top) {
        top = word.offsetTop;
        line += 1;
      }
      word.style.setProperty("--line", String(line));
    }

    root.classList.add("is-armed");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 },
    );
    root.querySelectorAll("[data-reveal]").forEach((part) => observer.observe(part));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
