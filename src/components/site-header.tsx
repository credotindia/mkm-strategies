import type { StaticImageData } from "next/image";
import businessOwners from "@/assets/nav/business-owners.avif";
import buySideAdvisory from "@/assets/nav/buy-side-advisory.avif";
import buyers from "@/assets/nav/buyers.avif";
import education from "@/assets/nav/education.avif";
import entrepreneurs from "@/assets/nav/entrepreneurs.avif";
import investmentFacilitation from "@/assets/nav/investment-facilitation.avif";
import investors from "@/assets/nav/investors.avif";
import marketIntelligence from "@/assets/nav/market-intelligence.avif";
import projectFacilitation from "@/assets/nav/project-facilitation.avif";
import realEstate from "@/assets/nav/real-estate-infrastructure.avif";
import retailCommercial from "@/assets/nav/retail-commercial.avif";
import sellSideAdvisory from "@/assets/nav/sell-side-advisory.avif";
import strategicAdvisory from "@/assets/nav/strategic-advisory.avif";
import strategicConnections from "@/assets/nav/strategic-connections.avif";
import successStories from "@/assets/nav/success-stories.avif";
import technologyAi from "@/assets/nav/technology-ai.avif";
import { ArrowLink } from "@/components/arrow-link";
import { Logo } from "@/components/brand/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { TransitionLink } from "@/components/page-transition";
import { SiteHeaderScroll } from "@/components/site-header-scroll";
import { SiteMega } from "@/components/site-mega";
import { mainNav, primaryCta, type NavItem, type NavLink } from "@/config/navigation";
import { site } from "@/config/site";
import { sectors } from "@/content/company";
import "./site-header.css";

const photos: Record<string, StaticImageData> = {
  "/who-we-help/entrepreneurs": entrepreneurs,
  "/who-we-help/business-owners": businessOwners,
  "/who-we-help/buyers": buyers,
  "/who-we-help/investors": investors,
  "/what-we-do/strategic-advisory": strategicAdvisory,
  "/what-we-do/market-intelligence": marketIntelligence,
  "/what-we-do/buy-side-advisory": buySideAdvisory,
  "/what-we-do/sell-side-advisory": sellSideAdvisory,
  "/what-we-do/investment-facilitation": investmentFacilitation,
  "/what-we-do/strategic-connections": strategicConnections,
  "/what-we-do/project-facilitation": projectFacilitation,
  "/sectors/education": education,
  "/sectors/real-estate-infrastructure": realEstate,
  "/sectors/retail-commercial": retailCommercial,
  "/sectors/technology-ai": technologyAi,
  "/success-stories": successStories,
};

const describe = (link: NavLink): NavLink => ({
  ...link,
  description: link.description ?? sectors.find((sector) => link.href === `/sectors/${sector.slug}`)?.summary,
});

const shotsOf = (item: NavItem) => item.groups.flatMap((group) => group.links).flatMap((link) => (photos[link.href] ? [photos[link.href]] : []));

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-50 bg-paper text-navy data-scrolled:bg-paper/80 data-scrolled:backdrop-blur-lg data-scrolled:backdrop-saturate-[1.3]">
      <SiteHeaderScroll />
      <div className="page-x flex h-20 items-center justify-between gap-6 2xl:gap-8">
        <TransitionLink href="/">
          <Logo className="h-8 w-auto" />
        </TransitionLink>
        <nav aria-label="Main" className="hidden h-full xl:block">
          <ul className="flex h-full gap-4.5 min-[90rem]:gap-5 font-ui text-sm font-medium whitespace-nowrap 2xl:gap-8">
            {mainNav.map((item) => (
              <li key={item.href} className="site-nav-item">
                <TransitionLink href={item.href} className="site-nav-link">
                  {item.label}
                  {item.groups.length > 0 && (
                    <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-3">
                      <path d="m4 6 4 4 4-4" />
                    </svg>
                  )}
                </TransitionLink>
                {item.groups.length > 0 && (
                  <SiteMega
                    label={item.label}
                    intro={item.intro}
                    more={{ label: item.more ?? item.footerLink.label, href: item.href }}
                    groups={item.groups.map((group) => ({ ...group, links: group.links.map(describe) }))}
                    shortcuts={item.shortcuts}
                    shots={shotsOf(item)}
                    social={site.social}
                    email={site.contact.email}
                    phone={site.contact.phone}
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden xl:flex">
          <ArrowLink href={primaryCta.href} variant="solid">
            {primaryCta.label}
          </ArrowLink>
        </div>
        <button
          type="button"
          popoverTarget="mobile-menu"
          aria-label="Open menu"
          className="-mr-2.5 grid size-11 place-items-center xl:hidden"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <MobileMenu />
      </div>
    </header>
  );
}
