import dynamic from "next/dynamic";
import { HeroSection } from "@/components/home/hero-section";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { FeaturedProjects } from "@/components/home/featured-projects";

const WhyUsAndProcess = dynamic(
  () => import("@/components/home/why-us-and-process").then((m) => m.WhyUsAndProcess),
  {
    loading: () => <div className="h-[680px] bg-[var(--bg-offwhite)]" aria-hidden="true" />,
  }
);

const ConversionSections = dynamic(
  () => import("@/components/home/conversion-sections").then((m) => m.ConversionSections),
  {
    loading: () => <div className="h-[900px] bg-[var(--bg-offwhite)]" aria-hidden="true" />,
  }
);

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
