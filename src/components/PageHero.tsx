import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-22 text-white">
      <div className="bg-navy-grid absolute inset-0 opacity-60" />
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-red/15 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs font-medium text-muted-silver"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-brand-red" />
          <span className="text-white">{breadcrumb}</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-red-light">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
          {eyebrow}
        </div>

        <h1 className="mt-4 max-w-4xl font-display text-3xl font-bold tracking-tight sm:text-5xl lg:leading-[1.12]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-silver">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
