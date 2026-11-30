"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type TransitionEvent } from "react";
import { flushSync } from "react-dom";
import { ArrowButton } from "@/components/arrow-link";

type Testimonial = { quote: string; name: string; role: string };
type Deck = { current: number; index: number; slots: number[] };
type Gesture = { id: number; x: number; y: number; time: number; active: boolean; base: number };

const interval = 6000;

const wrap = (deck: Deck, dir: number) => (deck.current + dir + deck.slots.length) % deck.slots.length;

const stage = (deck: Deck, dir: number): Deck => {
  const next = wrap(deck, dir);
  const slot = deck.index + dir;
  return deck.slots[next] === slot
    ? deck
    : { ...deck, slots: deck.slots.map((value, slide) => (slide === next ? slot : value)) };
};

const step = (deck: Deck, dir: number): Deck => ({ ...stage(deck, dir), current: wrap(deck, dir), index: deck.index + dir });

export function HomeTestimonialsSlider({ items }: { items: readonly Testimonial[] }) {
  const slides = items.length > 1 && items.length < 4 ? [...items, ...items] : items;
  const many = slides.length > 1;
  const [deck, setDeck] = useState<Deck>(() => ({ current: 0, index: 0, slots: slides.map((_, slide) => slide) }));
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!many || !auto || hover || !visible || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setDeck((value) => step(value, 1));
    }, interval);
    return () => clearInterval(timer);
  }, [many, auto, hover, visible]);

  const move = (dir: number) => {
    setAuto(false);
    setDeck((value) => step(value, dir));
  };

  const settle = (event: TransitionEvent<HTMLDivElement>) => {
    const node = event.currentTarget;
    if (event.target !== node) return;
    node.dataset.still = "";
    flushSync(() =>
      setDeck((value) =>
        value.index === 0 ? value : { ...value, index: 0, slots: value.slots.map((slot) => slot - value.index) },
      ),
    );
    node.getBoundingClientRect();
    if (!gesture.current?.active) delete node.dataset.still;
  };

  const hold = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.repeat) event.preventDefault();
  };

  const release = (event: PointerEvent<HTMLDivElement>) => {
    const touch = gesture.current;
    const node = track.current;
    if (!touch || event.pointerId !== touch.id) return;
    gesture.current = null;
    if (!touch.active || !node) return;
    const dx = event.clientX - touch.x;
    const flick = event.timeStamp - touch.time < 250 && Math.abs(dx) > 20;
    if (event.type === "pointerup" && (flick || Math.abs(dx) > Math.min(80, node.offsetWidth / 5))) {
      setDeck((value) => step(value, dx < 0 ? 1 : -1));
    }
    delete node.dataset.still;
    node.style.removeProperty("--drag");
  };

  const press = (event: PointerEvent<HTMLDivElement>) => {
    if (!many || event.button !== 0 || gesture.current?.active) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, active: false, base: 0 };
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const touch = gesture.current;
    const node = track.current;
    if (!touch || !node || event.pointerId !== touch.id) return;
    if (!(event.buttons & 1)) {
      release(event);
      return;
    }
    const dx = event.clientX - touch.x;
    if (!touch.active) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(event.clientY - touch.y)) return;
      touch.active = true;
      event.currentTarget.setPointerCapture(touch.id);
      const before = node.getBoundingClientRect().left;
      node.dataset.still = "";
      touch.base = before - node.getBoundingClientRect().left;
      setAuto(false);
    }
    node.style.setProperty("--drag", `${dx + touch.base}px`);
    setDeck((value) => stage(value, dx < 0 ? 1 : -1));
  };

  return (
    <div
      ref={root}
      className="home-testimonials-slider"
      role="group"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setAuto(false)}
    >
      <div
        className="home-testimonials-viewport"
        onPointerDown={press}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <div
          ref={track}
          className="home-testimonials-track"
          aria-live={auto ? "off" : "polite"}
          style={{ "--index": deck.index } as CSSProperties}
          onTransitionEnd={settle}
        >
          {slides.map((item, slide) => (
            <figure
              key={slide}
              className="home-testimonials-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${(slide % items.length) + 1} of ${items.length}`}
              inert={slide !== deck.current}
              style={{ "--slot": deck.slots[slide] } as CSSProperties}
            >
              <svg className="home-testimonials-mark" viewBox="0 0 88 56" aria-hidden="true">
                <path d="M.5.5h18v24h17v31h-35zM52.5.5h18v24h17v31h-35z" />
              </svg>
              <blockquote className="home-testimonials-text">
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="home-testimonials-meta">
                <span className="home-testimonials-name">{item.name}</span>
                <span className="home-testimonials-role eyebrow">{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      {many && (
        <div className="home-testimonials-nav">
          <ArrowButton direction="prev" variant="light" aria-label="Previous testimonial" onClick={() => move(-1)} onKeyDown={hold} />
          <ArrowButton direction="next" variant="light" aria-label="Next testimonial" onClick={() => move(1)} onKeyDown={hold} />
        </div>
      )}
    </div>
  );
}
