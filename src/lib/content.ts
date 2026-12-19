import "server-only";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "@root/keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

export type Project = NonNullable<Awaited<ReturnType<typeof reader.collections.projects.read>>> & { slug: string };
export type Testimonial = NonNullable<Awaited<ReturnType<typeof reader.collections.testimonials.read>>> & { id: string };

export async function getProjects(): Promise<Project[]> {
  const all = await reader.collections.projects.all();
  return all
    .filter((p) => p.entry.published)
    .map((p) => ({ ...p.entry, slug: p.slug }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export async function getProject(slug: string): Promise<Project | null> {
  const p = await reader.collections.projects.read(slug);
  return p && p.published ? { ...p, slug } : null;
}

/** Seuls les témoignages avec accord écrit sont publiés (F12). */
export async function getTestimonials(): Promise<Testimonial[]> {
  const all = await reader.collections.testimonials.all();
  return all.filter((t) => t.entry.consent).map((t) => ({ ...t.entry, id: t.slug }));
}

export const domains = {
  finance: { fr: "Finance", en: "Finance" },
  agriculture: { fr: "Agriculture", en: "Agriculture" },
  bourse: { fr: "Bourse", en: "Stock market" },
  web: { fr: "Web", en: "Web" },
  ia: { fr: "IA", en: "AI" },
} as const;
