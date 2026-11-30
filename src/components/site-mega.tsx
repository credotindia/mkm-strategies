"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLink } from "@/components/arrow-link";
import { TransitionLink } from "@/components/page-transition";
import type { NavGroup, NavLink } from "@/config/navigation";
import "./site-mega.css";

type SiteMegaProps = {
  label: string;
  intro: string;
  more: NavLink;
  groups: NavGroup[];
  shortcuts?: NavGroup;
  shots: (string | StaticImageData)[];
  social: readonly NavLink[];
  email: string;
  phone: { display: string; href: string };
};

const number = (index: number) => String(index + 1).padStart(2, "0");

function Arrow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      <path d="M1 9 9 1M2.5 1H9v6.5" />
    </svg>
  );
}

export function SiteMega({ label, intro, more, groups, shortcuts, shots, social, email, phone }: SiteMegaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const links = groups.flatMap((group) => group.links);
  const current = links[active] ?? links[0];
  const shot = shots.length === links.length ? active : 0;

  useEffect(() => {
    const item = ref.current?.parentElement;
    if (!item) return;
    const open = () => {
      setSeen(true);
      setActive(0);
    };
    const reset = () => delete item.dataset.shut;
    const inside = (event: FocusEvent) => event.relatedTarget instanceof Node && item.contains(event.relatedTarget);
    const focusIn = (event: FocusEvent) => {
      if (!inside(event)) open();
    };
    const focusOut = (event: FocusEvent) => {
      if (!inside(event)) reset();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      item.dataset.shut = "";
      item.querySelector<HTMLElement>(".site-nav-link")?.focus();
    };
    item.addEventListener("pointerenter", open);
    item.addEventListener("pointerleave", reset);
    item.addEventListener("focusin", focusIn);
    item.addEventListener("focusout", focusOut);
    item.addEventListener("keydown", key);
    return () => {
      item.removeEventListener("pointerenter", open);
      item.removeEventListener("pointerleave", reset);
      item.removeEventListener("focusin", focusIn);
      item.removeEventListener("focusout", focusOut);
      item.removeEventListener("keydown", key);
    };
  }, []);

  return (
    <div ref={ref} className="site-mega">
      <div className="page-x">
        <div className="site-mega-body">
          <div className="site-mega-main">
            {groups.map((group) => (
              <div key={group.heading} className="site-mega-group">
                <p className="site-mega-eyebrow eyebrow">{group.heading}</p>
                <ul className="site-mega-list">
                  {group.links.map((link) => {
                    const index = links.indexOf(link);
                    return (
                      <li key={link.href} style={{ "--i": index } as CSSProperties}>
                        <TransitionLink
                          href={link.href}
                          className="site-mega-link"
                          data-on={index === active ? "" : undefined}
                          onPointerEnter={() => setActive(index)}
                          onFocus={() => setActive(index)}
                        >
                          {link.label}
                          <sup>{number(index)}</sup>
                        </TransitionLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="site-mega-side">
            <p className="site-mega-eyebrow eyebrow">{label}</p>
            <p className="site-mega-intro">{intro}</p>
            {shortcuts && (
              <div className="site-mega-shortcuts">
                <p className="site-mega-eyebrow eyebrow">{shortcuts.heading}</p>
                <ul>
                  {shortcuts.links.map((link) => (
                    <li key={link.label}>
                      <TransitionLink href={link.href} className="site-mega-shortcut">
                        {link.label}
                        <Arrow className="site-mega-shortcut-arrow" />
                      </TransitionLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <ArrowLink href={more.href} className="site-mega-more">
              {more.label}
            </ArrowLink>
          </div>
          <TransitionLink href={current.href} className="site-mega-preview" tabIndex={-1} aria-hidden="true">
            {seen &&
              shots.map((src, index) => (
                <Image
                  key={index}
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 80rem) 32vw, 1px"
                  quality={85}
                  className="site-mega-photo"
                  data-on={index === shot ? "" : undefined}
                />
              ))}
            <span className="site-mega-caption">
              <span className="site-mega-caption-title">{current.label}</span>
              {current.description && <span className="site-mega-caption-text">{current.description}</span>}
            </span>
          </TransitionLink>
        </div>
        <div className="site-mega-foot">
          <div className="site-mega-row">
            <span className="site-mega-eyebrow eyebrow">Follow MKM</span>
            <ul className="site-mega-social">
              {social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="site-mega-social-link eyebrow"
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {link.label}
                    <Arrow className="site-mega-social-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-mega-row site-mega-contact">
            <a href={`mailto:${email}`} className="site-mega-social-link eyebrow">
              {email}
            </a>
            <a href={phone.href} className="site-mega-social-link eyebrow">
              {phone.display}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
