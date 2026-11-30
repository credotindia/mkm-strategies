"use client";

import { useEffect, useRef } from "react";

const pinnedQuery =
  "(min-width: 48rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";

export function HomeCapabilitiesRail() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = ref.current?.closest<HTMLElement>(".home-capabilities");
    const panel = section?.querySelector<HTMLElement>(".home-capabilities-panel");
    const track = section?.querySelector<HTMLElement>(".home-capabilities-track");
    if (!section || !panel || !track) return;
    const cards = [...section.querySelectorAll<HTMLElement>(".home-capabilities-card")];
    const tabs = [...section.querySelectorAll<HTMLElement>(".home-capabilities-tab")];
    const pinned = matchMedia(pinnedQuery);
    let current = -1;

    const travel = () => section.offsetHeight - panel.offsetHeight;
    const update = () => {
      const length = travel();
      const progress = length > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / length)) : 0;
      const active = Math.round(progress * (cards.length - 1));
      if (active === current) return;
      current = active;
      cards.forEach((card, index) => card.toggleAttribute("data-on", index === active));
      tabs.forEach((tab, index) => tab.toggleAttribute("data-on", index === active));
    };
    const focus = (event: FocusEvent) => {
      const card = event.target instanceof HTMLElement ? event.target.closest<HTMLElement>(".home-capabilities-item") : null;
      if (!card || !pinned.matches || !section.hasAttribute("data-pin") || travel() <= 0 || !card.querySelector(":focus-visible")) return;
      const gutter = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const start = section.getBoundingClientRect().top + scrollY;
      scrollTo({ top: start + Math.min(travel(), Math.max(0, card.offsetLeft - gutter)), behavior: "instant" });
    };

    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    section.addEventListener("focusin", focus);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      section.removeEventListener("focusin", focus);
    };
  }, []);

  return <span ref={ref} hidden />;
}
