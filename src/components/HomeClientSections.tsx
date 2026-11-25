"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Phone,
  ShieldCheck,
  Radio,
  FileCheck2,
  Route,
  Cpu,
  Award,
  Clock,
  Sparkles,
} from "lucide-react";
import {
  COMPANY,
  KEY_STATS,
  SERVICES,
  FLEET_CATEGORIES,
  CORPORATE_CLIENTS,
  OUR_GOALS,
  COMPLIANCE_STATUTORY,
} from "@/data/company";
import {
  AnimatedCounter,
  Reveal,
  StaggerGroup,
  StaggerItem,
  GsapParallax,
} from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";
import { ServiceIcon } from "./ServiceIcon";
import { OrgChartFlow } from "./OrgChartFlow";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Cluster Mapping & Shift Sync",
    description:
      "Routes are engineered around employee residential locations and synchronized with 24/7 IT, BPO, and industrial shift timings.",
    icon: Route,
  },
  {
    step: "02",
    title: "Pre-Trip Safety & Breathalyzer",
    description:
      "Mandatory daily breathalyzer screening, vehicle inspection, and road-safety briefings before every vehicle leaves the hub.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Live GPS, IVMS & Camera Telemetry",
    description:
      "Real-time tracking via Info Track: Attic IVMS and in-cab cameras monitoring speed, harsh braking, and driver alertness.",
    icon: Radio,
  },
  {
    step: "04",
    title: "Digital Trip Sheets & SLA Audit",
    description:
      "100% mobile-app trip verification submitted daily to clients with 95%+ OTA & 100% OTD performance governance.",
    icon: FileCheck2,
  },
];

const WHY_CHOOSE_JSR = [
  {
    title: "Own-Cum-Driver Accountability",
    description:
      "Commenced our fleets with an own-cum-driver model and zero sub-vendor dependency for consistent service discipline.",
    icon: Award,
  },
  {
    title: "Financially Independent Operations",
    description:
      "Strong financial standing ensures weekly, fortnightly, and monthly driver payouts well before client invoice clearance.",
    icon: CheckCircle2,
  },
  {
    title: "24/7 Centralized Command & QRT",
    description:
      "Round-the-clock transport desk backed by a dedicated Quick Response Team (QRT) vehicle for surprise site audits.",
    icon: Clock,
  },
  {
    title: "Inclusive & Green Fleet Readiness",
    description:
      "Trained female chauffeurs alongside active EV and CNG fleet deployments supporting enterprise ESG goals.",
    icon: Sparkles,
  },
];

export function HomeClientSections() {
  return (
    <>
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[86vh] flex items-center overflow-hidden bg-navy-950 text-white">
        {/* Background Image with subtle Ken Burns / parallax */}
        <motion.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero-fleet.jpg"
            alt="JSR Travels corporate fleet outside modern South Indian IT campus"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/88 to-navy-900/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/35" />
        </motion.div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-brand-red animate-pulse" />
                ISO Certified • Est. 2018 • South India Enterprise Mobility
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]"
              >
                Smarter Corporate Mobility.{" "}
                <span className="text-brand-red-light">
                  Safer Employee Journeys.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="max-w-2xl text-base sm:text-xl leading-relaxed text-slate-200"
              >
                Delivering reliable, technology-enabled employee transportation
                and corporate mobility solutions across South India.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-brand-red px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-lg shadow-brand-red/25 transition-all hover:bg-brand-red-dark hover:-translate-y-0.5"
                >
                  Request a Business Proposal
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
                >
                  Explore Our Solutions
                </Link>
              </motion.div>
            </div>

            {/* Right Executive Glass Card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="lg:col-span-4 hidden lg:block"
            >
              <div className="glass-panel-dark rounded-2xl p-6 space-y-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-red-light">
                    Enterprise Readiness
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    24/7 Active
                  </span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        1,400+ Operational Fleet
                      </p>
                      <p className="text-xs text-muted-silver">
                        4-seater sedans to 50-seater luxury coaches
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        95%+ OTA &amp; 100% OTD
                      </p>
                      <p className="text-xs text-muted-silver">
                        Daily GPS &amp; digital trip-sheet compliance
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        4 South India Hubs
                      </p>
                      <p className="text-xs text-muted-silver">
                        Coimbatore • Chennai • Bengaluru • Hyderabad
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-muted-silver">
                  <span>Direct Enterprise Desk</span>
                  <a
                    href={COMPANY.phoneHref}
                    className="font-bold text-white hover:text-brand-red-light transition-colors"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#company-intro"
          aria-label="Scroll to company overview"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs font-medium text-white/70 hover:text-white transition-colors"
        >
          <span className="uppercase tracking-[0.2em] text-[10px]">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section id="company-intro" className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Corporate Identity"
                title="Built for Enterprise Scale, Discipline & Trust"
                subtitle="Established in 2018, JSR Travels Pvt. Ltd. partners with IT, ITES/BPO, manufacturing, banking, and government enterprises to deliver safe, punctual, and technology-monitored employee transportation."
              />
              <p className="text-sm sm:text-base leading-relaxed text-charcoal/85">
                Backed by 18+ years of combined leadership expertise and an
                own-cum-driver operating model with zero sub-vendor dependency,
                we manage end-to-end daily commutes, dedicated corporate fleets,
                and executive mobility from our 5,500 sq. ft. operations
                headquarters in Coimbatore.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {[
                  "IT & ITES / BPO",
                  "Manufacturing Units",
                  "Banking & Financial",
                  "Government Departments",
                ].map((sector) => (
                  <span
                    key={sector}
                    className="rounded-lg border border-navy-900/10 bg-soft-grey px-3.5 py-1.5 text-xs font-semibold text-navy-900"
                  >
                    {sector}
                  </span>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-red hover:text-brand-red-dark transition-colors"
                >
                  Read Our Corporate Profile &amp; Leadership
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl shadow-xl border border-navy-900/10">
                <GsapParallax>
                  <Image
                    src="/images/executive-chauffeur.jpg"
                    alt="Uniformed JSR Travels corporate chauffeur beside executive sedan"
                    width={900}
                    height={620}
                    className="w-full h-[360px] sm:h-[430px] object-cover"
                  />
                </GsapParallax>
                <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-xl p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-red">
                      Smile With Every Mile
                    </p>
                    <p className="text-sm font-semibold text-navy-900">
                      Uniformed, Verified &amp; Suraksha-Trained Chauffeurs
                    </p>
                  </div>
                  <ShieldCheck className="h-8 w-8 text-navy-900 shrink-0" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. ANIMATED BUSINESS STATISTICS */}
      <section className="py-20 bg-navy-900 text-white relative overflow-hidden">
        <div className="bg-navy-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Operational Scale"
              title="Verified Capacity Across South India"
              subtitle="Numbers grounded in our active enterprise operations, dedicated infrastructure, and daily SLA governance."
              align="center"
              theme="dark"
            />
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {KEY_STATS.map((stat) => (
              <StaggerItem
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-colors hover:border-brand-red/50 hover:bg-white/[0.08]"
              >
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <h3 className="mt-2 text-base font-bold text-brand-red-light">
                  {stat.label}
                </h3>
                <p className="mt-1.5 text-sm text-muted-silver leading-relaxed">
                  {stat.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. CORE BUSINESS SOLUTIONS */}
      <section className="py-20 sm:py-24 bg-soft-grey bg-corporate-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Enterprise Solutions"
              title="Comprehensive Corporate Mobility Services"
              subtitle="Tailored transportation programs designed for HR, Admin, and Procurement teams."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors shrink-0 self-start md:self-auto"
            >
              View All 9 Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((service) => (
              <StaggerItem key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-navy-900/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-xl"
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white transition-colors group-hover:bg-brand-red">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-navy-900 group-hover:text-brand-red transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-navy-900/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-navy-900">
                    <span>{service.fleetFit.split(",")[0]}</span>
                    <ArrowRight className="h-4 w-4 text-brand-red transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. EMPLOYEE TRANSPORTATION WORKFLOW */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Operational Workflow"
              title="How Our Employee Transportation Works"
              subtitle="A disciplined, four-stage execution cycle ensuring punctuality, passenger safety, and transparent client reporting."
              align="center"
            />
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.step}
                  className="relative rounded-2xl border border-navy-900/10 bg-soft-grey p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-extrabold text-brand-red/25">
                      {item.step}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {item.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. FLEET CATEGORIES PREVIEW */}
      <section className="py-20 sm:py-24 bg-soft-grey">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Fleet Spectrum"
              title="4-Seaters to 50-Seater Corporate Coaches"
              subtitle="Economy, executive, and high-capacity vehicles maintained under strict compliance and daily inspection protocols."
            />
            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 rounded-xl border border-navy-900/20 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white transition-colors shrink-0 self-start md:self-auto"
            >
              Explore Full Fleet
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FLEET_CATEGORIES.slice(0, 4).map((fleet) => (
              <StaggerItem
                key={fleet.id}
                className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition-all hover:shadow-lg"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={fleet.image}
                    alt={`${fleet.name} corporate fleet category`}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-navy-900/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {fleet.seating}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                    {fleet.tier}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-navy-900">
                    {fleet.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal/80">
                    {fleet.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 7. TECHNOLOGY, SAFETY & COMPLIANCE */}
      <section className="py-20 sm:py-24 bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <Image
                  src="/images/command-center.jpg"
                  alt="JSR Travels centralized GPS and IVMS monitoring command center"
                  width={900}
                  height={620}
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-red-light">
                      Info Track: Attic IVMS &amp; In-Cab Cameras
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Centralized 24/7 Transport Desk &amp; QRT Audit Vehicle
                    </p>
                  </div>
                  <Cpu className="h-7 w-7 text-brand-red-light shrink-0" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Safety & Technology"
                title="Technology-Monitored Safety at Every Mile"
                subtitle="We combine strict human governance with real-time IVMS telemetry and camera-based driver monitoring."
                theme="dark"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Daily Breathalyzer Screening",
                  "Suraksha Driver Induction",
                  "Quarterly POSH Training",
                  "Speed & Harsh Braking Alerts",
                  "Camera Fatigue & Distraction Alerts",
                  "100% Mobile App Trip Sheets",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/95"
                  >
                    <ShieldCheck className="h-4 w-4 text-brand-red shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/safety-technology"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-red-dark transition-colors"
                >
                  Explore Safety &amp; Tech Stack
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/sustainability"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  EV &amp; CNG Sustainability
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. CORPORATE CLIENT PORTFOLIO PREVIEW */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Trusted By Enterprises"
              title="Partnering With Leading Global & Indian Organizations"
              subtitle="Serving 40+ corporate locations across IT, healthcare, BFSI, manufacturing, and government institutions."
              align="center"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CORPORATE_CLIENTS.slice(0, 18).map((client) => (
              <StaggerItem
                key={client.name}
                className="group flex flex-col items-center justify-center rounded-xl border border-navy-900/10 bg-soft-grey/60 px-4 py-5 text-center transition-all hover:bg-white hover:border-navy-900/25 hover:shadow-md"
              >
                <span
                  className="h-2 w-8 rounded-full mb-2.5 opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: client.accent }}
                />
                <span className="font-display text-sm font-bold text-navy-900">
                  {client.name}
                </span>
                <span className="mt-1 text-[10px] font-medium text-charcoal/65">
                  {client.sector}
                </span>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-10 text-center">
            <Link
              href="/clients"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-red hover:text-brand-red-dark transition-colors"
            >
              View All {CORPORATE_CLIENTS.length} Corporate Clients
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. OUR GOALS, COMPLIANCE & ORGANIZATION STRUCTURE */}
      <section className="py-20 sm:py-24 bg-soft-grey">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Our Goals + Compliance & Statutory */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <Reveal className="rounded-2xl border border-navy-900/10 bg-white p-7 sm:p-8 shadow-sm">
              <SectionHeader
                eyebrow="Our Goals"
                title="Driven by Safety, Punctuality & QRT Audits"
              />
              <ul className="mt-6 space-y-3.5">
                {OUR_GOALS.map((goal) => (
                  <li key={goal.title} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-navy-900">
                        {goal.title}
                      </p>
                      <p className="text-xs sm:text-sm text-charcoal/80">
                        {goal.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.1}
              className="rounded-2xl border border-navy-900/10 bg-white p-7 sm:p-8 shadow-sm"
            >
              <SectionHeader
                eyebrow="Compliance & Statutory"
                title="95%+ OTA & 100% OTD Daily Governance"
              />
              <ul className="mt-6 space-y-3.5">
                {COMPLIANCE_STATUTORY.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-navy-900">
                        {item.title}
                      </p>
                      <p className="text-xs sm:text-sm text-charcoal/80">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Animated Organization Structure Flow Graph */}
          <div>
            <Reveal>
              <SectionHeader
                eyebrow="Organization Structure"
                title="Dedicated Enterprise Command & Governance Hierarchy"
                subtitle="Structured reporting from Founders / Directors through Operations, HR & Statutory, Finance, Site Managers, Trackers, and Compliance Supervisors."
                align="center"
              />
            </Reveal>
            <div className="mt-10">
              <OrgChartFlow />
            </div>
          </div>

          <div>
            <Reveal>
              <SectionHeader
                eyebrow="Regional Footprint"
                title="Operational Presence Across South India"
                subtitle="Dedicated site managers, trackers, and fleet hubs across four major enterprise corridors."
              />
            </Reveal>
            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY.locations.map((loc) => (
                <StaggerItem
                  key={loc.city}
                  className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-2.5 text-brand-red font-bold text-xs uppercase tracking-wider">
                    <MapPin className="h-4 w-4" />
                    <span>{loc.role}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-navy-900">
                    {loc.city}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                    {loc.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <div>
            <Reveal>
              <SectionHeader
                eyebrow="The JSR Advantage"
                title="Why Corporate Decision-Makers Choose JSR Travels"
              />
            </Reveal>
            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_JSR.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem
                    key={item.title}
                    className="rounded-2xl border border-navy-900/10 bg-white p-6"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                      {item.description}
                    </p>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 10. BUSINESS ENQUIRY CTA */}
      <section className="py-20 bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-brand-red/15 to-transparent pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="rounded-3xl border border-white/15 bg-white/5 p-8 sm:p-12 lg:p-16 backdrop-blur-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-brand-red-light">
                Partner With JSR Travels
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Upgrade Your Corporate Employee Transportation?
              </h2>
              <p className="text-base text-muted-silver leading-relaxed">
                Speak with our enterprise mobility team for custom route
                planning, dedicated fleet allocation, or corporate car rental
                proposals across South India.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-7 py-4 text-sm font-semibold text-white shadow-lg hover:bg-brand-red-dark transition-colors"
              >
                Request a Business Proposal
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-red-light" />
                {COMPANY.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
