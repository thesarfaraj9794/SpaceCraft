import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export default function sitemap() {
  const lastModified = new Date(siteConfig.lastUpdated);
  const base = siteConfig.url;

  return [
    { url: base, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    ...projects.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    })),
  ];
}
