import React from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  Phone,
  ArrowRight,
  ShieldCheck,
  Leaf,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { OrgChartFlow } from "@/components/OrgChartFlow";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  AnimatedCounter,
} from "@/components/MotionPrimitives";
import {
  COMPANY,
  DIRECTORS,
  MILESTONES,
  CORE_VALUES,
} from "@/data/company";

export const metadata = buildPageMetadata({
  title: "JSR Profile Page & Company Overview | Car Rental Company Since 2018",
  description:
    "Read the JSR Profile Page overview: an ISO-certified car rental company operating 1,400+ vehicles for corporate car rental, long term car rental, and employee mobility across South India.",
  ogTitle: "About JSR Travels | Official JSR Profile Page & Car Rental Company",
  ogDescription:
    "Established in 2018, JSR Travels Pvt. Ltd. operates 1,400+ vehicles across Coimbatore, Chennai, Bengaluru, and Hyderabad with zero sub-vendor dependency.",
  imageUrl: "/images/executive-chauffeur.jpg",
  imageAlt: "JSR Travels uniformed chauffeur beside corporate sedan",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate Profile"
        title="Engineered for Enterprise Reliability Since 2018"
        subtitle="Led by founders with 18+ years of combined industry expertise, JSR Travels Pvt. Ltd. delivers disciplined, technology-enabled employee transportation across South India."
        breadcrumb="About JSR"
      />

      {/* Company Overview + Infrastructure */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-7 space-y-5">
              <SectionHeader
                eyebrow="Company Overview"
                title="From 10 Owned Vehicles to 1,400+ Fleet Operations"
              />
              <p className="text-base leading-relaxed text-charcoal/85">
                Established in 2018 and incorporated as a Private Limited
                company (CIN: {COMPANY.cin}), JSR Travels Pvt. Ltd. has grown
                into a trusted corporate mobility partner serving 40+ enterprise
                locations across Coimbatore, Chennai, Bengaluru, and Hyderabad.
              </p>
              <p className="text-base leading-relaxed text-charcoal/85">
                Unlike aggregator-dependent vendors, JSR Travels commenced its
                operations on an own-cum-driver model with zero sub-vendor
                dependency. Backed by strong financial standing, we manage
                weekly, fortnightly, and monthly driver settlements well ahead
                of client invoice clearance—ensuring high chauffeur retention,
                discipline, and uninterrupted shift coverage.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                {[
                  "ISO Certified Quality Management",
                  "5,500 sq. ft. Coimbatore HQ",
                  "Own-Cum-Driver Accountability",
                  "100% Mobile App Transparency",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 rounded-xl bg-soft-grey px-4 py-3 text-sm font-semibold text-navy-900"
                  >
                    <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0" />
                    {point}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-2xl bg-navy-900 p-8 text-white space-y-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <Building2 className="h-6 w-6 text-brand-red-light" />
                  <h3 className="font-display text-xl font-bold">
                    Operational Infrastructure
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-5 border-t border-white/10 pt-5">
                  <div>
                    <div className="font-display text-3xl font-extrabold">
                      <AnimatedCounter value={5500} suffix="" />
                    </div>
                    <p className="text-xs text-muted-silver mt-1">
                      Sq. Ft. Corporate Office in Saravanampatti / Keeranatham
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold">
                      <AnimatedCounter value={1400} suffix="+" />
                    </div>
                    <p className="text-xs text-muted-silver mt-1">
                      Vehicles in Active Corporate Operations
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold">
                      <AnimatedCounter value={40} suffix="+" />
                    </div>
                    <p className="text-xs text-muted-silver mt-1">
                      Enterprise Locations Served
                    </p>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold">
                      <AnimatedCounter value={18} suffix="+" />
                    </div>
                    <p className="text-xs text-muted-silver mt-1">
                      Years Combined Director Experience
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-silver border-t border-white/10 pt-4 leading-relaxed">
                  Registered Office: {COMPANY.address.full}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section className="py-20 bg-soft-grey">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="rounded-2xl border border-navy-900/10 bg-white p-8 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal/85">
                To be South India&apos;s most trusted and technology-driven
                corporate mobility partner—bringing every client and employee to
                their destination safely, punctually, and comfortably with a
                smile with every mile.
              </p>
            </Reveal>

            <Reveal
              delay={0.1}
              className="rounded-2xl border border-navy-900/10 bg-white p-8 shadow-sm"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal/85">
                To deliver zero-compromise employee transportation and fleet
                management through rigorous safety training, 100% digital
                transparency, owned fleet reliability, and responsive 24/7
                enterprise support at competitive value.
              </p>
            </Reveal>
          </div>

          <div>
            <SectionHeader
              eyebrow="Core Values"
              title="Principles That Govern Every Trip"
            />
            <StaggerGroup className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_VALUES.map((val) => (
                <StaggerItem
                  key={val.title}
                  className="rounded-2xl border border-navy-900/10 bg-white p-6"
                >
                  <HeartHandshake className="h-6 w-6 text-brand-red" />
                  <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {val.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Interactive Journey Timeline */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Our Journey"
              title="Milestones Since 2018"
              subtitle="Steady, asset-backed growth focused on safety, compliance, and corporate client trust."
              align="center"
            />
          </Reveal>

          <div className="mt-14 relative max-w-4xl mx-auto">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-navy-900/15 -translate-x-1/2" />
            <div className="space-y-10">
              {MILESTONES.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <Reveal
                    key={item.year}
                    delay={idx * 0.05}
                    className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-6 ${
                      isEven ? "sm:flex-row" : "sm:flex-row-reverse"
                    }`}
                  >
                    <div className="pl-12 sm:pl-0 sm:w-1/2 sm:px-8">
                      <div className="rounded-2xl border border-navy-900/10 bg-soft-grey p-6 shadow-sm">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-2xl font-extrabold text-brand-red">
                            {item.year}
                          </span>
                          {item.highlight && (
                            <span className="rounded-full bg-navy-900 px-3 py-0.5 text-[11px] font-semibold text-white">
                              {item.highlight}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-navy-900">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="absolute left-4 sm:left-1/2 top-6 sm:top-1/2 h-4 w-4 -translate-x-1/2 sm:-translate-y-1/2 rounded-full border-4 border-white bg-brand-red shadow" />
                    <div className="hidden sm:block sm:w-1/2" />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Management & Directors */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Leadership"
              title="Board of Directors"
              subtitle="Hands-on leadership combining 18+ years of corporate fleet operations, statutory governance, and enterprise client management."
              theme="dark"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {DIRECTORS.map((director) => (
              <StaggerItem
                key={director.name}
                className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red font-display text-xl font-bold text-white shadow-lg">
                      {director.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {director.name}
                      </h3>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-red-light">
                        {director.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-silver">
                    {director.focus}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {director.bio}
                  </p>
                </div>
                {director.phone && (
                  <a
                    href={`tel:${director.phone.replace(/\s+/g, "")}`}
                    className="mt-6 pt-4 border-t border-white/10 inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-brand-red-light transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-brand-red-light" />
                    {director.phone}
                  </a>
                )}
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Organizational Structure & Sustainability Link */}
      <section className="py-20 bg-soft-grey">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <Reveal>
              <SectionHeader
                eyebrow="Governance"
                title="Organization Structure"
                subtitle="Clear accountability from Founders / Directors across HR & Statutory, Operations Management, Finance, Site Managers, Trackers, and Compliance Supervisors."
              />
            </Reveal>

            <div className="mt-10">
              <OrgChartFlow />
            </div>
          </div>

          <Reveal className="rounded-2xl border border-navy-900/10 bg-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-700 shrink-0">
                <Leaf className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Go Green &amp; Safety-First Culture
                </h3>
                <p className="mt-1 text-sm text-charcoal/80 max-w-2xl">
                  Learn how our EV &amp; CNG deployments, female driver
                  initiatives, and IVMS safety governance support your
                  organization&apos;s ESG and duty-of-care standards.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/safety-technology"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-xs font-semibold text-white hover:bg-navy-800 transition-colors"
              >
                <ShieldCheck className="h-4 w-4" />
                Safety &amp; Tech
              </Link>
              <Link
                href="/sustainability"
                className="inline-flex items-center gap-2 rounded-xl border border-navy-900/20 px-5 py-3 text-xs font-semibold text-navy-900 hover:bg-soft-grey transition-colors"
              >
                Sustainability
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
