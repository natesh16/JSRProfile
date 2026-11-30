import React from "react";
import { buildPageMetadata, getFaqJsonLd, getHomePageJsonLd } from "@/lib/seo";
import { HOME_FAQS } from "@/data/company";
import { HomeClientSections } from "@/components/HomeClientSections";

export const metadata = buildPageMetadata({
  absoluteTitle: true,
  title: "JSR Profile Page | Car Rental Services & Car Hire – JSR Travels",
  description:
    "Explore the JSR Profile Page for reliable car rental services, corporate car hire, airport car rental, SUV, sedan & hatchback rental, and 24/7 car booking.",
  ogTitle: "JSR Profile Page | Car Rental Services, Fleet Hire & Corporate Mobility",
  ogDescription:
    "Official JSR Profile Page by JSR Travels Pvt. Ltd. — book chauffeur-driven car rental, corporate car rental, luxury cars, SUVs, sedans, and hatchbacks across South India.",
  imageUrl: "/images/hero-fleet.jpg",
  imageAlt:
    "JSR Profile Page — JSR Travels Corporate Car Rental & Chauffeur Driven Fleet",
  path: "/",
});

export default function HomePage() {
  const homeJsonLd = getHomePageJsonLd();
  const faqJsonLd = getFaqJsonLd(HOME_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClientSections />
    </>
  );
}
