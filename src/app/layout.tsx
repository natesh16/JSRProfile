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
    default: "JSR Travels Pvt. Ltd. | Corporate Mobility & Employee Transportation",
    template: "%s | JSR Travels Pvt. Ltd.",
  },
  description:
    "JSR Travels Pvt. Ltd. — ISO certified corporate employee transportation, dedicated fleet management, and enterprise mobility across Coimbatore, Chennai, Bengaluru & Hyderabad.",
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
