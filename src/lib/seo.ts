import type { Metadata } from "next";
import { COMPANY } from "@/data/company";

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${COMPANY.website}${path === "/" ? "" : path}`;
  const defaultKeywords = [
    "Corporate Employee Transportation Services",
    "Employee Transport Solutions in India",
    "Corporate Fleet Management",
    "Corporate Car Rental Services",
    "Employee Transportation Company in Coimbatore",
    "Corporate Transportation Services in Chennai",
    "Employee Transport Services in Bangalore",
    "Corporate Mobility Solutions",
    "Staff Transportation Services",
    "JSR Travels Pvt. Ltd.",
  ];

  return {
    title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: COMPANY.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/images/hero-fleet.jpg",
          width: 1200,
          height: 630,
          alt: "JSR Travels Pvt. Ltd. Corporate Fleet Operations",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-fleet.jpg"],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    alternateName: COMPANY.shortName,
    url: COMPANY.website,
    slogan: COMPANY.tagline,
    foundingDate: "2018",
    description: COMPANY.positioning,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ground Floor, 7/111, Keeranatham Pudhu Road, Keeranatham",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      postalCode: "641035",
      addressCountry: "IN",
    },
    areaServed: ["Coimbatore", "Chennai", "Bengaluru", "Hyderabad"],
  };
}
