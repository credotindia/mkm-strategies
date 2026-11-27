import { ArrowLink } from "@/components/arrow-link";
import { Logo } from "@/components/brand/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { TransitionLink } from "@/components/page-transition";
import { mainNav, primaryCta } from "@/config/navigation";
import "./site-header.css";

export function SiteHeader() {
  return (
    <header className="site-header border-b border-mist bg-paper text-navy">
      <div className="page-x flex h-20 items-center justify-between gap-8">
        <TransitionLink href="/">
          <Logo className="h-8 w-auto" />
        </TransitionLink>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex gap-5 font-ui text-sm font-medium whitespace-nowrap 2xl:gap-8">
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
                  <div className="site-nav-dropdown">
                    <ul aria-label={`${item.label} pages`} className="border border-mist bg-paper p-2 shadow-lg">
                      {item.groups.flatMap((group) => group.links).map((link) => (
                        <li key={link.href}>
                          <TransitionLink href={link.href} className="flex min-h-11 items-center px-3 py-2 text-sm whitespace-normal hover:bg-mist/60 focus-visible:bg-mist/60">
                            {link.label}
                          </TransitionLink>
                        </li>
                      ))}
                    </ul>
                  </div>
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
