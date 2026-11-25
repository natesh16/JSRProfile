import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/fleet",
    "/clients",
    "/safety-technology",
    "/sustainability",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${COMPANY.website}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
