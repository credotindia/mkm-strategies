"use client";

import { useEffect, useRef } from "react";

export function PinRange() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = ref.current?.parentElement;
    if (!section || !CSS.supports("animation-timeline: scroll()")) return;
    const update = () => {
      section.style.setProperty("--pin-start", `${section.getBoundingClientRect().top + scrollY}px`);
      section.style.setProperty("--pin-length", `${section.offsetHeight}px`);
      section.dataset.pin = "";
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}
