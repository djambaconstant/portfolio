import type { Metadata } from "next";
import { siteConfig } from "@root/site.config";
import { href, type Locale, type RouteKey } from "./i18n";

export function pageMetadata(opts: {
  locale: Locale;
  route: RouteKey;
  sub?: string;
  title: string;
  description: string;
  image?: string;
  /** Titre complet, sans le suffixe « · Constant Foksouna » ajouté par le gabarit. */
  absoluteTitle?: boolean;
}): Metadata {
  const { locale, route, sub, title, description } = opts;
  const url = href(locale, route, sub);
  const image = opts.image ?? `/api/og?locale=${locale}&title=${encodeURIComponent(title)}`;
  return {
    title: opts.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: { fr: href("fr", route, sub), en: href("en", route, sub), "x-default": href("fr", route, sub) },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: locale === "fr" ? "fr_CI" : "en_US",
      alternateLocale: locale === "fr" ? ["en_US"] : ["fr_CI"],
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
