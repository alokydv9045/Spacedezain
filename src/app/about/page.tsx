import type { Metadata } from "next";
import Image from "next/image";
import { Award, Building2, CheckCircle2, CreditCard, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Serving Lucknow since 2020. Meet the Gray Ladder Interior team, tour our Gomti Nagar studio, and review our Trust Seal & GST credentials.",
};

const TEAM = [
  {
    name: "Prasoon Singh",
    role: "Founder, CEO & Principal Architectural Advisor",
    bio: "Leads design vision, spatial planning, Vastu integration, and material engineering for residences, salons, and hospitality spaces.",
  },
  {
    name: "Yash Singh",
    role: "Operation Head",
    bio: "Oversees site execution, vendor coordination, material quality control, and on-time project handovers across Lucknow.",
  },
  {
    name: "Gray Ladder Execution Guild",
    role: "Modular Carpenters, Civil & MEP Specialists",
    bio: "In-house Lucknow workshop and site supervision team ensuring 25–35 day modular kitchen turnarounds.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Intro + Studio Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              Our Story · Since 2020
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
              Calm, Architectural Interiors Built for Lucknow
            </h1>
            <p className="text-base text-[var(--text-ladder-grey)] leading-relaxed">
              Founded in 2020 in Lucknow, Gray Ladder Interior bridges the gap between high-end architectural aesthetics and transparent, on-time execution. Whether it&apos;s a 3 BHK in Gomti Nagar, a heritage-inspired kitchen in Aliganj, or a flagship salon in Hazratganj, every space is engineered around how you actually live and work.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 p-4">
                <p className="font-editorial text-3xl font-bold text-[var(--text-charcoal)]">140+</p>
                <p className="text-xs text-[var(--text-ladder-grey)]">Projects Completed</p>
              </div>
              <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 p-4">
                <p className="font-editorial text-3xl font-bold text-[var(--text-charcoal)]">5 Years</p>
                <p className="text-xs text-[var(--text-ladder-grey)]">Structural Warranty</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-80 sm:h-[440px] overflow-hidden rounded-3xl border border-[var(--border-stone)] shadow-lg">
              <Image
                src="/images/studio-office-fluted.png"
                alt="Gray Ladder Interior executive consultation studio in Lucknow with fluted wood wall paneling"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[var(--bg-charcoal)]/85 backdrop-blur-md p-4 text-white">
                <p className="text-sm font-semibold">Gray Ladder Consultation Studio</p>
                <p className="text-xs text-white/75">{SITE_CONFIG.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership & Team */}
        <div className="space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              Leadership & Craft
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-charcoal)] mt-2">
              People Behind Every Space
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/40 p-6 space-y-3"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-brass)]">
                  {member.role}
                </p>
                <h3 className="font-editorial text-2xl font-semibold text-[var(--text-charcoal)]">
                  {member.name}
                </h3>
                <p className="text-sm text-[var(--text-ladder-grey)] leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Business Facts & Payment Modes */}
        <div className="rounded-3xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <Award className="h-6 w-6 text-[var(--accent-brass)]" />
            <h3 className="font-editorial text-xl font-semibold">Verified Credentials</h3>
            <p className="text-sm text-[var(--text-ladder-grey)]">
              Serving Lucknow since 2020 · GST Registered (2023) · IndiaMART Trust Seal Verified Proprietorship.
            </p>
          </div>
          <div className="space-y-2">
            <Building2 className="h-6 w-6 text-[var(--accent-brass)]" />
            <h3 className="font-editorial text-xl font-semibold">Retail & B2B Supply</h3>
            <p className="text-sm text-[var(--text-ladder-grey)]">
              HSN-compliant supply of wallpapers, curtains, blinds, laminates, and hardware alongside turnkey design.
            </p>
          </div>
          <div className="space-y-2">
            <CreditCard className="h-6 w-6 text-[var(--accent-brass)]" />
            <h3 className="font-editorial text-xl font-semibold">Accepted Payments</h3>
            <p className="text-sm text-[var(--text-ladder-grey)] flex flex-wrap gap-x-2 gap-y-1">
              {["UPI / Online", "NEFT / RTGS", "Card", "Cheque", "DD", "Cash"].map((m) => (
                <span key={m} className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                  {m}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-5 text-sm text-[var(--text-ladder-grey)]">
          <ShieldCheck className="h-5 w-5 text-[var(--accent-sage)] shrink-0" />
          <span>{SITE_CONFIG.gstNote}</span>
        </div>
      </div>
    </div>
  );
}
