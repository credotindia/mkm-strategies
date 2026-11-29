import type { CSSProperties } from "react";
import { HomeCapabilitiesRail } from "@/components/home-capabilities-rail";
import { TransitionLink } from "@/components/page-transition";
import { PinRange } from "@/components/pin-range";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { mainNav } from "@/config/navigation";
import "./home-capabilities.css";

const extras: Record<string, { tab: string; keywords: string[] }> = {
  "/what-we-do/strategic-advisory": { tab: "Strategy", keywords: ["Strategic planning", "Market entry", "Business model"] },
  "/what-we-do/market-intelligence": { tab: "Intelligence", keywords: ["Market assessment", "Competitive intelligence", "Feasibility"] },
  "/what-we-do/buy-side-advisory": { tab: "Buy-Side", keywords: ["Target identification", "Diligence coordination", "Negotiation"] },
  "/what-we-do/sell-side-advisory": { tab: "Sell-Side", keywords: ["Sale readiness", "Positioning", "Buyer identification"] },
  "/what-we-do/investment-facilitation": { tab: "Opportunity", keywords: ["Opportunity brief", "Commercial context", "Counterparty evaluation"] },
  "/what-we-do/strategic-connections": { tab: "Connections", keywords: ["Party identification", "Introductions", "Follow-through"] },
  "/what-we-do/project-facilitation": { tab: "Execution", keywords: ["Execution planning", "Workstream coordination", "Issue resolution"] },
};

const services = (mainNav.find((item) => item.href === "/what-we-do")?.groups ?? []).flatMap((group) =>
  group.links.flatMap((link) => (extras[link.href] ? [{ ...link, ...extras[link.href] }] : [])),
);

const number = (index: number) => String(index + 1).padStart(2, "0");
const inkAt = (index: number) => Math.max(0, Math.min(0.84, index / Math.max(1, services.length - 1) - 0.08));
const slug = (href: string) => href.split("/").pop();

export function HomeCapabilities() {
  return (
    <div className="home-capabilities-wrap">
      <section
        aria-labelledby="home-capabilities-title"
        className="home-capabilities"
        data-scroll-sync=""
        style={{ "--n": services.length } as CSSProperties}
      >
        <PinRange />
        <HomeCapabilitiesRail />
        <div className="home-capabilities-panel">
          <div className="page-x">
            <SectionHeading
              id="home-capabilities-title"
              eyebrow="Our Capabilities"
              title={
                <>
                  <span className="block">Different Capabilities.</span> <span className="block">A Unified Outcome.</span>
                </>
              }
            />
          </div>
          <Reveal className="home-capabilities-reveal">
            <ul className="home-capabilities-track">
              {services.map((service, index) => (
                <li key={service.href} className="home-capabilities-item">
                  <TransitionLink
                    href={service.href}
                    className="home-capabilities-card"
                    data-reveal=""
                    aria-labelledby={`capability-${slug(service.href)}`}
                    aria-describedby={`capability-${slug(service.href)}-text`}
                    style={{ "--ink-at": inkAt(index) } as CSSProperties}
                  >
                    <span className="home-capabilities-top">
                      <span className="home-capabilities-number" aria-hidden="true">
                        {number(index)}
                      </span>
                      <span className="home-capabilities-keywords eyebrow">
                        {service.keywords.map((keyword) => (
                          <span key={keyword}>{keyword}</span>
                        ))}
                      </span>
                    </span>
                    <span className="home-capabilities-body">
                      <h3 id={`capability-${slug(service.href)}`} className="home-capabilities-name">
                        <span className="home-capabilities-dim" aria-hidden="true">
                          {service.label}
                        </span>
                        <span className="home-capabilities-fill">{service.label}</span>
                      </h3>
                      <span id={`capability-${slug(service.href)}-text`} className="home-capabilities-text">
                        {service.description}
                      </span>
                    </span>
                    <span className="home-capabilities-explore eyebrow" aria-hidden="true">
                      Explore
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                    <span className="home-capabilities-numeral" aria-hidden="true">
                      <span className="home-capabilities-dim">{number(index)}</span>
                      <span className="home-capabilities-fill">{number(index)}</span>
                    </span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="home-capabilities-tabs page-x" aria-hidden="true">
            <span className="home-capabilities-bar">
              <span className="home-capabilities-progress" />
            </span>
            <ol className="eyebrow">
              {services.map((service, index) => (
                <li key={service.href} className="home-capabilities-tab">
                  <span>{number(index)}</span>
                  <span className="home-capabilities-tab-label">{service.tab}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
