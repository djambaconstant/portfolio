import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { siteConfig } from "@root/site.config";
import { href, locales, type Locale } from "@/lib/i18n";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { domains, getProject, getProjects } from "@/lib/content";
import { profile, skillName } from "@/content/profile";
import { getUi } from "@/content/ui";
import { Icon } from "@/components/Icon";
import { ContactCta } from "@/components/ui";

type P = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateStaticParams() {
  const projects = await getProjects();
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  return pageMetadata({ locale, route: "projects", sub: slug, absoluteTitle: true, title: p.title[locale], description: p.summary[locale], image: p.cover || undefined });
}

const paragraphs = (s: string) => s.split(/\n{2,}|\n/).filter(Boolean).map((t, i) => <p key={i}>{t}</p>);

export default async function CaseStudy({ params }: P) {
  const { locale, slug } = await params;
  const p = await getProject(slug);
  if (!p) notFound();
  const u = getUi(locale);
  const fr = locale === "fr";
  const steps = u.caseSteps;
  const links = [
    p.links.demo && { url: p.links.demo, label: u.openDemo, icon: "external" },
    p.links.repo && { url: p.links.repo, label: u.openRepo, icon: "github" },
    p.links.notebook && { url: p.links.notebook, label: u.openNotebook, icon: "code" },
    p.links.report && { url: p.links.report, label: u.openReport, icon: "download" },
  ].filter(Boolean) as { url: string; label: string; icon: string }[];

  const sections: { n: number; title: string; body: React.ReactNode }[] = [];
  if (p.context[locale]) sections.push({ n: 1, title: steps[0], body: paragraphs(p.context[locale]) });
  if (p.data[locale]) sections.push({ n: 2, title: steps[1], body: paragraphs(p.data[locale]) });
  if (p.method[locale]) sections.push({ n: 3, title: steps[2], body: paragraphs(p.method[locale]) });
  if (p.result[locale]) sections.push({ n: 4, title: steps[3], body: paragraphs(p.result[locale]) });
  if (links.length || p.links.embed) {
    sections.push({
      n: 5, title: steps[4],
      body: (
        <>
          {p.links.embed && (
            <div className="mb-5 aspect-video overflow-hidden rounded-xl border border-line">
              <iframe src={p.links.embed} title={p.title[locale]} loading="lazy" className="h-full w-full" allowFullScreen />
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            {links.map((l, i) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"}`} data-umami-event={`case-${l.icon}`}>
                <Icon name={l.icon} /> {l.label}
              </a>
            ))}
          </div>
        </>
      ),
    });
  }
  if (p.improve[locale]) sections.push({ n: 6, title: steps[5], body: paragraphs(p.improve[locale]) });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title[locale],
    abstract: p.summary[locale],
    inLanguage: locale,
    dateCreated: p.year,
    author: { "@type": "Person", name: profile.fullName, "@id": `${siteConfig.url}/#person` },
    url: `${siteConfig.url}${href(locale, "projects", p.slug)}`,
    keywords: p.tools.map((t) => skillName(t, locale)).join(", "),
    ...(p.links.repo ? { codeRepository: p.links.repo } : {}),
  };

  return (
    <article>
      <JsonLd data={jsonLd} />
      <header className="pattern border-b border-line">
        <div className="container-page py-12 md:py-16">
          <nav aria-label={fr ? "Fil d'Ariane" : "Breadcrumb"} className="text-sm text-muted">
            <Link href={href(locale, "projects")} className="hover:text-brand">{u.nav.projects}</Link> <span aria-hidden="true">/</span> {domains[p.domain][locale]}
          </nav>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">{p.title[locale]}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{p.summary[locale]}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={u.skillsUsed}>
            {p.tools.map((t) => (
              <li key={t}><Link href={`${href(locale, "skills")}#${t}`} className="chip hover:underline">{skillName(t, locale)}</Link></li>
            ))}
          </ul>
          {p.inProgress && <p className="chip chip-text mt-5 !bg-accent-soft !text-accent">{u.inProgress}</p>}
        </div>
      </header>

      <div className="container-page mt-10 grid gap-10 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0">
          {p.cover && (
            <Image src={p.cover} alt={p.coverAlt[locale]} width={1600} height={900} sizes="(min-width: 1024px) 760px, 100vw" className="mb-10 w-full rounded-2xl border border-line" />
          )}
          {p.metrics.length > 0 && (
            <ul className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {p.metrics.map((m) => (
                <li key={m.value + m.label.fr} className="card p-4">
                  <p className="num text-2xl text-brand">{m.value}</p>
                  <p className="mt-1 text-xs text-muted">{m.label[locale]}</p>
                </li>
              ))}
            </ul>
          )}
          <ol className="grid gap-10">
            {sections.map((s) => (
              <li key={s.n} className="grid gap-3 md:grid-cols-[3rem_1fr]">
                <span className="num grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-accent" aria-hidden="true">{s.n}</span>
                <section aria-labelledby={`s${s.n}`}>
                  <h2 id={`s${s.n}`} className="text-xl font-semibold">{s.title}</h2>
                  <div className="prose-case mt-3 text-muted">{s.body}</div>
                </section>
              </li>
            ))}
          </ol>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <p className="font-semibold">{fr ? "Ce projet vous parle ?" : "Does this project resonate?"}</p>
            <p className="mt-2 text-sm text-muted">{fr ? "Je peux adapter cette approche à vos données." : "I can adapt this approach to your data."}</p>
            <div className="mt-4 grid gap-2">
              <Link href={href(locale, "contact")} className="btn btn-primary" data-umami-event="case-contact">{u.contactMe}</Link>
              <a href={`/api/cv?lang=${locale}`} className="btn btn-ghost" data-umami-event="case-cv"><Icon name="download" /> CV PDF</a>
            </div>
          </div>
        </aside>
      </div>
      <ContactCta locale={locale} title={fr ? "Parlons de vos données" : "Let's talk about your data"} text={fr ? "Une question métier, des fichiers éparpillés, un tableau de bord à construire : écrivez-moi." : "A business question, scattered files, a dashboard to build: get in touch."} />
    </article>
  );
}
