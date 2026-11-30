import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Leaf, ArrowRight, CheckCircle2, Zap } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { SUSTAINABILITY_PILLARS } from "@/data/company";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export const metadata = buildPageMetadata({
  title: "EV & CNG Vehicle Rental | Sustainable Car Rental Services",
  description:
    "JSR Travels' Go Green program integrates Electric Vehicles (EVs), CNG car hire, route optimization, and idle-time telemetry for cleaner corporate vehicle rental.",
  ogTitle: "Go Green EV & CNG Fleet | Sustainable Car Rental – JSR Travels",
  ogDescription:
    "Lower your campus commute footprint with EV and CNG car rental services from JSR Travels Pvt. Ltd.",
  imageUrl: "/images/ev-sustainability.jpg",
  imageAlt: "JSR Travels electric vehicles and corporate shuttle fleet",
  path: "/sustainability",
});

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Go Green Initiative"
        title="Advancing Cleaner Corporate Mobility Across South India"
        subtitle="Supporting enterprise ESG goals through Electric Vehicle (EV) and CNG deployments, optimized route planning, and telemetry-backed idle-time reduction."
        breadcrumb="Sustainability"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <SectionHeader
                eyebrow="Sustainable Fleet Practices"
                title="Practical Decarbonization for Enterprise Commutes"
                subtitle="We combine cleaner vehicle technologies with disciplined route engineering and driver behavior coaching."
              />
              <p className="text-base leading-relaxed text-charcoal/85">
                Corporate employee transportation represents a significant daily
                commute footprint. As part of our Go Green initiative, JSR
                Travels Pvt. Ltd. actively deploys Electric Vehicles (EVs) and
                CNG vehicles while expanding high-capacity shuttle consolidation
                to reduce per-employee road emissions.
              </p>
              <div className="space-y-2.5 pt-2">
                {[
                  "Active EV & CNG vehicle deployment for corporate campuses",
                  "IVMS idle-time monitoring to eliminate unnecessary engine idling",
                  "Residential-cluster routing & 12–50 seater shuttle consolidation",
                  "Eco-driving & preventive maintenance for optimal fuel efficiency",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-navy-900"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-navy-900/10 shadow-xl">
                <Image
                  src="/images/ev-sustainability.jpg"
                  alt="JSR Travels electric vehicles and corporate shuttle at green campus"
                  width={900}
                  height={600}
                  className="w-full h-[350px] sm:h-[410px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-xl p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      EV &amp; CNG Ready Fleet
                    </p>
                    <p className="text-sm font-semibold text-navy-900">
                      Cleaner Campus Commutes With Zero Compromise on Punctuality
                    </p>
                  </div>
                  <Zap className="h-7 w-7 text-emerald-600 shrink-0" />
                </div>
              </div>
            </Reveal>
          </div>

          {/* 6 Pillars Grid */}
          <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SUSTAINABILITY_PILLARS.map((pillar) => (
              <StaggerItem
                key={pillar.title}
                className="rounded-2xl border border-navy-900/10 bg-soft-grey p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-emerald-700 border border-emerald-600/20">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-navy-900">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                  {pillar.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="mt-16 rounded-2xl bg-navy-900 p-8 sm:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Transition Your Campus Commutes to EV &amp; CNG Fleets
              </h2>
              <p className="mt-2 text-sm text-muted-silver max-w-xl">
                Speak with our fleet planning team to explore electric and
                CNG-powered employee transportation options for your locations.
              </p>
            </div>
            <Link
              href="/contact?service=Corporate%20Employee%20Transportation"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-red-dark transition-colors shrink-0"
            >
              Discuss Green Fleet Options
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
