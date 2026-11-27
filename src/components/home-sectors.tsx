import { Fragment } from "react";
import { TransitionLink } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { mainNav } from "@/config/navigation";
import { founder, sectors } from "@/content/company";
import "./home-sectors.css";

const links = mainNav.find((item) => item.href === "/sectors")?.groups.flatMap((group) => group.links) ?? [];
const cards = sectors.filter((sector) => links.some((link) => link.href === `/sectors/${sector.slug}`));

export function HomeSectors() {
  return (
    <section aria-labelledby="home-sectors-title" className="home-sectors page-x">
      <Reveal className="home-sectors-inner">
        <h2 id="home-sectors-title" className="home-sectors-statement" data-reveal>
          {founder.quote.split(" ").map((word, index) => (
            <Fragment key={index}>
              {index > 0 && " "}
              <span className="home-sectors-word" data-word>
                {word}
              </span>
            </Fragment>
          ))}
        </h2>
        <ul className="home-sectors-row" data-reveal>
          {cards.map((sector, index) => (
            <li key={sector.slug} className="home-sectors-item">
              <TransitionLink href={`/sectors/${sector.slug}`} className="home-sectors-link">
                <span className="home-sectors-mark" aria-hidden="true">
                  <span>{String.fromCharCode(65 + index)}</span>
                </span>
                <h3>{sector.name}</h3>
                <p>{sector.summary}</p>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
