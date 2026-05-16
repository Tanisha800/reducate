import { HeroSection } from "@/components/blocks/hero-section-5";
import Partners from "@/components/blocks/partners";
import AboutSection from "@/components/ui/about";
import { CallToAction } from "@/components/ui/cta-3";
import Program from "@/components/ui/programs";
import Testimonials from "@/components/blocks/testimonials";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Partners />
      <AboutSection />
      <Program />
      <Testimonials />
      <CallToAction />
    </div>
  );
}
