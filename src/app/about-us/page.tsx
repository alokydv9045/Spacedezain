import Image from "next/image";
import Link from "next/link";
import { Award, Building2, CheckCircle2, Compass, Factory, HardHat, Palette, ShieldCheck } from "lucide-react";
import { CorporateClientsStrip } from "@/components/home/corporate-clients-strip";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "About Us — 15 Years Turnkey Design & Plant",
  description:
    "15 years of turnkey interior design & civil engineering across entire Uttar Pradesh and Uttarakhand, led by Vivek Gupta, with our own all kinds manufacturing plant.",
  path: "/about-us",
  keywords: [
    "about Space Dezain",
    "Vivek Gupta interior designer",
    "in house civil engineers and interior designers",
    "direct modular furniture manufacturing plant",
  ],
});

const ENGINEERING_AND_PLANT = [
  {
    icon: HardHat,
    role: "In House Civil Engineering",
    title: "Qualified Civil Engineers",
    bio: "Every structural layout, masonry work, plumbing routing, electrical load plan, flooring level, and exterior elevation is supervised directly by our in house civil engineering team.",
  },
  {
    icon: Factory,
    role: "Direct Manufacturing",
    title: "In House Manufacturing Plant",
    bio: "We manufacture modular kitchens, wardrobes, and all kinds of furniture under our own roof, removing middlemen and vendor commissions so every project is properly completed on time.",
  },
];

const DESIGN_DISCIPLINES = [
  "2D & 3D Designing",
  "Turnkey Projects",
  "Spatial Ergonomics",
  "Wall Paneling",
  "False Ceilings",
  "Flooring & Surfaces",
  "Architectural Lighting",
  "Windows & Elevations",
  "All Kinds of Furniture",
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_CONFIG.url}/about-us#page`,
      name: "About Space Dezain",
      url: `${SITE_CONFIG.url}/about-us`,
      mainEntity: {
        "@id": `${SITE_CONFIG.url}/#business`,
        founder: {
          "@type": "Person",
          name: SITE_CONFIG.principalDesigner,
          jobTitle: "Founder & Interior Designer",
          image: `${SITE_CONFIG.url}/images/team/founder-vivek-gupta.jpeg`,
        },
      },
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
            <p data-aeo-summary className="text-base text-[var(--text-muted)] leading-relaxed">
              Space Dezain is a turnkey interior design and construction firm backed by 15 years of industry experience and a dedicated in house team of qualified civil engineers and experienced designers, serving entire Uttar Pradesh and Uttarakhand. From structural layouts and exterior elevations to wall paneling, false ceilings, flooring, and custom joinery, every stage runs smoothly under one roof.
            </p>
            <p className="text-base text-[var(--text-muted)] leading-relaxed">
              Alongside deep knowledge of thousands of interior materials, we operate our own Bareilly manufacturing plant for all kinds of custom manufacturing, modular kitchens, wardrobes, sofas, beds, doors, and commercial fixtures, backed by written Guarantee &amp; Warranty coverage on factory carcasses, branded hardware, genuine materials, and on site workmanship. We also directly import premium furniture and designer lighting from China, handling everything from supply to complete on site installation across all of Uttar Pradesh and Uttarakhand.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--plum-700)]">
                  15 Years
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">Industry Experience</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--plum-700)]">
                  In House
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
              <ServiceQuoteButton label="Book Free Consultation" context="About Us Page" />
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] hover:bg-[var(--plum-50)] transition-colors"
              >
                Explore 9-Category Products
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
              <div className="border-t border-[var(--gold-500)]/25 bg-[var(--plum-900)] p-5 text-white space-y-1">
                <p className="text-sm font-semibold text-[var(--gold-300)]">
                  Space Dezain Studio &amp; Plant
                </p>
                <p className="text-xs text-[var(--plum-100)]">
                  <strong className="text-white">Office:</strong> {SITE_CONFIG.address}
                </p>
                <p className="text-xs text-[var(--plum-100)]">
                  <strong className="text-white">Plant:</strong> {SITE_CONFIG.plantAddress}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Design Leadership Spotlight — Founder Vivek Gupta & Design Team */}
        <section className="relative overflow-hidden rounded-3xl bg-[var(--plum-900)] text-white p-5 sm:p-10 lg:p-12 border border-[var(--gold-500)]/40 shadow-2xl">
          {/* Subtle architectural ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-28 h-72 w-72 rounded-full bg-[var(--gold-500)]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[var(--plum-500)]/20 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-[var(--gold-500)]/50 bg-[#230415] shadow-xl ring-1 ring-white/10">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/team/founder-vivek-gupta.jpeg"
                    alt="Vivek Gupta — Founder & Interior Designer at Space Dezain"
                    fill
                    sizes="(max-width: 1024px) 100vw, 32vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1f0313]/95 via-[#1f0313]/40 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-[var(--gold-500)]/45 bg-[#1f0313]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--gold-300)]">
                    20+ Yrs Experience
                  </span>
                </div>
                <div className="border-t border-[var(--gold-500)]/30 bg-[#1c0311] px-4 py-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-editorial text-lg font-bold text-white leading-tight">
                      Vivek Gupta
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--gold-300)] mt-0.5">
                      Founder &amp; Principal Designer
                    </p>
                  </div>
                  <span className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-[var(--plum-100)] shrink-0">
                    Space Dezain
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--gold-500)]/40 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-[var(--gold-300)]">
                  <Palette className="h-3.5 w-3.5" />
                  Design Leadership &amp; Studio Vision
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-tight">
                  Vivek Gupta &amp; Design Team
                </h2>
                <p className="text-sm sm:text-base text-[var(--plum-100)] leading-relaxed max-w-3xl">
                  With over two decades of hands on practice, Founder Vivek Gupta personally oversees every major concept, blending spatial ergonomics, Vastu aware planning, and deep mastery of thousands of interior materials with execution straight from our Bareilly manufacturing plant.
                </p>
              </div>

              {/* Founder Quote Callout */}
              <blockquote className="border-l-2 border-[var(--gold-500)] bg-white/[0.04] rounded-r-2xl px-4 sm:px-5 py-3.5 text-sm italic text-[var(--plum-50)] leading-relaxed">
                &ldquo;A great space shouldn&apos;t only look impressive in 3D, it should feel effortless to live in, age gracefully for decades, and be delivered transparently with zero broker markups.&rdquo;
              </blockquote>

              {/* Authority Metrics Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3">
                  <p className="font-editorial text-xl font-bold text-[var(--gold-300)]">20+ Years</p>
                  <p className="text-[11px] text-[var(--plum-100)] mt-0.5">Hands on design leadership</p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3">
                  <p className="font-editorial text-xl font-bold text-[var(--gold-300)]">100% Direct</p>
                  <p className="text-[11px] text-[var(--plum-100)] mt-0.5">Studio + Bareilly CNC plant</p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3">
                  <p className="font-editorial text-xl font-bold text-[var(--gold-300)]">UP &amp; UK</p>
                  <p className="text-[11px] text-[var(--plum-100)] mt-0.5">Single window turnkey delivery</p>
                </div>
              </div>

              {/* Balanced 3×3 Core Disciplines Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {DESIGN_DISCIPLINES.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 text-xs font-medium text-[var(--plum-50)]"
                  >
                    <Compass className="h-3.5 w-3.5 text-[var(--gold-400)] shrink-0" />
                    <span className="truncate">{item}</span>
                  </span>
                ))}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-4">
                <ServiceQuoteButton
                  label="Consult Vivek Gupta & Team"
                  context="About Us: Design Team Spotlight"
                  variant="gold"
                />
                <p className="text-xs text-[var(--plum-100)] max-w-sm leading-relaxed">
                  Direct review of your 2D/3D layout, material finishes, elevations &amp; custom furniture scope — no brokers, no call centers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Engineering & Manufacturing Teams */}
        <div className="space-y-8">
          <div>
            <span className="text-micro text-[var(--gold-700)]">
              One Roof · Zero Middlemen
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
              In House Civil Engineering &amp; Manufacturing Teams
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ENGINEERING_AND_PLANT.map((member) => {
              const Icon = member.icon;
              return (
                <div
                  key={member.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 space-y-3 shadow-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--plum-50)] text-[var(--plum-700)]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
                      {member.role}
                    </p>
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-[var(--text)]">
                    {member.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Single Window Advantages */}
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--plum-50)] p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <Factory className="h-6 w-6 text-[var(--plum-700)]" />
            <h3 className="font-editorial text-xl font-bold text-[var(--text)]">
              Direct Manufacturer Advantage
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Everything runs through a single window system directly from our factory, plus direct China imports of designer lighting and luxury furniture, handled through complete on site installation.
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
              Residential &amp; Commercial Projects
            </h3>
            <div className="text-sm text-[var(--text-muted)] flex flex-wrap gap-x-3 gap-y-1.5">
              {["Complete Home Interiors", "Salons, Spas & Offices", "Modular Kitchens", "All Kinds of Furniture", "Windows & Exterior Elevations"].map((m) => (
                <span key={m} className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Corporate & Industrial Clients Showcase */}
        <CorporateClientsStrip compact />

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
