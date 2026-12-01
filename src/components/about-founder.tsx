import Image from "next/image";
import signing from "@/assets/about-founder-signing.avif";
import portrait from "@/assets/about-founder.avif";
import { TransitionLink } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { founder } from "@/content/company";
import "./about-founder.css";

const desktop = "(min-width: 64rem) calc((100vw - 208px) / 3)";

export function AboutFounder() {
  return (
    <section aria-labelledby="about-founder-name" className="about-founder page-x">
      <Reveal className="about-founder-inner">
        <div className="about-founder-media">
          <Image
            src={portrait}
            alt={`Portrait of ${founder.name}`}
            fill
            sizes={`${desktop}, (min-width: 48rem) calc((100vw - 73px) / 2), calc(100vw - 48px)`}
            quality={85}
          />
        </div>
        <div className="about-founder-body">
          <blockquote className="about-founder-quote" data-reveal>
            <p>“{founder.quote}”</p>
          </blockquote>
          <div className="about-founder-foot">
            <p className="about-founder-meta" data-reveal>
              <span id="about-founder-name" className="about-founder-name">
                {founder.name}
              </span>
              <span className="about-founder-role">{founder.title}</span>
            </p>
            <TransitionLink href="/what-we-do" className="about-founder-link eyebrow" data-reveal>
              Explore<span className="sr-only"> what we do</span>
              <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" aria-hidden="true" className="about-founder-arrow">
                <path d="M1 9 9 1M2.5 1H9v6.5" />
              </svg>
            </TransitionLink>
          </div>
        </div>
        <div className="about-founder-media is-detail" aria-hidden="true">
          <Image src={signing} alt="" fill sizes={`${desktop}, 50vw`} quality={85} />
        </div>
      </Reveal>
    </section>
  );
}
