import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { HomeClientSections } from "@/components/HomeClientSections";

export const metadata = buildPageMetadata({
  title:
    "JSR Travels Pvt. Ltd. | Corporate Employee Transportation & Fleet Management",
  description:
    "ISO certified corporate mobility partner delivering technology-enabled employee transportation, dedicated fleet management, and corporate car rentals across Coimbatore, Chennai, Bengaluru & Hyderabad.",
  path: "/",
});

export default function HomePage() {
  return <HomeClientSections />;
}
