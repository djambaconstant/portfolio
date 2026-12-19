import type { MetadataRoute } from "next";
import { siteConfig } from "@root/site.config";
import { href, routes, type RouteKey } from "@/lib/i18n";
import { getProjects } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const entry = (key: RouteKey, sub?: string, priority = 0.7): MetadataRoute.Sitemap[number] => ({
    url: base + href("fr", key, sub),
    lastModified: new Date(),
    priority,
    alternates: { languages: { fr: base + href("fr", key, sub), en: base + href("en", key, sub) } },
  });
  const pages = (Object.keys(routes) as RouteKey[]).map((k) => entry(k, undefined, k === "home" ? 1 : 0.8));
  const projects = (await getProjects()).map((p) => entry("projects", p.slug, 0.9));
  // une entrée par langue
  return [...pages, ...projects].flatMap((e) => [e, { ...e, url: e.alternates!.languages!.en as string }]);
}
