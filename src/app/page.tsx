import { Approach } from "@/components/approach";
import { Faq } from "@/components/faq";
import { GlobalReach } from "@/components/global-reach";
import { HomeCapabilities } from "@/components/home-capabilities";
import { HomeContact } from "@/components/home-contact";
import { HomeHero } from "@/components/home-hero";
import { HomeSectors } from "@/components/home-sectors";
import { HomeTestimonials } from "@/components/home-testimonials";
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
      <HomeCapabilities />
      <HomeTestimonials />
      <Approach />
      <Faq />
      <HomeContact />
    </>
  );
}
