import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { SmoothScrollProvider } from "@/components/MotionPrimitives";
import { COMPANY } from "@/data/company";
import { getOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.website),
  title: {
    default: "JSR Profile Page | Car Rental Services & Corporate Mobility – JSR Travels",
    template: "%s | JSR Travels Pvt. Ltd.",
  },
  description:
    "Explore the JSR Profile Page for ISO-certified car rental services, corporate car hire, airport car rental, SUV, sedan & hatchback rental, and 24/7 car booking across Coimbatore, Chennai, Bengaluru & Hyderabad.",
  openGraph: {
    title: "JSR Profile Page | Car Rental Services & Corporate Mobility – JSR Travels",
    description:
      "Official JSR Profile Page by JSR Travels Pvt. Ltd. — chauffeur-driven car rental, corporate car rental, luxury cars, SUVs, sedans, and hatchbacks across South India.",
    url: COMPANY.website,
    siteName: COMPANY.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${COMPANY.website}/images/hero-fleet.jpg`,
        secureUrl: `${COMPANY.website}/images/hero-fleet.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "JSR Profile Page — JSR Travels Corporate Car Rental Fleet",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JSR Profile Page | Car Rental Services & Corporate Mobility",
    description:
      "Official JSR Profile Page for chauffeur-driven car hire, corporate car rental, airport transfers, and fleet booking across South India.",
    images: [`${COMPANY.website}/images/hero-fleet.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getOrganizationJsonLd();

  return (
    <html lang="en">
      <body className="font-sans bg-white text-navy-900 antialiased flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingContact />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
