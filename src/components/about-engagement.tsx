import type { CSSProperties } from "react";
import { AboutEngagementMotion } from "@/components/about-engagement-motion";
import { ArrowLink } from "@/components/arrow-link";
import { LoopVideo } from "@/components/loop-video";
import { SectionHeading } from "@/components/section-heading";
import { primaryCta } from "@/config/navigation";
import { engagement, manifesto } from "@/content/company";
import "./about-engagement.css";

export function AboutEngagement() {
  return (
    <section aria-labelledby="about-engagement-title" className="about-engagement">
      <AboutEngagementMotion />
      <div className="about-engagement-stage">
        <div className="about-engagement-media" aria-hidden="true">
          <LoopVideo
            sources={[
              { src: "/videos/mkm-chess.mp4", type: 'video/mp4; codecs="hvc1"' },
              { src: "/videos/mkm-chess.webm", type: "video/webm" },
            ]}
            poster="/images/mkm-chess-poster.webp"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <span className="about-engagement-shade" aria-hidden="true" />
        <div className="about-engagement-inner page-x">
          <SectionHeading id="about-engagement-title" eyebrow={engagement.eyebrow} title={manifesto.heading} />
          <ol className="about-engagement-steps">
            {engagement.steps.map((step, index) => (
              <li key={step.title} className="about-engagement-step" style={{ "--i": index } as CSSProperties}>
                <span className="about-engagement-bar" aria-hidden="true">
                  <span className="about-engagement-fill" />
                </span>
                <span className="about-engagement-number eyebrow">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <ArrowLink href={primaryCta.href} variant="light" className="about-engagement-cta">
            {primaryCta.label}
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
