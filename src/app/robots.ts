import type { MetadataRoute } from "next";
import { siteConfig } from "@root/site.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/keystatic", "/api/keystatic", "/api/contact"] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
