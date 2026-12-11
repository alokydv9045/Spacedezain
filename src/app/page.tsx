import { HeroSection } from "@/components/home/hero-section";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { WhyUsAndProcess } from "@/components/home/why-us-and-process";
import { ConversionSections } from "@/components/home/conversion-sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesShowcase />
      <FeaturedProjects />
      <WhyUsAndProcess />
      <ConversionSections />
    </>
  );
}
