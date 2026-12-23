export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export type L = { fr: string; en: string };
export const t = (v: L, locale: Locale) => v[locale];

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Segments d'URL : le dossier Next.js est en français, l'anglais est réécrit par le middleware. */
export const routes = {
  home: { fr: "", en: "" },
  projects: { fr: "projets", en: "projects" },
  services: { fr: "services", en: "services" },
  ai: { fr: "conseil-ia", en: "ai-consulting" },
  journey: { fr: "parcours", en: "journey" },
  skills: { fr: "competences", en: "skills" },
  about: { fr: "a-propos", en: "about" },
  contact: { fr: "contact", en: "contact" },
  cv: { fr: "cv", en: "resume" },
  legal: { fr: "mentions-legales", en: "legal-notice" },
} as const;
export type RouteKey = keyof typeof routes;

export function href(locale: Locale, key: RouteKey, sub?: string, query?: string) {
  const seg = routes[key][locale];
  let path = `/${locale}${seg ? `/${seg}` : ""}${sub ? `/${sub}` : ""}`;
  if (query) path += `?${query}`;
  return path;
}

/** Convertit un chemin public dans l'autre langue (pour le sélecteur et hreflang). */
export function switchPath(pathname: string, to: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  const from = parts[0];
  if (!from || !isLocale(from)) return `/${to}`;
  const seg = parts[1];
  if (seg) {
    const entry = Object.values(routes).find((r) => r[from] === seg || r.fr === seg || r.en === seg);
    if (entry) parts[1] = entry[to];
  }
  parts[0] = to;
  return "/" + parts.join("/");
}

/** Pour le middleware : segment anglais -> dossier français. */
export function enToFrSegment(seg: string): string | null {
  const entry = Object.values(routes).find((r) => r.en === seg && r.en !== r.fr);
  return entry ? entry.fr : null;
}
export function frOnlySegmentToEn(seg: string): string | null {
  const entry = Object.values(routes).find((r) => r.fr === seg && r.en !== r.fr);
  return entry ? entry.en : null;
}

/** Les chiffres sont saisis au format français ; l'anglais utilise 5,055 et 11.9%. */
export const metricValue = (value: string, locale: Locale) =>
  locale === "fr" ? value : value.replace(/(\d),(\d)/g, "$1.$2").replace(/(\d)\s(\d{3})/g, "$1,$2").replace(/\s%/g, "%");
