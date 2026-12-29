import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Factory,
  Globe,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ContactFormClient } from "@/components/contact/contact-form-client";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Contact — Direct Studio & Manufacturing Plant",
  description:
    "Connect directly with Space Dezain's design studio, civil engineers & Bareilly manufacturing plant. Zero middlemen. Serving entire Uttar Pradesh & Uttarakhand.",
  path: "/contact",
  keywords: [
    "Space Dezain contact",
    "book interior consultation",
    "site visit interior design",
    "share floor plan interior quote",
    "direct interior design studio Rudrapur Bareilly",
  ],
});

const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_CONFIG.url}/contact#page`,
      name: "Contact Space Dezain",
      url: `${SITE_CONFIG.url}/contact`,
      mainEntity: { "@id": `${SITE_CONFIG.url}/#business` },
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact" },
    ]),
  ],
};

const TRUST_PILLARS = [
  {
    icon: Award,
    value: "15+ Years",
    label: "Established firm serving UP & Uttarakhand",
  },
  {
    icon: Factory,
    value: "Own Plant",
    label: "Direct CNC manufacturing in Bareilly",
  },
  {
    icon: Users,
    value: "In-House Team",
    label: "Qualified civil engineers & designers",
  },
  {
    icon: ShieldCheck,
    value: "Written Warranty",
    label: "Zero middlemen · transparent BOQ",
  },
];

const NEXT_STEPS = [
  {
    step: "01",
    title: "Direct Studio Call",
    desc: "Our in-house architect or civil engineer speaks with you directly within 24 working hours — never a broker or call center.",
  },
  {
    step: "02",
    title: "Site Visit & 2D/3D Review",
    desc: "We inspect your site or review your floor plan in person, discuss materials, timelines, and practical layout options.",
  },
  {
    step: "03",
    title: "Factory-Direct Proposal",
    desc: "Receive an itemized BOQ straight from our Bareilly plant and studio with clear milestones and written warranty terms.",
  },
];

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 bg-[var(--bg)]">
      <JsonLd data={contactSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Trust-First Studio Header */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--plum-100)] bg-[var(--plum-50)] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--plum-700)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--gold-700)]" />
              Direct Studio &amp; Plant · Zero Middlemen
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[var(--text)] leading-tight">
              Speak Directly With Our Designers, Engineers &amp; Factory Team
            </h1>
            <p data-aeo-summary className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Every enquiry goes straight to Space Dezain&apos;s own team led by Founder{" "}
              <strong className="text-[var(--text)]">Vivek Gupta</strong> — backed by our Rudrapur design studio and Bareilly manufacturing plant. No brokers, no hidden commissions, and full accountability under one roof across Uttar Pradesh &amp; Uttarakhand.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.value}
                  className="flex items-start gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 shadow-xs"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--plum-50)] text-[var(--plum-700)] border border-[var(--plum-100)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-editorial text-lg font-bold text-[var(--text)] leading-snug">
                      {item.value}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-snug">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Main Split: Studio Credibility & Direct Access + Consultation Form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Real Leadership + Studio & Plant + Direct Lines */}
          <div className="lg:col-span-5 space-y-5">
            {/* Founder Personal Trust Card */}
            <div className="overflow-hidden rounded-3xl bg-[var(--plum-900)] border border-[var(--gold-500)]/35 p-5 text-white shadow-lg">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[var(--gold-500)]/50 bg-[#230415]">
                  <Image
                    src="/images/team/founder-vivek-gupta.jpeg"
                    alt="Vivek Gupta — Founder & Interior Designer at Space Dezain"
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--gold-300)]">
                    Founder &amp; Principal Designer
                  </span>
                  <h2 className="font-editorial text-xl font-bold text-white leading-tight">
                    Vivek Gupta
                  </h2>
                  <p className="text-xs text-[var(--plum-100)] leading-snug">
                    20+ years hands-on experience in turnkey homes, commercial interiors &amp; plant manufacturing.
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-3.5 border-t border-white/12 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[var(--gold-300)] font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  Direct leadership review on every project
                </span>
                <Link
                  href="/about-us"
                  className="text-white/90 hover:text-[var(--gold-300)] underline underline-offset-4 transition-colors"
                >
                  Meet our team
                </Link>
              </div>
            </div>

            {/* Verified Office + Plant Addresses & Contact Card */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-4 text-sm shadow-xs">
              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-[var(--plum-700)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold-700)]">
                    Design Studio &amp; Head Office
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text)] mt-0.5 leading-relaxed">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-4 flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[var(--plum-700)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold-700)]">
                    In-House Manufacturing Plant
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text)] mt-0.5 leading-relaxed">
                    {SITE_CONFIG.plantAddress}
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-4 space-y-3">
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[var(--plum-700)] shrink-0 mt-1" />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-sm">
                    <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="hover:text-[var(--plum-700)] transition-colors">
                      {SITE_CONFIG.phone}
                    </a>
                    <span className="text-[var(--border)]">|</span>
                    <a href={`tel:${SITE_CONFIG.phoneSecondaryRaw}`} className="hover:text-[var(--plum-700)] transition-colors">
                      {SITE_CONFIG.phoneSecondary}
                    </a>
                  </div>
                </div>
                <p className="flex items-center gap-3 text-xs sm:text-sm">
                  <Mail className="h-4 w-4 text-[var(--plum-700)] shrink-0" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[var(--plum-700)] break-all transition-colors">
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p className="flex items-center gap-3 text-xs sm:text-sm">
                  <Globe className="h-4 w-4 text-[var(--plum-700)] shrink-0" />
                  <a href={SITE_CONFIG.url} className="hover:text-[var(--plum-700)] transition-colors">
                    {SITE_CONFIG.domain}
                  </a>
                </p>
                <p className="flex items-center gap-3 text-xs sm:text-sm text-[var(--text-muted)]">
                  <Clock className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                  <span>{SITE_CONFIG.hours}</span>
                </p>
              </div>
            </div>

            {/* Direct Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={buildWhatsAppUrl(SITE_CONFIG.whatsappIntroMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] py-3.5 px-4 text-sm font-semibold text-white hover:brightness-95 shadow-sm transition-all"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0" />
                <span>WhatsApp Studio</span>
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3.5 px-4 text-sm font-semibold text-[var(--plum-700)] hover:bg-[var(--plum-50)] transition-colors"
              >
                <Navigation className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Column: Direct Consultation Form */}
          <div className="lg:col-span-7 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 lg:p-10 shadow-sm">
            <ContactFormClient />
          </div>
        </section>

        {/* Transparent 3-Step Process: What Happens Next */}
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--plum-50)]/65 p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-micro text-[var(--gold-700)]">Clear &amp; Transparent Process</span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)] mt-1">
                What Happens After You Reach Out
              </h2>
            </div>
            <Link
              href="/our-process"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)]"
            >
              <Compass className="h-3.5 w-3.5" />
              See Full Execution Process
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {NEXT_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2 shadow-xs"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--plum-900)] text-xs font-bold text-[var(--gold-300)] tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-editorial text-lg font-bold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Google Maps Location Embed */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-micro text-[var(--gold-700)]">Verified Studio Location</span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)] mt-1">
                Visit Space Dezain in Person
              </h2>
            </div>
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[var(--plum-700)] hover:underline"
            >
              Open Full Map &rarr;
            </a>
          </div>
          <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-xs h-72 sm:h-96">
            <iframe
              title="Space Dezain Studio & Manufacturing Plant Location"
              src={SITE_CONFIG.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </div>
  );
}
