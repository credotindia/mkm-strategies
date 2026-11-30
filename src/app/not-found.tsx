import type { Metadata } from "next";
import { ArrowLink } from "@/components/arrow-link";
import { SectionHeading } from "@/components/section-heading";
import "./not-found.css";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="not-found page-x">
      <div className="not-found-inner">
        <SectionHeading
          id="not-found-title"
          eyebrow="Error 404"
          title="This page doesn’t exist."
          intro="You may have taken a wrong turn, or the page has moved. Let’s get you back on track."
          center
        />
        <ArrowLink href="/" variant="solid" className="not-found-home">
          Back to home
        </ArrowLink>
      </div>
    </section>
  );
}
