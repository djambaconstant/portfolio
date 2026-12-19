import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getProjects } from "@/lib/content";
import { languages, skillGroups, softSkills } from "@/content/profile";
import { getUi } from "@/content/ui";
import { ContactCta, PageHeader } from "@/components/ui";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "skills",
    title: locale === "fr" ? "Compétences : Python, SQL, Power BI, Machine Learning, Next.js" : "Skills: Python, SQL, Power BI, Machine Learning, Next.js",
    description: locale === "fr" ? "Chaque compétence est reliée aux projets qui la prouvent : Python, SQL, Power BI, statistiques, Machine Learning, React, Next.js, n8n, IA." : "Every skill links to the projects that prove it: Python, SQL, Power BI, statistics, Machine Learning, React, Next.js, n8n, AI.",
  });
}

export default async function SkillsPage({ params }: P) {
  const { locale } = await params;
  const u = getUi(locale);
  const fr = locale === "fr";
  const projects = (await getProjects()).filter((p) => !p.inProgress);

  return (
    <>
      <PageHeader eyebrow={fr ? "Compétences" : "Skills"} title={fr ? "Des compétences prouvées par des projets" : "Skills backed by projects"}
        intro={fr ? "Cliquez sur une compétence pour voir les projets qui l'utilisent. Les niveaux « notions » sont indiqués honnêtement." : "Click a skill to see the projects that use it. Basic levels are stated honestly."} />
      <div className="container-page mt-12 grid gap-8">
        {skillGroups.map((g) => (
          <section key={g.name.fr} aria-labelledby={`g-${g.name.en}`}>
            <h2 id={`g-${g.name.en}`} className="mb-4 text-xl font-semibold">{g.name[locale]}</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.skills.map((s) => {
                const used = projects.filter((p) => p.tools.includes(s.id));
                const name = typeof s.name === "string" ? s.name : s.name[locale];
                return (
                  <li key={s.id} id={s.id} className="card scroll-mt-24 p-0 target:border-brand target:ring-2 target:ring-brand">
                    <details className="group p-4" open={false}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                        <span className="font-semibold">{name}{s.level && <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent">{s.level[locale]}</span>}</span>
                        <span className="chip shrink-0">{used.length} {fr ? `projet${used.length > 1 ? "s" : ""}` : `project${used.length > 1 ? "s" : ""}`}</span>
                      </summary>
                      <div className="mt-3 border-t border-line pt-3 text-sm">
                        {used.length ? (
                          <ul className="grid gap-1.5">
                            {used.map((p) => <li key={p.slug}><Link className="font-semibold text-brand hover:underline" href={href(locale, "projects", p.slug)}>{p.title[locale]}</Link></li>)}
                          </ul>
                        ) : (
                          <p className="text-muted">{fr ? "Utilisée dans mes missions Djamba Group ; étude de cas publique à venir." : "Used in Djamba Group work; public case study coming."}</p>
                        )}
                        {used.length > 0 && <Link className="mt-2 inline-block text-xs text-muted hover:text-brand" href={href(locale, "projects", undefined, `outil=${s.id}`)}>{u.allProjects} →</Link>}
                      </div>
                    </details>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <div className="grid gap-6 md:grid-cols-2">
          <section className="card p-6">
            <h2 className="text-xl font-semibold">{fr ? "Compétences transversales" : "Soft skills"}</h2>
            <ul className="mt-3 grid gap-2 text-muted">{softSkills.map((s) => <li key={s.fr}>• {s[locale]}</li>)}</ul>
          </section>
          <section className="card p-6">
            <h2 className="text-xl font-semibold">{fr ? "Langues" : "Languages"}</h2>
            <ul className="mt-3 grid gap-2">{languages.map((l) => <li key={l.name.fr}><span className="font-semibold">{l.name[locale]}</span> — <span className="text-muted">{l.level[locale]}</span></li>)}</ul>
          </section>
        </div>
      </div>
      <ContactCta locale={locale} title={fr ? "Besoin de ces compétences dans votre équipe ?" : "Need these skills on your team?"} text={fr ? "Téléchargez mon CV ou écrivez-moi directement." : "Download my resume or write to me directly."} />
    </>
  );
}
