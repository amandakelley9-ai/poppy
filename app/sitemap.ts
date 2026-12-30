import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Emitted as a static file at build time (required by `output: "export"`).
export const dynamic = "force-static";

/**
 * Last date the *content* of the mostly-static pages actually changed. Bump it
 * when you edit copy, not on every deploy.
 *
 * This is deliberately not `new Date()`. The deploy workflow rebuilds daily, and
 * stamping every page as modified every day teaches Google to distrust lastmod —
 * the signal stops meaning anything exactly when a real change needs to be
 * noticed.
 */
const CONTENT_REVISED = new Date("2026-12-30T00:00:00Z");

const routes = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/catering", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/menu", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/book", priority: 0.8, changeFrequency: "yearly" as const },
  { path: "/find-us", priority: 0.7, changeFrequency: "monthly" as const },
];

/**
 * Brand images listed against the home page so the crawler is pointed at the
 * current logo and share card directly, rather than waiting to rediscover them
 * through the markup.
 */
const brandImages = [
  `${site.url}/images/logo/logo-primary.png`,
  `${site.url}/og-image.png`,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${site.url}${path}`,
    lastModified: CONTENT_REVISED,
    changeFrequency,
    priority,
    ...(path === "" ? { images: brandImages } : {}),
  }));
}
