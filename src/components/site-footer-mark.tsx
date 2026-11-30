"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import { LOCKUP } from "@/components/brand/logo-paths";

const ROWS = [
  { first: 0, last: 2, x: -0.5, y: -0.5, width: 103.29, height: 35.85, rise: 36.6 },
  { first: 3, last: 5, x: 113.47, y: 2.77, width: 46.53, height: 15.54, rise: 15.3 },
  { first: 6, last: 15, x: 113.47, y: 19.68, width: 99.72, height: 19.48, rise: 19.4 },
];

export function SiteFooterMark({ title }: { title: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const id = `site-footer-mark-${useId().replace(/[^\w-]/g, "")}`;

  useEffect(() => {
    const mark = ref.current;
    const social = mark?.closest(".site-footer-top")?.querySelector(".site-footer-social");
    if (!mark || !social) return;

    const observer = new ResizeObserver(([entry]) => {
      mark.style.setProperty("--footer-social-width", `${entry.contentRect.width}px`);
    });
    observer.observe(social);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mark = ref.current;
    if (!mark || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (mark.getBoundingClientRect().top < innerHeight) return;
    mark.dataset.armed = "";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        mark.dataset.in = "";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -2% 0px" },
    );
    observer.observe(mark);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${LOCKUP.width} ${LOCKUP.height}`}
      fill="currentColor"
      role="img"
      aria-label={title}
      className="site-footer-mark"
    >
      <defs>
        {ROWS.map((row, index) => (
          <clipPath key={row.first} id={`${id}-${index}`} clipPathUnits="userSpaceOnUse">
            <rect x={row.x} y={row.y} width={row.width} height={row.height} />
          </clipPath>
        ))}
      </defs>
      {ROWS.map((row, index) => (
        <g key={row.first} clipPath={`url(#${id}-${index})`} style={{ "--rise": `${row.rise}px` } as CSSProperties}>
          {LOCKUP.paths.slice(row.first, row.last + 1).map((d, offset) => (
            <path key={d} d={d} style={{ "--i": row.first + offset } as CSSProperties} />
          ))}
        </g>
      ))}
    </svg>
  );
}
