import { Clock, Globe, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ContactFormClient } from "@/components/contact/contact-form-client";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Contact — Consultation & Plant Visit",
  description:
    "Call +91 6397525154 / +91 9897891918 or email spacedezain123@gmail.com. Serving Rudrapur & a 70 km radius (Haldwani, Kashipur, Pantnagar, Kichha, Sitarganj, Rampur & Bareilly).",
  path: "/contact",
  keywords: [
    "Space Dezain contact",
    "book interior consultation",
    "factory visit modular kitchen",
    "share floor plan interior quote",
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

export default function ContactPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={contactSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-micro text-[var(--gold-700)]">
              Free Consultation or Factory Visit
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
              Planning a Home or Commercial Project?
            </h1>
            <p data-aeo-summary className="text-sm text-[var(--text-muted)] leading-relaxed">
              Share your plot size or floor plan to schedule a free consultation with our in-house civil engineers and designers, or book a guided visit to our manufacturing plant.
            </p>

            <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm shadow-xs">
              <p className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[var(--plum-700)] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </p>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[var(--plum-700)] shrink-0 mt-0.5" />
                <div className="space-y-1 font-semibold">
                  <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="block hover:text-[var(--plum-700)]">
                    {SITE_CONFIG.phone}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phoneSecondaryRaw}`}
                    className="block hover:text-[var(--plum-700)]"
                  >
                    {SITE_CONFIG.phoneSecondary}
                  </a>
                </div>
              </div>
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[var(--plum-700)] shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[var(--plum-700)]">
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-[var(--plum-700)] shrink-0" />
                <a href={SITE_CONFIG.url} className="hover:text-[var(--plum-700)]">
                  {SITE_CONFIG.domain}
                </a>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[var(--plum-700)] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[var(--text)]">Service Area ({SITE_CONFIG.serviceRadius}):</strong>{" "}
                  {SITE_CONFIG.serviceCities}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-[var(--gold-700)] shrink-0" />
                <span>{SITE_CONFIG.hours}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={buildWhatsAppUrl(SITE_CONFIG.whatsappIntroMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] py-3.5 px-4 text-sm font-semibold text-white hover:brightness-95 shadow-sm"
              >
                <FaWhatsapp className="h-4 w-4" />
                WhatsApp Floor Plan
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3.5 px-4 text-sm font-semibold text-[var(--plum-700)] hover:bg-[var(--plum-50)] transition-colors"
              >
                <Navigation className="h-4 w-4 text-[var(--gold-700)]" />
                Google Maps Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 shadow-xs">
            <ContactFormClient />
          </div>
        </div>

        {/* Interactive Google Maps Location Embed */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-micro text-[var(--gold-700)]">Studio &amp; Plant Location</span>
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
