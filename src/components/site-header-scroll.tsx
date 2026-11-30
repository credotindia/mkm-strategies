"use client";

import { useEffect, useRef } from "react";

export function SiteHeaderScroll() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const header = ref.current?.closest("header");
    if (!header) return;
    const root = document.documentElement;
    let last = scrollY;
    let travel = 0;
    let away = false;
    let hovered = false;
    let focused = false;
    let frame = 0;

    const apply = () => root.toggleAttribute("data-header-hidden", away && !hovered && !focused);
    const update = () => {
      frame = 0;
      const y = Math.max(0, Math.min(scrollY, root.scrollHeight - innerHeight));
      const delta = y - last;
      last = y;
      header.toggleAttribute("data-scrolled", y > 0);
      if (y <= header.offsetHeight) {
        travel = 0;
        away = false;
      } else {
        travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
        if (travel > 10) away = true;
        else if (travel < -10) away = false;
      }
      apply();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const hover = (event: PointerEvent) => {
      hovered = event.type === "pointerenter" && event.pointerType === "mouse";
      apply();
    };
    const focusIn = () => {
      focused = true;
      apply();
    };
    const focusOut = (event: FocusEvent) => {
      focused = event.relatedTarget instanceof Node && header.contains(event.relatedTarget);
      apply();
    };
    const click = (event: MouseEvent) => {
      if (event.detail === 0) return;
      const target = event.target instanceof Element ? event.target.closest("a, button") : null;
      if (target instanceof HTMLElement) target.blur();
    };

    update();
    addEventListener("scroll", schedule, { passive: true });
    header.addEventListener("pointerenter", hover);
    header.addEventListener("pointerleave", hover);
    header.addEventListener("focusin", focusIn);
    header.addEventListener("focusout", focusOut);
    header.addEventListener("click", click);
    return () => {
      removeEventListener("scroll", schedule);
      header.removeEventListener("pointerenter", hover);
      header.removeEventListener("pointerleave", hover);
      header.removeEventListener("focusin", focusIn);
      header.removeEventListener("focusout", focusOut);
      header.removeEventListener("click", click);
      cancelAnimationFrame(frame);
      root.removeAttribute("data-header-hidden");
    };
  }, []);

  return <span ref={ref} hidden />;
}
