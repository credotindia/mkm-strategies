import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { methodology } from "@/content/company";
import "./approach.css";

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="approach page-x">
      <Reveal className="approach-inner">
        <div className="approach-lead" data-reveal>
          <SectionHeading
            id="approach-title"
            eyebrow={methodology.eyebrow}
            title={methodology.heading}
            intro={methodology.intro}
          />
        </div>
        <ol className="approach-stages" data-reveal>
          {methodology.stages.map((stage, index) => (
            <li key={stage.title} className="approach-stage">
              <span className="approach-label" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
