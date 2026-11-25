"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  ShieldCheck,
  Calculator,
  Briefcase,
  ClipboardCheck,
  MapPinned,
  UserCheck,
} from "lucide-react";

interface OrgNodeProps {
  title: string;
  subtitle?: string;
  tone?: "red" | "navy" | "charcoal";
  delay?: number;
  icon?: React.ReactNode;
}

function OrgNode({
  title,
  subtitle,
  tone = "charcoal",
  delay = 0,
  icon,
}: OrgNodeProps) {
  const toneClasses = {
    red: "bg-brand-red text-white border-brand-red shadow-md shadow-brand-red/20",
    navy: "bg-navy-900 text-white border-navy-900 shadow-md",
    charcoal:
      "bg-charcoal text-white border-charcoal/80 shadow-sm hover:border-brand-red/60",
  }[tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      className={`relative z-10 flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-center transition-colors ${toneClasses}`}
    >
      {icon && <span className="shrink-0 opacity-90">{icon}</span>}
      <div>
        <div className="font-display text-xs sm:text-sm font-bold leading-tight">
          {title}
        </div>
        {subtitle && (
          <div className="mt-0.5 text-[10px] font-medium opacity-80">
            {subtitle}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function VerticalFlowArrow({ delay = 0 }: { delay?: number }) {
  return (
    <div className="flex flex-col items-center py-1" aria-hidden="true">
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay }}
        style={{ originY: 0 }}
        className="h-5 w-0.5 bg-navy-900/35 relative"
      >
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-0 w-0 border-x-4 border-x-transparent border-t-[5px] border-t-navy-900/50" />
      </motion.div>
    </div>
  );
}

export function OrgChartFlow() {
  return (
    <div className="rounded-3xl border border-navy-900/10 bg-white p-5 sm:p-8 lg:p-10 shadow-sm overflow-hidden">
      {/* Top Executive Root */}
      <div className="mx-auto max-w-xs">
        <OrgNode
          title="Founders / Directors"
          subtitle="Executive Governance"
          tone="red"
          icon={<Briefcase className="h-4 w-4" />}
        />
      </div>

      {/* Animated Branching Connector Lines (Desktop) */}
      <div className="hidden md:block relative mx-auto max-w-4xl h-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 800 40"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Center vertical drop */}
          <motion.line
            x1="400"
            y1="0"
            x2="400"
            y2="40"
            stroke="#101C2C"
            strokeOpacity="0.35"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          />
          {/* Horizontal distributor bar */}
          <motion.path
            d="M 133 40 L 133 18 L 667 18 L 667 40"
            stroke="#101C2C"
            strokeOpacity="0.35"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
          />
        </svg>
      </div>

      <div className="md:hidden">
        <VerticalFlowArrow />
      </div>

      {/* 3 Main Columns Matching PPT Page 3 */}
      <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-start">
        {/* Left Column: HR & Statutory */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[230px]">
            <OrgNode
              title="HR & Statutory"
              tone="red"
              delay={0.1}
              icon={<UserCheck className="h-4 w-4" />}
            />
          </div>
          <VerticalFlowArrow delay={0.15} />
          <div className="w-full max-w-[230px]">
            <OrgNode title="In-House Audit Team" tone="charcoal" delay={0.2} />
          </div>
        </div>

        {/* Center Operations Spine */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[240px]">
            <OrgNode title="General Manager" tone="red" delay={0.1} />
          </div>
          <VerticalFlowArrow delay={0.15} />
          <div className="w-full max-w-[240px]">
            <OrgNode title="Asst. General Manager" tone="red" delay={0.2} />
          </div>
          <VerticalFlowArrow delay={0.25} />
          <div className="w-full max-w-[240px]">
            <OrgNode title="Senior Manager" tone="red" delay={0.3} />
          </div>
          <VerticalFlowArrow delay={0.35} />
          <div className="w-full max-w-[240px]">
            <OrgNode title="Key Account Manager" tone="navy" delay={0.4} />
          </div>
          <VerticalFlowArrow delay={0.45} />
          <div className="w-full max-w-[240px]">
            <OrgNode title="Operation Manager" tone="charcoal" delay={0.5} />
          </div>
        </div>

        {/* Right Column: Finance Department */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[230px]">
            <OrgNode
              title="Finance Department"
              tone="red"
              delay={0.1}
              icon={<Calculator className="h-4 w-4" />}
            />
          </div>
          <VerticalFlowArrow delay={0.15} />
          <div className="w-full max-w-[230px]">
            <OrgNode title="Accounts and Audit" tone="charcoal" delay={0.2} />
          </div>
        </div>
      </div>

      {/* Connector down into Site Execution Tier */}
      <div className="mx-auto max-w-5xl flex justify-center">
        <VerticalFlowArrow delay={0.55} />
      </div>

      {/* Site & Compliance Cross-Linked Tier (Matching PPT Page 3 Bottom Grid) */}
      <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Site In-Charge -> Supervisors */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[230px] relative">
            <OrgNode
              title="Site In-Charge"
              tone="charcoal"
              delay={0.55}
              icon={<MapPinned className="h-4 w-4" />}
            />
            {/* Horizontal link to Site Manager on desktop */}
            <div
              className="hidden md:block absolute top-1/2 -right-6 w-6 h-0.5 bg-brand-red/60"
              aria-hidden="true"
            />
          </div>
          <VerticalFlowArrow delay={0.6} />
          <div className="w-full max-w-[230px]">
            <OrgNode
              title="Supervisors"
              tone="charcoal"
              delay={0.65}
              icon={<Users className="h-4 w-4" />}
            />
          </div>
        </div>

        {/* Site Manager -> Trackers */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[240px]">
            <OrgNode title="Site Manager" tone="navy" delay={0.55} />
          </div>
          <VerticalFlowArrow delay={0.6} />
          <div className="w-full max-w-[240px]">
            <OrgNode title="Trackers" subtitle="24/7 Live Monitoring" tone="charcoal" delay={0.65} />
          </div>
        </div>

        {/* Compliance In-Charge -> Supervisors */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[230px] relative">
            {/* Horizontal link from Site Manager on desktop */}
            <div
              className="hidden md:block absolute top-1/2 -left-6 w-6 h-0.5 bg-brand-red/60"
              aria-hidden="true"
            />
            <OrgNode
              title="Compliance In-Charge"
              tone="charcoal"
              delay={0.55}
              icon={<ShieldCheck className="h-4 w-4" />}
            />
          </div>
          <VerticalFlowArrow delay={0.6} />
          <div className="w-full max-w-[230px]">
            <OrgNode
              title="Supervisors"
              tone="charcoal"
              delay={0.65}
              icon={<ClipboardCheck className="h-4 w-4" />}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
