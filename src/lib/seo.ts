import type { Metadata } from "next";
import { COMPANY, type FaqItem } from "@/data/company";

export const CORE_SEO_KEYWORDS = [
  "Jsr profile page",
  "JSR Profile Page",
  "car rental",
  "car hire",
  "rent a car",
  "car rental services",
  "car rental company",
  "vehicle rental",
  "affordable car rental",
  "cheap car hire",
  "luxury car rental",
  "self drive car rental",
  "chauffeur driven car rental",
  "airport car rental",
  "SUV rental",
  "sedan rental",
  "hatchback rental",
  "corporate car rental",
  "long term car rental",
  "short term car rental",
  "family car rental",
  "car booking",
  "car rental near me",
  "Corporate Employee Transportation Services",
  "Employee Transport Solutions in India",
  "Corporate Fleet Management",
  "Corporate Mobility Solutions",
  "JSR Travels Pvt. Ltd.",
];

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  absoluteTitle = false,
  ogTitle,
  ogDescription,
  imageUrl = "/images/hero-fleet.jpg",
  imageAlt = "JSR Profile Page — JSR Travels Corporate Car Rental & Fleet Operations",
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  absoluteTitle?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  imageUrl?: string;
  imageAlt?: string;
}): Metadata {
  const url = `${COMPANY.website}${path === "/" ? "" : path}`;
  const fullImageUrl = imageUrl.startsWith("http")
    ? imageUrl
    : `${COMPANY.website}${imageUrl}`;
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: Array.from(new Set([...CORE_SEO_KEYWORDS, ...keywords])),
    authors: [{ name: COMPANY.name, url: COMPANY.website }],
    creator: COMPANY.name,
    publisher: COMPANY.name,
    category: "Car Rental & Corporate Mobility",
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url,
      siteName: COMPANY.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: fullImageUrl,
          secureUrl: fullImageUrl,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [
        {
          url: fullImageUrl,
          alt: imageAlt,
        },
      ],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "AutoRental"],
    name: COMPANY.name,
    alternateName: [COMPANY.shortName, "JSR Profile Page"],
    url: COMPANY.website,
    logo: `${COMPANY.website}/images/jsr-logo.png`,
    image: `${COMPANY.website}/images/hero-fleet.jpg`,
    slogan: COMPANY.tagline,
    foundingDate: "2018",
    description: COMPANY.positioning,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ground Floor, 7/111, Keeranatham Pudhu Road, Keeranatham",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      postalCode: "641035",
      addressCountry: "IN",
    },
    areaServed: ["Coimbatore", "Chennai", "Bengaluru", "Hyderabad"],
    knowsAbout: [
      "Car Rental Services",
      "Corporate Car Rental",
      "Chauffeur Driven Car Rental",
      "Airport Car Rental",
      "Luxury Car Rental",
      "SUV Rental",
      "Sedan Rental",
      "Hatchback Rental",
      "Long Term Car Rental",
      "Short Term Car Rental",
      "Employee Transportation Solutions",
    ],
  };
}

export function getHomePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "JSR Profile Page — Car Rental Services & Corporate Mobility",
    url: COMPANY.website,
    description:
      "Official JSR Profile Page for corporate car rental, chauffeur-driven car hire, airport transfers, SUV, sedan, and hatchback rentals across South India.",
    mainEntity: {
      "@type": "Organization",
      name: COMPANY.name,
      url: COMPANY.website,
    },
  };
}

export function getFaqJsonLd(faqs: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
