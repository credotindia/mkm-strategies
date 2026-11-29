"use client";

import { useEffect, useRef, type ReactNode } from "react";

const tickerQuery = "(min-width: 87.5rem) and (prefers-reduced-motion: no-preference)";
const wordEasing =
  "linear(0, 0.079 5%, 0.236 10%, 0.403 15%, 0.551 20%, 0.671 25%, 0.764 30%, 0.833 35%, 0.883 40%, 0.919 45%, 0.944 50%, 0.962 55%, 0.974 60%, 0.983 65%, 0.988 70%, 0.992 75%, 0.995 80%, 0.997 85%, 0.998 90%, 0.998 95%, 1)";

function setArrows(scroller: HTMLElement | null, [prev, next]: (HTMLElement | null)[], left?: number) {
  if (!scroller) return;
  const position = left ?? scroller.scrollLeft;
  const max = scroller.scrollWidth - scroller.clientWidth;
  prev?.toggleAttribute("data-hidden", position <= 1);
  next?.toggleAttribute("data-hidden", position >= max - 1);
}

export function HomeServicesRow({ label, children }: { label: string; children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const pill = useRef<HTMLDivElement>(null);

  const arrows = (left?: number) => setArrows(viewport.current, [prev.current, next.current], left);

  useEffect(() => {
    const scroller = viewport.current;
    const tag = pill.current;
    if (!scroller || !tag) return;
    const ticker = matchMedia(tickerQuery);
    const hover = matchMedia("(any-hover: hover)");
    const words = [...tag.children] as HTMLElement[];

    let pointerX = 0;
    let pointerY = 0;
    let x = 0;
    let y = 0;
    let vx = 0;
    let vy = 0;
    let last = 0;
    let frame = 0;
    let card: Element | null = null;

    const show = (target: Element | null) => {
      if (target === card) return;
      card = target;
      if (!card) {
        delete tag.dataset.on;
        return;
      }
      tag.dataset.on = "";
      words.forEach((word, index) =>
        word.animate(
          [
            { opacity: 0.001, filter: "blur(10px)", translate: "0 10px" },
            { opacity: 1, filter: "blur(0)", translate: "0 0" },
          ],
          { duration: 400, delay: index * 50, easing: wordEasing, fill: "backwards" },
        ),
      );
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      show(document.elementFromPoint(pointerX, pointerY)?.closest(".home-services-card") ?? null);
      const targetX = pointerX + 10;
      const targetY = pointerY + 10;
      if (!card) {
        x = targetX;
        y = targetY;
        vx = 0;
        vy = 0;
      } else {
        for (let step = 0; step < 4; step += 1) {
          const h = dt / 4;
          vx += (-500 * (x - targetX) - 60 * vx) * h;
          vy += (-500 * (y - targetY) - 60 * vy) * h;
          x += vx * h;
          y += vy * h;
        }
      }
      tag.style.translate = `${x}px ${y}px`;
      frame = requestAnimationFrame(tick);
    };

    const enter = (event: PointerEvent) => {
      if (!ticker.matches) return;
      scroller.firstElementChild?.getAnimations()[0]?.updatePlaybackRate(0.5);
      if (!hover.matches || event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      last = 0;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    };
    const leave = () => {
      scroller.firstElementChild?.getAnimations()[0]?.updatePlaybackRate(1);
      cancelAnimationFrame(frame);
      show(null);
    };
    const update = () => setArrows(scroller, [prev.current, next.current]);

    update();
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    scroller.addEventListener("scroll", update, { passive: true });
    scroller.addEventListener("pointerenter", enter);
    scroller.addEventListener("pointermove", move);
    scroller.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scroller.removeEventListener("scroll", update);
      scroller.removeEventListener("pointerenter", enter);
      scroller.removeEventListener("pointermove", move);
      scroller.removeEventListener("pointerleave", leave);
    };
  }, []);

  const page = (direction: number) => {
    const scroller = viewport.current;
    if (!scroller) return;
    const items = scroller.querySelectorAll(".home-services-item:not(.is-clone)").length;
    const max = scroller.scrollWidth - scroller.clientWidth;
    let pages = Math.ceil(scroller.scrollWidth / scroller.clientWidth);
    if (pages / items > 0.65) pages = items;
    const size = pages > 1 ? max / (pages - 1) : max;
    const left = Math.min(max, Math.max(0, (Math.round(scroller.scrollLeft / size) + direction) * size));
    arrows(left);
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <div className="home-services-row">
      <div ref={viewport} className="home-services-viewport">
        {children}
      </div>
      <button ref={prev} type="button" className="home-services-arrow is-prev" aria-label="Previous services" onClick={() => page(-1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 3 5 8l5 5" />
        </svg>
      </button>
      <button ref={next} type="button" className="home-services-arrow is-next" aria-label="Next services" onClick={() => page(1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 3 5 5-5 5" />
        </svg>
      </button>
      <div ref={pill} className="home-services-pill" aria-hidden="true">
        {label.split(" ").map((word) => (
          <span key={word}>{word}</span>
        ))}
      </div>
    </div>
  );
}
