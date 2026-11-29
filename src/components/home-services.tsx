import Image, { type StaticImageData } from "next/image";
import buySideAdvisory from "@/assets/services/buy-side-advisory.jpg";
import investmentFacilitation from "@/assets/services/investment-facilitation.jpg";
import marketIntelligence from "@/assets/services/market-intelligence.jpg";
import projectFacilitation from "@/assets/services/project-facilitation.jpg";
import sellSideAdvisory from "@/assets/services/sell-side-advisory.jpg";
import strategicAdvisory from "@/assets/services/strategic-advisory.jpg";
import strategicConnections from "@/assets/services/strategic-connections.jpg";
import { HomeServicesRow } from "@/components/home-services-row";
import { TransitionLink } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { mainNav } from "@/config/navigation";
import "./home-services.css";

const extras: Record<string, { photo: StaticImageData; tag: string }> = {
  "/what-we-do/strategic-advisory": { photo: strategicAdvisory, tag: "Direction" },
  "/what-we-do/market-intelligence": { photo: marketIntelligence, tag: "Feasibility" },
  "/what-we-do/buy-side-advisory": { photo: buySideAdvisory, tag: "Acquisitions" },
  "/what-we-do/sell-side-advisory": { photo: sellSideAdvisory, tag: "Business sale" },
  "/what-we-do/investment-facilitation": { photo: investmentFacilitation, tag: "Capital" },
  "/what-we-do/strategic-connections": { photo: strategicConnections, tag: "Stakeholders" },
  "/what-we-do/project-facilitation": { photo: projectFacilitation, tag: "Coordination" },
};

const services = (mainNav.find((item) => item.href === "/what-we-do")?.groups ?? []).flatMap((group) =>
  group.links.flatMap((link) => (extras[link.href] ? [{ ...link, ...extras[link.href], group: group.heading }] : [])),
);

const sizes = "(max-width: 440px) calc(100vw - 20px), (max-width: 809px) 420px, 371px";

function Cards({ clone = false }: { clone?: boolean }) {
  return services.map((service) => (
    <li
      key={service.href}
      className={clone ? "home-services-item is-clone" : "home-services-item"}
      aria-hidden={clone || undefined}
    >
      <TransitionLink href={service.href} className="home-services-card" tabIndex={clone ? -1 : undefined}>
        <Image src={service.photo} alt="" fill sizes={sizes} quality={85} placeholder="blur" className="home-services-photo" />
        <span className="home-services-text">
          <h3>{service.label}</h3>
          <span className="home-services-description">{service.description}</span>
        </span>
        <span className="home-services-tags">
          <span>{service.group}</span>
          <span>{service.tag}</span>
        </span>
      </TransitionLink>
    </li>
  ));
}

export function HomeServices() {
  return (
    <section aria-labelledby="home-services-title" className="home-services">
      <div className="page-x">
        <SectionHeading id="home-services-title" eyebrow="What We Do" title="From Insight to Execution." center />
      </div>
      <HomeServicesRow label="Explore service">
        <ul className="home-services-track">
          <Cards />
          <Cards clone />
        </ul>
      </HomeServicesRow>
    </section>
  );
}
