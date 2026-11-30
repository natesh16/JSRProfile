import React from "react";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ClientsGrid } from "@/components/ClientsGrid";
import { CORPORATE_CLIENTS } from "@/data/company";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata = buildPageMetadata({
  title: "Corporate Car Rental Clients | Trusted by 40+ Enterprise Organizations",
  description:
    "JSR Travels serves 40+ corporate locations including Infosys, Ford, BNP Paribas, NTT DATA, Saint-Gobain, and SIDBI with reliable corporate car rental and employee transport.",
  ogTitle: "Corporate Clients | JSR Travels Car Rental & Enterprise Mobility",
  ogDescription:
    "Discover the 40+ global and Indian organizations trusting JSR Travels for daily employee transportation and corporate car hire.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise Portfolio"
        title="Trusted by Leading Global & Indian Enterprises"
        subtitle={`Serving ${CORPORATE_CLIENTS.length} verified corporate partners across 40+ active campus locations in South India.`}
        breadcrumb="Corporate Clients"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ClientsGrid />

          <Reveal className="mt-16 rounded-2xl bg-navy-900 p-8 sm:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Building2 className="h-8 w-8 text-brand-red-light shrink-0 mt-1" />
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Join Our Growing Corporate Client Network
                </h2>
                <p className="mt-2 text-sm text-muted-silver max-w-xl">
                  Request references, SLA benchmarks, or a customized employee
                  transportation pilot for your campus.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-red-dark transition-colors shrink-0"
            >
              Request Corporate Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
