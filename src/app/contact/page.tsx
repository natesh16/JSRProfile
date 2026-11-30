import React, { Suspense } from "react";
import { Phone, Mail, MapPin, MessageSquare, Globe, Clock } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { COMPANY } from "@/data/company";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata = buildPageMetadata({
  title: "Car Booking & Business Enquiry | Car Rental Near Me in South India",
  description:
    "Complete your car booking on the JSR Profile Page for corporate car rental, airport car rental, SUV or sedan rental, and long term car hire. Call +91 73736 49991.",
  ogTitle: "Car Booking & Corporate Enquiry | JSR Travels Pvt. Ltd.",
  ogDescription:
    "Request a quote for corporate car rental, airport transfers, short-term or long-term vehicle rental across Coimbatore, Chennai, Bengaluru & Hyderabad.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Enquiry"
        title="Partner With JSR Travels Pvt. Ltd."
        subtitle="Reach our corporate mobility desk in Coimbatore for enterprise proposals, dedicated fleet allocations, vendor partnerships, or career opportunities."
        breadcrumb="Contact"
      />

      <section className="py-16 sm:py-20 bg-soft-grey">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Verified Contact Info */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-navy-900 p-8 text-white space-y-6 shadow-xl">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-red-light">
                    Verified Corporate Contact
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold">
                    {COMPANY.name}
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-slate-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-brand-red-light shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">
                        Registered Office
                      </p>
                      <p className="mt-0.5 leading-relaxed text-muted-silver">
                        {COMPANY.address.line1}
                        <br />
                        {COMPANY.address.line2}
                        <br />
                        {COMPANY.address.region}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-brand-red-light shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">
                        24/7 Enterprise Desk
                      </p>
                      <a
                        href={COMPANY.phoneHref}
                        className="mt-0.5 block text-base font-bold text-white hover:text-brand-red-light transition-colors"
                      >
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-brand-red-light shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="mt-0.5 block text-muted-silver hover:text-white transition-colors"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-brand-red-light shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Website</p>
                      <span className="mt-0.5 block text-muted-silver">
                        www.jsrtravels.com
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-brand-red-light shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">
                        Operational Coverage
                      </p>
                      <span className="mt-0.5 block text-muted-silver">
                        24/7 Shift Operations • Coimbatore, Chennai, Bengaluru &amp; Hyderabad
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions: Call & WhatsApp */}
                <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-4 py-3 text-xs font-semibold text-white hover:bg-brand-red-dark transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Click to Call
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right Interactive Enquiry Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl bg-white p-8 border border-navy-900/10 text-sm text-charcoal">
                    Loading enquiry form...
                  </div>
                }
              >
                <EnquiryForm />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
