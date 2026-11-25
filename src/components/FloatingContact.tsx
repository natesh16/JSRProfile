"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <a
        href={COMPANY.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with JSR Travels"
        className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all hover:bg-emerald-700 hover:scale-105"
      >
        <MessageSquare className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Desk</span>
      </a>
      <Link
        href="/contact"
        aria-label="Request a Business Proposal"
        className="inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all hover:bg-brand-red-dark hover:scale-105"
      >
        <Phone className="h-4 w-4" />
        <span>Request Proposal</span>
      </Link>
    </div>
  );
}
