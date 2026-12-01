import type { Metadata } from "next";
import { AboutEngagement } from "@/components/about-engagement";
import { AboutFounder } from "@/components/about-founder";
import { HomeContact } from "@/components/home-contact";
import { HomeSectors } from "@/components/home-sectors";
import { SectionIntro } from "@/components/section-intro";

export const metadata: Metadata = { title: "About MKM" };

export default function Page() {
  return (
    <>
      <SectionIntro href="/about" />
      <AboutEngagement />
      <AboutFounder />
      <HomeSectors />
      <HomeContact />
    </>
  );
}
