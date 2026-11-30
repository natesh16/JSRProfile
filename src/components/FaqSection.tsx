"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import { HOME_FAQS } from "@/data/company";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1]);

  const toggleItem = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section
      id="car-rental-faq"
      aria-label="Coimbatore Car Rental Frequently Asked Questions"
      className="py-20 sm:py-24 bg-soft-grey border-t border-navy-900/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal>
            <SectionHeader
              eyebrow="Frequently Asked Questions"
              title="Coimbatore Car Rental & Booking FAQs"
              subtitle="Answers on chauffeur-driven car hire, luxury sedans, family SUVs, one-day bookings, and how JSR compares with self-drive options."
            />
          </Reveal>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors shrink-0 self-start md:self-auto"
          >
            Ask Our Booking Desk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {HOME_FAQS.map((faq, index) => {
            const isOpen = openIndices.includes(index);
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-all duration-200 bg-white ${
                  isOpen
                    ? "border-brand-red/35 shadow-md"
                    : "border-navy-900/10 shadow-sm hover:border-navy-900/25"
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-start justify-between gap-4 p-6 text-left"
                  >
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-red/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-red">
                        <HelpCircle className="h-3 w-3" />
                        {faq.tag}
                      </span>
                      <span className="block font-display text-base sm:text-lg font-bold text-navy-900 leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <span
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isOpen
                          ? "border-brand-red bg-brand-red text-white"
                          : "border-navy-900/15 bg-soft-grey text-navy-900"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-charcoal/85 border-t border-navy-900/5 pt-4">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
