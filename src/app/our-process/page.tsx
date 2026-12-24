import { Factory } from "lucide-react";
import { ArchitecturalTimeline } from "@/components/aceternity/timeline";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { PROCESS_STEPS } from "@/data/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Our Process — 6-Step Turnkey Execution",
  description:
    "See how Space Dezain's civil engineers, designers, and Bareilly plant deliver turnkey residential and commercial interiors across entire Uttar Pradesh and Uttarakhand in 6 clear steps.",
  path: "/our-process",
  keywords: [
    "turnkey interior execution process",
    "single window interior workflow",
    "how modular kitchen manufacturing works",
  ],
});

const processSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      name: "Space Dezain 6-Step Single-Window Turnkey Process",
      description:
        "From plot size and floor plan consultation to factory production, site civil works, and handover.",
      step: PROCESS_STEPS.map((s, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: s.title,
        text: s.description,
      })),
      url: `${SITE_CONFIG.url}/our-process`,
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Our Process", path: "/our-process" },
    ]),
  ],
};

export default function OurProcessPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={processSchema} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-micro text-[var(--gold-700)]">
            Single-Window System
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
            In-House Plant + Civil Engineering in 6 Steps
          </h1>
          <p data-aeo-summary className="text-base text-[var(--text-muted)]">
            Because we are direct manufacturers offering a single-window system, everything is handled under one roof—removing middlemen, saving time, and keeping your budget easy to manage.
          </p>
        </div>

        <ArchitecturalTimeline data={PROCESS_STEPS} />

        <div className="rounded-3xl border border-[var(--gold-500)]/40 bg-[var(--plum-900)] text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Factory className="h-9 w-9 text-[var(--gold-500)] shrink-0 mt-1" />
            <div>
              <h2 className="font-editorial text-2xl font-bold">
                All-Kinds In-House Manufacturing Under One Roof
              </h2>
              <p className="text-sm text-[var(--plum-100)] mt-1">
                Modular kitchen shutters, wardrobes, custom furniture joinery, and thousands of interior materials—delivered straight from our factory across Uttar Pradesh &amp; Uttarakhand.
              </p>
            </div>
          </div>
          <ServiceQuoteButton
            label="Book Free Consultation"
            context="Our Process: Free Consultation"
            variant="gold"
          />
        </div>
      </div>
    </div>
  );
}
