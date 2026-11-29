import Image from "next/image";
import type { CSSProperties } from "react";
import photo from "@/assets/global-reach.jpg";
import { PinRange } from "@/components/pin-range";
import { globalReach } from "@/content/company";
import "./global-reach.css";

const sizes = "(min-aspect-ratio: 1399/1000) 100vw, (min-resolution: 2.5dppx) 94vh, 140vh";

const logos = [
  [1, 109, 18.2],
  [2, 158, 33],
  [3, 134.9, 31],
  [4, 183, 33],
  [5, 130, 43],
  [11, 189, 35],
  [6, 117.5, 25],
  [7, 113, 29],
  [8, 125.8, 31.8],
  [9, 135.4, 17],
  [10, 109.4, 39.6],
  [12, 163.4, 35.4],
].map(([id, width, height]) => ({
  src: `/logos/demo/demo-${String(id).padStart(2, "0")}.svg`,
  width,
  height,
}));

function Photo({ layer }: { layer: "bg" | "fg" }) {
  return (
    <div className={`global-reach-layer global-reach-${layer}`} aria-hidden="true">
      <div className="global-reach-frame">
        <Image src={photo} alt="" fill sizes={sizes} quality={85} placeholder="blur" />
      </div>
    </div>
  );
}

function Lines({ lines }: { lines: readonly string[] }) {
  return lines.map((line) => (
    <span key={line} className="global-reach-line">
      {line}{" "}
    </span>
  ));
}

export function GlobalReach() {
  return (
    <section aria-labelledby="global-reach-title" className="global-reach" data-scroll-sync="">
      <PinRange />
      <Photo layer="bg" />
      <Photo layer="fg" />
      <div className="global-reach-content">
        <div className="global-reach-head">
          <h2 id="global-reach-title" className="global-reach-title">
            <span className="global-reach-lead">
              <Lines lines={globalReach.lead} />
            </span>
            <span className="global-reach-follow">
              <Lines lines={globalReach.follow} />
            </span>
          </h2>
          <div className="global-reach-text">
            {globalReach.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ul className="global-reach-logos" aria-hidden="true">
          {logos.map((logo) => (
            <li key={logo.src}>
              <Image
                src={logo.src}
                alt=""
                width={logo.width}
                height={logo.height}
                style={{ "--ratio": logo.width / logo.height } as CSSProperties}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
