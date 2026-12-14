import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    { path: "/gallery", priority: 0.7 },
    { path: "/contact", priority: 0.9 },
    { path: "/privacy-policy", priority: 0.3 },
    { path: "/terms-and-conditions", priority: 0.3 },
  ];

  const serviceRoutes = SERVICES.map((service) => ({
    path: `/services/${service.slug}`,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
