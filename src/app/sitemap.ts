import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/data/site";
import { projects } from "@/app/data/projects";

/**
 * No `lastModified` values: `cacheComponents` rejects `new Date()` during
 * prerender, and a hand-maintained date would only go stale.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1, changeFrequency: "monthly" as const },
    { path: "/projects", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "yearly" as const },
    { path: "/skills", priority: 0.8, changeFrequency: "yearly" as const },
    { path: "/resume", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
  ];

  return [
    ...pages.map(({ path, priority, changeFrequency }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency,
      priority,
    })),
    ...projects.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
