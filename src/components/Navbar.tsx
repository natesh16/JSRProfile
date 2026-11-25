"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, Mail, ArrowRight, MapPin } from "lucide-react";
import { COMPANY, NAV_ITEMS } from "@/data/company";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Enterprise Top Utility Bar */}
      <div className="hidden bg-navy-900 text-white/85 text-xs border-b border-white/10 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-muted-silver">
              <MapPin className="h-3.5 w-3.5 text-brand-red" />
              Coimbatore • Chennai • Bengaluru • Hyderabad
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ISO Certified • 24/7 Operations Desk
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-brand-red" />
              {COMPANY.email}
            </a>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-red-light transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-brand-red" />
              {COMPANY.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-navy-900/10"
            : "bg-white/90 backdrop-blur-sm border-b border-navy-900/5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link href="/" aria-label="JSR Travels Pvt. Ltd. Home">
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-semibold transition-colors rounded-lg ${
                    isActive
                      ? "text-brand-red"
                      : "text-charcoal hover:text-navy-900 hover:bg-soft-grey"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-brand-red"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-red-dark hover:shadow-md active:scale-[0.98]"
            >
              Request Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex xl:hidden items-center justify-center rounded-lg border border-navy-900/15 p-2 text-navy-900 hover:bg-soft-grey transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden border-t border-navy-900/10 bg-white xl:hidden"
            >
              <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-brand-red/10 text-brand-red"
                          : "text-charcoal hover:bg-soft-grey hover:text-navy-900"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-3 mt-3 border-t border-navy-900/10 flex flex-col gap-2.5">
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-900/15 px-4 py-2.5 text-sm font-semibold text-navy-900"
                  >
                    <Phone className="h-4 w-4 text-brand-red" />
                    Call {COMPANY.phone}
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Request Business Proposal
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
