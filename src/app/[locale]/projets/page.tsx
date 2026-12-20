import { Suspense } from "react";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { domains, getProjects } from "@/lib/content";
import { skillName } from "@/content/profile";
import { getUi } from "@/content/ui";
import { ContactCta, PageHeader, ProjectCard } from "@/components/ui";
import { ProjectGallery } from "@/components/ProjectGallery";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "projects",
    title: locale === "fr" ? "Projets data science, Power BI et SQL" : "Data science, Power BI and SQL projects",
    description: locale === "fr" ? "Études de cas data science en Côte d'Ivoire : base SQL de microfinance, analyse du cacao en Python, tableaux de bord Power BI. Méthode, résultats et code ouvert." : "Data science case studies in Côte d'Ivoire: a microfinance SQL database, a Python cocoa analysis, Power BI dashboards. Method, results and open code.",
  });
}

export default async function ProjectsPage({ params }: P) {
  const { locale } = await params;
  const u = getUi(locale);
  const fr = locale === "fr";
  const projects = await getProjects();

  const usedDomains = [...new Set(projects.map((p) => p.domain))].map((d) => ({ value: d, label: domains[d][locale] }));
  const usedTools = [...new Set(projects.flatMap((p) => p.tools))].map((t) => ({ value: t, label: skillName(t, locale) }));

  const items = projects.map((p) => ({ slug: p.slug, domain: p.domain, tools: [...p.tools], card: <ProjectCard p={p} locale={locale} /> }));
  const labels = {
    domain: u.filters.domain, tool: u.filters.tool, all: u.filters.all, reset: u.filters.reset,
    results: fr ? ["Aucun projet", "1 projet", "{n} projets"] : ["No project", "1 project", "{n} projects"],
    empty: fr ? "Aucun projet ne correspond à ces filtres pour le moment." : "No project matches these filters yet.",
  };

  return (
    <>
      <PageHeader eyebrow={fr ? "Projets data science et Power BI" : "Data science and Power BI projects"} title={fr ? "Des analyses qui mènent à des décisions" : "Analyses that lead to decisions"}
        intro={fr ? "Filtrez par domaine ou par outil. Chaque étude de cas suit le même gabarit : contexte, données, méthode, résultat, démo, améliorations." : "Filter by domain or tool. Each case study follows the same template: context, data, method, result, demo, improvements."} />
      <section className="container-page mt-10">
        <Suspense fallback={<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((i) => <div key={i.slug} className="grid">{i.card}</div>)}</div>}>
          <ProjectGallery items={items} domains={usedDomains} tools={usedTools} labels={labels} />
        </Suspense>
      </section>
      <ContactCta locale={locale} title={fr ? "Un besoin similaire dans votre entreprise ?" : "A similar need in your company?"} text={fr ? "Décrivez votre contexte, je vous dis en 24 h ouvrées ce qui est faisable." : "Describe your context and I'll tell you within one business day what's feasible."} />
    </>
  );
}
