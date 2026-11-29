import { Approach } from "@/components/approach";
import { Faq } from "@/components/faq";
import { HomeCapabilities } from "@/components/home-capabilities";
import { GlobalReach } from "@/components/global-reach";
import { HomeHero } from "@/components/home-hero";
import { HomeSectors } from "@/components/home-sectors";
import { HomeServices } from "@/components/home-services";
import { ScrollSync } from "@/components/scroll-sync";
import { WhoWeAre } from "@/components/who-we-are";
import { WhyMkm } from "@/components/why-mkm";

export default function HomePage() {
  return (
    <>
      <ScrollSync />
      <HomeHero />
      <WhoWeAre />
      <WhyMkm />
      <GlobalReach />
      <HomeSectors />
      <HomeServices />
      <HomeCapabilities />
      <Approach />
      <Faq />
    </>
  );
}
