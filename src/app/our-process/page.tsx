import { CheckCircle2, Factory, ShieldCheck } from "lucide-react";
import { ArchitecturalTimeline } from "@/components/aceternity/timeline";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { PROCESS_STEPS, WARRANTY_GUARANTEES } from "@/data/site-data";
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
      name: "Space Dezain 6-Step Single Window Turnkey Process",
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
            Single Window System
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
            In House Plant + Civil Engineering in 6 Steps
          </h1>
          <p data-aeo-summary className="text-base text-[var(--text-muted)]">
            Because we are direct manufacturers offering a single window system, everything is handled under one roof, removing middlemen, saving time, and keeping your budget easy to manage.
          </p>
        </div>

        <ArchitecturalTimeline data={PROCESS_STEPS} />

        {/* Guarantee & Warranty Commitments */}
        <section className="space-y-6 pt-4">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-200)] bg-[var(--gold-50)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[var(--gold-700)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Guarantee &amp; Warranty
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)]">
              Written Quality Assurance on Every Project
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Every project agreement clearly documents factory, hardware, material, and workmanship coverage for complete peace of mind.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WARRANTY_GUARANTEES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2.5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[var(--gold-700)] shrink-0" />
                  <span className="rounded-full bg-[var(--plum-50)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--plum-700)]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="rounded-3xl border border-[var(--gold-500)]/40 bg-[var(--plum-900)] text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Factory className="h-9 w-9 text-[var(--gold-500)] shrink-0 mt-1" />
            <div>
              <h2 className="font-editorial text-2xl font-bold">
                All Kinds In House Manufacturing Under One Roof
              </h2>
              <p className="text-sm text-[var(--plum-100)] mt-1">
                Modular kitchen shutters, wardrobes, custom furniture joinery, and thousands of interior materials, delivered straight from our factory across Uttar Pradesh &amp; Uttarakhand.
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
