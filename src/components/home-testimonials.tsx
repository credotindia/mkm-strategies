import Image from "next/image";
import photo from "@/assets/home-testimonials.avif";
import { HomeTestimonialsSlider } from "@/components/home-testimonials-slider";
import { testimonials } from "@/content/testimonials";
import "./home-testimonials.css";

const sizes = "(min-width: 64rem) calc(100vw - 74px), 100vw";

export function HomeTestimonials() {
  return (
    <section aria-label="Testimonials" className="home-testimonials">
      <HomeTestimonialsSlider items={testimonials} />
      <div className="home-testimonials-media" aria-hidden="true">
        <Image src={photo} alt="" fill sizes={sizes} quality={85} />
      </div>
    </section>
  );
}
