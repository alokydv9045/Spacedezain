import { JsonLd } from "@/components/seo/json-ld";
import { ServicesHubClient } from "@/components/services/services-hub-client";
import { SERVICES } from "@/data/site-data";
import { buildCollectionJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Interior Design, Turnkey Construction & Commercial Services",
  description:
    "Explore Space Dezain's 7 core services: Turnkey Interior Design & Construction, Full House Interiors, Bedroom Design, Modular Kitchen Design, Kitchen Design Services, Salon & Spa Interiors, and Office & Commercial Fit-Outs.",
  path: "/services",
  keywords: [
    "turnkey interior design services",
    "full house interior designer",
    "modular kitchen and bedroom interior",
    "salon spa and office interiors",
  ],
});

const servicesHubSchema = buildCollectionJsonLd({
  name: "Space Dezain Turnkey Interior & Construction Services",
  description:
    "Single-window turnkey design, civil execution, and plant-manufactured interior solutions for residential and commercial spaces.",
  path: "/services",
  items: SERVICES.map((s) => ({
    name: s.title,
    path: `/services/${s.slug}`,
    image: s.image,
  })),
});

export default function ServicesHubPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={servicesHubSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ServicesHubClient />
      </div>
    </div>
  );
}
