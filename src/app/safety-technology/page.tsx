import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Radio,
  Camera,
  Gauge,
  FileCheck2,
  AlertTriangle,
  ArrowRight,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { SAFETY_INITIATIVES, TECH_INITIATIVES, OUR_GOALS, COMPLIANCE_STATUTORY } from "@/data/company";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export const metadata = buildPageMetadata({
  title: "Safety & GPS Technology | Chauffeur Driven Car Rental Governance",
  description:
    "Safe chauffeur driven car rental and vehicle rental backed by daily breathalyzer screening, Suraksha induction, POSH training, Info Track IVMS, and 24/7 GPS tracking.",
  ogTitle: "Safety & GPS Telemetry | Chauffeur Driven Car Rental – JSR Travels",
  ogDescription:
    "Explore how Info Track IVMS, in-cab cameras, and Suraksha driver training make JSR Travels a safer car rental company across South India.",
  imageUrl: "/images/command-center.jpg",
  imageAlt: "JSR Travels 24/7 GPS and IVMS fleet command center",
  path: "/safety-technology",
});

const INTEGRATED_FLOW = [
  {
    stage: "01. Pre-Trip Gate",
    title: "Breathalyzer, Briefing & Vehicle Check",
    desc: "Drivers undergo daily alcohol screening, Suraksha road-safety briefing, and vehicle compliance verification before dispatch.",
    icon: ShieldCheck,
  },
  {
    stage: "02. In-Cab Telemetry",
    title: "IVMS & Camera Monitoring",
    desc: "Info Track: Attic IVMS & in-cab cameras track speed, harsh braking, acceleration, idle time, lane shifts, and driver alertness.",
    icon: Camera,
  },
  {
    stage: "03. Live Command Desk",
    title: "24/7 Alerts & QRT Response",
    desc: "Real-time warning signals route to our centralized transport desk, backed by a dedicated QRT vehicle for on-ground audits.",
    icon: Radio,
  },
  {
    stage: "04. Client Reporting",
    title: "Digital Trip Sheets & SLA Audit",
    desc: "100% mobile-app trip sheets collected, verified, and submitted daily to clients against 95%+ OTA & 100% OTD benchmarks.",
    icon: FileCheck2,
  },
];

export default function SafetyTechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety & Technology"
        title="Where Rigorous Driver Governance Meets Real-Time Telemetry"
        subtitle="Safety is engineered into every trip through Suraksha induction, daily breathalyzer checks, Info Track IVMS, and camera-based driver behavior monitoring."
        breadcrumb="Safety & Technology"
      />

      {/* Integrated Safety + Tech Architecture Diagram */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <SectionHeader
                eyebrow="Integrated Architecture"
                title="How Safety & Technology Work Together"
                subtitle="Every vehicle and chauffeur operates inside a closed-loop monitoring framework from pre-shift check-in to daily client MIS submission."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  { icon: Gauge, label: "Speed & Harsh Braking Alerts" },
                  { icon: AlertTriangle, label: "Excess Acceleration & Lane Alerts" },
                  { icon: Camera, label: "Yawning & Eye-Blink Detection" },
                  { icon: Cpu, label: "100% Mobile App Trip Sheets" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-navy-900/10 bg-soft-grey px-4 py-3 text-sm font-semibold text-navy-900"
                    >
                      <Icon className="h-4 w-4 text-brand-red shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-navy-900/10 shadow-xl">
                <Image
                  src="/images/command-center.jpg"
                  alt="JSR Travels 24/7 GPS and IVMS monitoring command center"
                  width={900}
                  height={600}
                  className="w-full h-[340px] sm:h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-red-light">
                    24/7 Centralized Transport Desk
                  </p>
                  <p className="text-sm font-semibold mt-1">
                    Live GPS tracking, IVMS telemetry &amp; dedicated QRT
                    surprise audit vehicle
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* 4-Stage Visual Flow */}
          <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {INTEGRATED_FLOW.map((step) => {
              const Icon = step.icon;
              return (
                <StaggerItem
                  key={step.stage}
                  className="rounded-2xl border border-navy-900/10 bg-soft-grey p-6 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                      {step.stage}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                    {step.desc}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Safety Initiatives Grid */}
      <section className="py-20 bg-soft-grey">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Safety Aspects"
              title="Comprehensive Safety & Driver Governance"
              subtitle="Suraksha induction, daily breathalyzer monitoring, quarterly POSH training, route diversion mock drills, and stop-work emergency protocols."
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SAFETY_INITIATIVES.map((item) => (
              <StaggerItem
                key={item.title}
                className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <ShieldCheck className="h-6 w-6 text-brand-red" />
                  <span className="rounded-full bg-soft-grey px-3 py-1 text-[10px] font-bold text-navy-900">
                    {item.cadence}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  {item.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Compliance & Statutory + Our Goals */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div>
            <Reveal>
              <SectionHeader
                eyebrow="Compliance & Statutory"
                title="Daily Site Compliance & Trip Sheet Governance"
                subtitle="Scrupulous daily monitoring across every site to achieve 95%+ OTA and 100% OTD with complete statutory readiness."
              />
            </Reveal>
            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {COMPLIANCE_STATUTORY.map((item, idx) => (
                <StaggerItem
                  key={item.title}
                  className="rounded-2xl border border-navy-900/10 bg-soft-grey p-6"
                >
                  <span className="font-display text-xs font-extrabold uppercase tracking-wider text-brand-red">
                    Standard 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {item.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <div>
            <Reveal>
              <SectionHeader
                eyebrow="Our Goals"
                title="Operational Commitments & Service Benchmarks"
                subtitle="Measurable daily practices that keep employee commutes safe, punctual, and transparent."
              />
            </Reveal>
            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {OUR_GOALS.map((goal) => (
                <StaggerItem
                  key={goal.title}
                  className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                    {goal.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {goal.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Technology Stack Grid */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Digital Operations"
              title="Technology & Telemetry Capabilities"
              subtitle="End-to-end visibility across fleet health, driver behavior, and daily trip compliance."
              theme="dark"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TECH_INITIATIVES.map((tech) => (
              <StaggerItem
                key={tech.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <CheckCircle2 className="h-5 w-5 text-brand-red-light" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {tech.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-silver">
                  {tech.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl border border-white/15 bg-white/5 p-8">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Request a Safety &amp; Compliance Walkthrough
              </h3>
              <p className="mt-1 text-sm text-muted-silver">
                Review our Suraksha training curriculum, IVMS alert workflows,
                and statutory audit checklist.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-red-dark transition-colors shrink-0"
            >
              Schedule a Briefing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
