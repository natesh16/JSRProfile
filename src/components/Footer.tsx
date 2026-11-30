import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import { COMPANY, NAV_ITEMS, SERVICES } from "@/data/company";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-44 sm:px-6 lg:px-8 sm:pb-40">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Positioning */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-muted-silver max-w-sm">
              {COMPANY.positioning}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/90">
              <ShieldCheck className="h-4 w-4 text-brand-red" />
              ISO Certified • Est. {COMPANY.established} • CIN: {COMPANY.cin}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-silver">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Solutions */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Core Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-silver">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hubs */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Corporate Headquarters
            </h3>
            <div className="space-y-3 text-sm text-muted-silver">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-1" />
                <span>
                  {COMPANY.address.line1}
                  <br />
                  {COMPANY.address.line2}
                  <br />
                  {COMPANY.address.region}
                </span>
              </div>
              <a
                href={COMPANY.phoneHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-red shrink-0" />
                <span>{COMPANY.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-brand-red shrink-0" />
                <span>{COMPANY.email}</span>
              </a>
            </div>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-red-light hover:text-white transition-colors"
              >
                Submit Business Enquiry
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 text-xs text-muted-silver">
          <div className="flex flex-col flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {COMPANY.name} All rights reserved.
            </p>
            <p className="text-center sm:text-right">
              Operational Hubs: Coimbatore • Chennai • Bengaluru • Hyderabad
            </p>
          </div>

          {/* Design & Development Credit — own centered row, always clear of floating contact buttons */}
          <div className="mt-4 flex justify-center pt-4 border-t border-white/5">
            <a
              href="https://natesh.online"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-light"
            >
              <span>
                Design &amp; Development by{" "}
                <span className="font-semibold text-white/90 transition-colors group-hover:text-brand-red-light">
                  natesh.online
                </span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
