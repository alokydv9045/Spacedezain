import Image from "next/image";
import Link from "next/link";
import { Award, Building2, CheckCircle2, Factory, HardHat, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "About Space Dezain — 15 Years of Turnkey Design, Civil Engineering & Manufacturing",
  description:
    "Space Dezain is a turnkey interior design and construction firm backed by 15 years of industry experience, qualified civil engineers, experienced designers, and our own manufacturing plant.",
  path: "/about-us",
  keywords: [
    "about Space Dezain",
    "Vivek Gupta interior designer",
    "in-house civil engineers and interior designers",
    "direct modular furniture manufacturing plant",
  ],
});

const PILLARS = [
  {
    role: "In-House Civil Engineering",
    title: "Qualified Civil Engineers",
    bio: "Every structural layout, masonry work, plumbing routing, electrical load plan, flooring level, and exterior elevation is supervised directly by our in-house civil engineering team.",
  },
  {
    role: "Interior Designer · Space Dezain",
    title: "Vivek Gupta & Design Team",
    bio: "Led by Interior Designer Vivek Gupta, our experienced design team combines spatial ergonomics with deep knowledge of thousands of interior materials—wall paneling, ceilings, flooring, lighting, and custom furniture.",
  },
  {
    role: "Direct Manufacturing",
    title: "In-House Manufacturing Plant",
    bio: "We manufacture modular kitchens, wardrobes, and full custom furniture under our own roof—removing middlemen and vendor commissions so your budget stays easy to manage.",
  },
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_CONFIG.url}/about-us#page`,
      name: "About Space Dezain",
      url: `${SITE_CONFIG.url}/about-us`,
      mainEntity: { "@id": `${SITE_CONFIG.url}/#business` },
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about-us" },
    ]),
  ],
};

export default function AboutUsPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={aboutSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Story + 3D Brand Plaque */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-micro text-[var(--gold-700)]">
              15 Years of Industry Experience
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
              We shape what you imagine
            </h1>
            <p className="text-base text-[var(--text-muted)] leading-relaxed">
              Space Dezain is a turnkey interior design and construction firm backed by 15 years of industry experience and a dedicated in-house team of qualified civil engineers and experienced designers. From structural layouts and exterior elevations to wall paneling, false ceilings, flooring, and custom joinery, every stage runs smoothly under one roof.
            </p>
            <p className="text-base text-[var(--text-muted)] leading-relaxed">
              Alongside deep knowledge of thousands of interior materials, we operate our own manufacturing plant for modular kitchens, wardrobes, and full custom furniture—removing middlemen and vendor commissions so your budget stays easy to manage and your project finishes on schedule.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--plum-700)]">
                  15 Years
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Industry Experience</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--plum-700)]">
                  In-House
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Manufacturing Plant</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--plum-700)]">
                  Single
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Window System</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <ServiceQuoteButton label="Book Consultation or Factory Visit" context="About Us Page" />
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] hover:bg-[var(--plum-50)] transition-colors"
              >
                Explore 7-Category Products
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[var(--border)] shadow-xl bg-[var(--plum-900)]">
              <div className="relative h-64 sm:h-[340px] w-full overflow-hidden">
                <Image
                  src="/images/brand/spacedezain-plaque-3d.jpg"
                  alt="Space Dezain architectural studio and factory emblem"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="border-t border-[var(--gold-500)]/25 bg-[var(--plum-900)] p-5 text-white">
                <p className="text-sm font-semibold text-[var(--gold-300)]">
                  Space Dezain Studio &amp; Plant
                </p>
                <p className="text-xs text-[var(--plum-100)] mt-0.5">{SITE_CONFIG.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Teams */}
        <div className="space-y-8">
          <div>
            <span className="text-micro text-[var(--gold-700)]">
              One Roof · Zero Middlemen
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
              Our In-House Engineering, Design &amp; Manufacturing Teams
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((member) => (
              <div
                key={member.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3 shadow-xs"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
                  {member.role}
                </p>
                <h3 className="font-editorial text-2xl font-bold text-[var(--text)]">
                  {member.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Single-Window Advantages */}
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--plum-50)] p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <Factory className="h-6 w-6 text-[var(--plum-700)]" />
            <h3 className="font-editorial text-xl font-bold text-[var(--text)]">
              Direct Manufacturer Advantage
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Everything runs through a single-window system directly from our factory—no middleman commissions, faster timelines, and controlled budgets.
            </p>
          </div>
          <div className="space-y-2">
            <HardHat className="h-6 w-6 text-[var(--plum-700)]" />
            <h3 className="font-editorial text-xl font-bold text-[var(--text)]">
              Civil + Interior Coordination
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Qualified civil engineers and designers align construction, MEP, wall paneling, ceilings, flooring, doors, windows, and exterior elevations together.
            </p>
          </div>
          <div className="space-y-2">
            <Award className="h-6 w-6 text-[var(--gold-700)]" />
            <h3 className="font-editorial text-xl font-bold text-[var(--text)]">
              Residential, Commercial &amp; Product Buyers
            </h3>
            <div className="text-sm text-[var(--text-muted)] flex flex-wrap gap-x-3 gap-y-1.5">
              {["Complete Home Interiors", "Salons, Spas & Offices", "Modular Kitchens", "Custom Furniture", "Exterior Elevations"].map((m) => (
                <span key={m} className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--text-muted)]">
          <span className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[var(--success)] shrink-0" />
            <span>{SITE_CONFIG.trustNote}</span>
          </span>
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--plum-700)]">
            <Building2 className="h-4 w-4" />
            {SITE_CONFIG.domain}
          </span>
        </div>
      </div>
    </div>
  );
}
