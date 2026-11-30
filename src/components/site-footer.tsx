import { cacheLife } from "next/cache";
import { TransitionLink } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { SiteFooterMark } from "@/components/site-footer-mark";
import { exploreLinks, mainNav, type NavLink } from "@/config/navigation";
import { site } from "@/config/site";
import { UAE_OUTLINE } from "@/content/uae-map";
import "./site-footer.css";

async function copyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linksOf = (label: string): NavLink[] =>
  mainNav.find((item) => item.label === label)?.groups.flatMap((group) => group.links) ?? [];

const columns = [
  { heading: "Who We Help", links: linksOf("Who We Help") },
  { heading: "Explore", links: exploreLinks },
  { heading: "What We Do", links: linksOf("What We Do") },
];

const contacts = [
  { label: site.contact.email, href: `mailto:${site.contact.email}` },
  { label: site.contact.phone.display, href: site.contact.phone.href },
];

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function Arrow() {
  return (
    <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" aria-hidden="true" className="site-footer-arrow">
      <path d="M1 9 9 1M2.5 1H9v6.5" />
    </svg>
  );
}

export async function SiteFooter() {
  const year = await copyrightYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-top">
        <div className="site-footer-contact">
          {contacts.map((contact) => (
            <a key={contact.href} href={contact.href} className="site-footer-big">
              <span className="site-footer-link">{contact.label}</span>
            </a>
          ))}
          <p className="site-footer-about">{site.description} {site.experience}</p>
          <ul className="site-footer-social eyebrow">
            {site.social.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="site-footer-social-link" {...external(link.href)}>
                  {link.label}
                  {link.href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer-cols">
          {columns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="eyebrow">{column.heading}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <TransitionLink href={link.href} className="site-footer-link">
                      {link.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="eyebrow">Visit</h2>
            <address>
              {site.offices.map((office) => (
                <p key={office.label}>
                  <span className="site-footer-office">{office.label}</span>
                  {office.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </p>
              ))}
            </address>
          </div>
        </div>

        <SiteFooterMark title={site.name} />
      </div>

      <Reveal className="site-footer-base eyebrow">
        <div className="site-footer-seal" data-reveal aria-hidden="true">
          <span className="site-footer-seal-rule" />
          <span className="site-footer-seal-map">
            <svg viewBox="0 0 1000 796">
              <path d={UAE_OUTLINE} pathLength={1} />
            </svg>
            <span className="site-footer-seal-ping" />
            <span className="site-footer-seal-pin" />
          </span>
          <span className="site-footer-seal-rule" />
        </div>
        <p>
          © {year} {site.legalName}. All rights reserved.
        </p>
      </Reveal>
    </footer>
  );
}
