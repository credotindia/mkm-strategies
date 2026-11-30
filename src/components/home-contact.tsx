import Image from "next/image";
import photo from "@/assets/home-contact.avif";
import { ArrowLink } from "@/components/arrow-link";
import { primaryCta } from "@/config/navigation";
import { site } from "@/config/site";
import "./home-contact.css";

const sizes =
  "(min-width: 82.1875rem) 100vw, (min-width: 64rem) 1315px, (min-width: 34rem) 1024px, (min-width: 28rem) calc(150vw + 10.625rem), (min-width: 25rem) calc(200vw - 3.375rem), 50rem";

export function HomeContact() {
  return (
    <section aria-labelledby="home-contact-title" className="home-contact">
      <div className="home-contact-media" aria-hidden="true">
        <Image src={photo} alt="" fill sizes={sizes} quality={85} />
      </div>
      <div className="home-contact-row">
        <div className="home-contact-panel">
          <h2 id="home-contact-title">{site.tagline}</h2>
          <div className="home-contact-action">
            <p>Have a decision, opportunity or project to move forward?</p>
            <ArrowLink href={primaryCta.href} variant="light">
              <span className="home-contact-cta-long">{primaryCta.label}</span>
              <span className="home-contact-cta-short">Get in touch</span>
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
