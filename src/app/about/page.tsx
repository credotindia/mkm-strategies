import type { Metadata } from "next";
import { AboutEngagement } from "@/components/about-engagement";
import { SectionIntro } from "@/components/section-intro";

export const metadata: Metadata = { title: "About MKM" };

export default function Page() {
  return (
    <>
      <SectionIntro href="/about" />
      <AboutEngagement />
    </>
  );
}
