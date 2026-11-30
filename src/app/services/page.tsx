import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SERVICES } from "@/data/company";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export const metadata = buildPageMetadata({
  title: "Car Rental Services & Corporate Mobility | Chauffeur & Airport Car Rental",
  description:
    "Explore car rental services on the JSR Profile Page: chauffeur driven car rental, corporate car rental, airport car rental, luxury car rental, long term & short term car hire.",
  ogTitle: "Car Rental Services & Corporate Mobility | JSR Travels Pvt. Ltd.",
  ogDescription:
    "Book corporate car rental, airport car rental, luxury car rental, employee transportation, and 24/7 cabs on call across South India.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Model & Solutions"
        title="End-to-End Corporate Transportation Solutions"
        subtitle="From 24/7 shift-synchronized employee commutes to dedicated enterprise fleets and executive car rentals, every service is backed by digital trip sheets and SLA governance."
        breadcrumb="Services"
      />

      {/* Quick Anchor Pills */}
      <section className="border-b border-navy-900/10 bg-soft-grey py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-navy-900/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-900 hover:border-brand-red hover:text-brand-red transition-colors"
              >
                {s.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* All 9 Dedicated Service Sections */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {SERVICES.map((service) => (
              <StaggerItem
                key={service.id}
                className="scroll-mt-28 group rounded-2xl border border-navy-900/10 bg-soft-grey/50 p-7 sm:p-8 transition-all duration-300 hover:bg-white hover:border-brand-red/35 hover:shadow-xl flex flex-col justify-between"
              >
                <div id={service.id}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-13 w-13 items-center justify-center rounded-xl bg-navy-900 text-white transition-colors group-hover:bg-brand-red">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-white border border-navy-900/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-charcoal/75">
                      {service.tagline}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal/85">
                    {service.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-navy-900/10">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-brand-red mb-2.5">
                        Business Benefits
                      </h3>
                      <ul className="space-y-2">
                        {service.benefits.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs sm:text-sm text-charcoal/85"
                          >
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2.5">
                        Operational Capabilities
                      </h3>
                      <ul className="space-y-2">
                        {service.capabilities.map((c) => (
                          <li
                            key={c}
                            className="flex items-start gap-2 text-xs sm:text-sm text-charcoal/85"
                          >
                            <ShieldCheck className="h-4 w-4 text-navy-900 shrink-0 mt-0.5" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-navy-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-charcoal/75">
                    <span className="font-bold text-navy-900">Fleet Fit: </span>
                    {service.fleetFit}
                  </div>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-red-dark transition-colors shrink-0"
                  >
                    Enquire Now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="mt-16 rounded-2xl bg-navy-900 p-8 sm:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Need a Custom Multi-Service Enterprise Proposal?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted-silver max-w-2xl">
                Our operations team designs tailored shift-transport and
                dedicated fleet packages aligned with your campus headcount and
                SLA targets.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-red-dark transition-colors shrink-0"
            >
              Request Custom Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
