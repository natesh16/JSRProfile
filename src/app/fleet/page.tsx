import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { FLEET_CATEGORIES } from "@/data/company";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = buildPageMetadata({
  title: "Vehicle Rental Fleet | Hatchback, Sedan, SUV & Luxury Car Rental",
  description:
    "Browse 1,400+ vehicles on the JSR Profile Page: hatchback rental, sedan rental, SUV rental, luxury car rental, Tempo Travellers, and 50-seater corporate coaches.",
  ogTitle: "1,400+ Vehicle Rental Fleet | Hatchback, Sedan, SUV & Luxury Car Hire",
  ogDescription:
    "Explore JSR Travels' multi-tier vehicle rental fleet for affordable car rental, family car rental, executive travel, and corporate campus shuttles.",
  path: "/fleet",
});

export default function FleetPage() {
  return (
    <>
      <PageHero
        eyebrow="Fleet Management"
        title="1,400+ Vehicles Tailored for Corporate Mobility"
        subtitle="Economy, premium, and luxury fleet options spanning 4-seater city cabs to 50-seater corporate coaches—maintained with strict statutory compliance and daily inspections."
        breadcrumb="Fleet"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {FLEET_CATEGORIES.map((fleet) => (
              <StaggerItem
                key={fleet.id}
                className="overflow-hidden rounded-2xl border border-navy-900/10 bg-soft-grey/40 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={fleet.image}
                      alt={`${fleet.name} corporate fleet`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-navy-900/90 px-3 py-1 text-xs font-semibold text-white">
                      {fleet.seating}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-brand-red px-3 py-1 text-[11px] font-bold text-white">
                      {fleet.tier}
                    </span>
                  </div>

                  <div className="p-6">
                    <h2 className="font-display text-2xl font-bold text-navy-900">
                      {fleet.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/85">
                      {fleet.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-navy-900/10 space-y-3">
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-brand-red mb-1.5">
                          Primary Corporate Use Cases
                        </h3>
                        <ul className="space-y-1">
                          {fleet.useCases.map((u) => (
                            <li
                              key={u}
                              className="flex items-center gap-2 text-xs text-charcoal/85"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                              {u}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-navy-900 mb-1.5">
                          Operational Readiness
                        </h3>
                        <ul className="space-y-1">
                          {fleet.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-center gap-2 text-xs text-charcoal/85"
                            >
                              <ShieldCheck className="h-3.5 w-3.5 text-navy-900 shrink-0" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      `Corporate Fleet Requirements - ${fleet.name}`
                    )}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-xs font-semibold text-white hover:bg-brand-red transition-colors"
                  >
                    Request {fleet.name} Allocation
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Fleet Governance & Maintenance */}
          <Reveal className="mt-16 rounded-2xl border border-navy-900/10 bg-soft-grey p-8 sm:p-10">
            <SectionHeader
              eyebrow="Fleet Governance"
              title="Maintenance, Compliance & Allocation Standards"
              subtitle="All vehicle categories are subject to availability and allocated based on your campus shift volume and SLA requirements."
            />
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Preventive Maintenance",
                  desc: "Scheduled servicing, daily pre-trip mechanical checks, and interior sanitization before every shift.",
                },
                {
                  title: "Statutory Document Tracking",
                  desc: "Continuous monitoring and timely renewal of permits, insurance, fitness certificates, and emission norms.",
                },
                {
                  title: "Dedicated Replacement Backup",
                  desc: "Standby vehicles positioned at key hubs to ensure zero disruption to 95%+ OTA and 100% OTD commitments.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-white p-6 border border-navy-900/10"
                >
                  <Wrench className="h-5 w-5 text-brand-red" />
                  <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
