import { JsonLd } from "@/components/seo/json-ld";
import { ProjectsHubClient } from "@/components/projects/projects-hub-client";
import { PROJECTS } from "@/data/site-data";
import { buildCollectionJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Turnkey Interior & Modular Kitchen Projects Portfolio",
  description:
    "Browse completed residential turnkey interiors, factory-built modular kitchens, executive office suites, and commercial salon/spa fit-outs by Space Dezain.",
  path: "/projects",
  keywords: [
    "turnkey interior design portfolio",
    "modular kitchen case studies",
    "commercial office salon interior projects",
  ],
});

const projectsSchema = buildCollectionJsonLd({
  name: "Space Dezain Executed Portfolio & Case Studies",
  description:
    "Delivered residential, modular kitchen, and commercial turnkey interior projects by Space Dezain.",
  path: "/projects",
  items: PROJECTS.map((p) => ({
    name: p.title,
    path: `/projects/${p.slug}`,
    image: p.image,
  })),
});

export default function ProjectsPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={projectsSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProjectsHubClient />
      </div>
    </div>
  );
}
