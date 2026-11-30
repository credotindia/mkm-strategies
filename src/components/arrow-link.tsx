import type { ComponentProps } from "react";
import { TransitionLink } from "@/components/page-transition";
import "./arrow-link.css";

type Variant = "outline" | "solid" | "light";
type ArrowLinkProps = ComponentProps<typeof TransitionLink> & { variant?: Variant };
type ArrowButtonProps = ComponentProps<"button"> & { direction: "prev" | "next"; variant?: Variant };

function Arrow({ className = "", flat = false }: { className?: string; flat?: boolean }) {
  return (
    <span className={`arrow-link-icon ${className}`}>
      {flat ? (
        <svg viewBox="0 0 11 11" fill="none" stroke="currentColor">
          <path d="M.5 5.5h10M6 1l4.5 4.5L6 10" />
        </svg>
      ) : (
        <svg viewBox="0 0 10 10" fill="none" stroke="currentColor">
          <path d="M1 9 9 1M2.5 1H9v6.5" />
        </svg>
      )}
    </span>
  );
}

export function ArrowLink({ variant = "outline", className = "", children, ...props }: ArrowLinkProps) {
  return (
    <TransitionLink {...props} className={`arrow-link arrow-link-${variant} ${className}`}>
      <span className="arrow-link-label">{children}</span>
      <span className="arrow-link-box" aria-hidden="true">
        <Arrow />
        <Arrow className="arrow-link-icon-in" />
      </span>
    </TransitionLink>
  );
}

export function ArrowButton({ direction, variant = "outline", className = "", ...props }: ArrowButtonProps) {
  return (
    <button type="button" {...props} className={`arrow-link arrow-link-${variant} arrow-link-step arrow-link-${direction} ${className}`}>
      <span className="arrow-link-box" aria-hidden="true">
        <Arrow flat />
        <Arrow flat className="arrow-link-icon-in" />
      </span>
    </button>
  );
}
