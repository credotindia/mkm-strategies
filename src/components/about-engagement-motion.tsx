"use client";

import { useEffect, useRef } from "react";

export function AboutEngagementMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = ref.current?.parentElement;
    if (!section || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = [...section.querySelectorAll<HTMLElement>(".about-engagement-step")];
    const inner = section.querySelector<HTMLElement>(".about-engagement-inner");
    const wide = matchMedia("(min-width: 48rem)");
    let stop = () => {};
    let pinned: boolean | null = null;

    const fits = () => {
      if (!inner) return false;
      const parts = [...inner.children];
      const style = getComputedStyle(inner);
      const content = parts.reduce((sum, part) => sum + part.getBoundingClientRect().height, 0);
      const spacing = parseFloat(style.rowGap) * (parts.length - 1) + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      return content + spacing <= innerHeight;
    };

    const pin = () => {
      section.dataset.pin = "";
      let target = 0;
      let current = 0;
      let frame = 0;
      const measure = () => {
        const rect = section.getBoundingClientRect();
        const travel = rect.height - innerHeight;
        target = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      };
      const paint = () => {
        section.style.setProperty("--p", current.toFixed(4));
        steps.forEach((step, index) => step.toggleAttribute("data-on", current >= index / steps.length + 0.02));
      };
      const tick = () => {
        current += (target - current) * 0.18;
        if (Math.abs(target - current) < 0.0005) current = target;
        paint();
        frame = current === target ? 0 : requestAnimationFrame(tick);
      };
      const update = () => {
        measure();
        if (!frame) frame = requestAnimationFrame(tick);
      };
      measure();
      current = target;
      paint();
      addEventListener("scroll", update, { passive: true });
      addEventListener("resize", update);
      return () => {
        removeEventListener("scroll", update);
        removeEventListener("resize", update);
        cancelAnimationFrame(frame);
        delete section.dataset.pin;
        section.style.removeProperty("--p");
        steps.forEach((step) => step.removeAttribute("data-on"));
      };
    };

    const reveal = () => {
      section.dataset.armed = "";
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.setAttribute("data-on", "");
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -20% 0px" },
      );
      steps.forEach((step) => observer.observe(step));
      return () => {
        observer.disconnect();
        delete section.dataset.armed;
        steps.forEach((step) => step.removeAttribute("data-on"));
      };
    };

    const apply = () => {
      const next = wide.matches && fits();
      if (next === pinned) return;
      pinned = next;
      stop();
      stop = next ? pin() : reveal();
    };

    apply();
    addEventListener("resize", apply);
    return () => {
      stop();
      removeEventListener("resize", apply);
    };
  }, []);

  return <span ref={ref} hidden />;
}
