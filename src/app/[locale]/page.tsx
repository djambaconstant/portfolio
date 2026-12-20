import Link from "next/link";
import Image from "next/image";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getProjects, getTestimonials } from "@/lib/content";
import { certifications, pillars, profile } from "@/content/profile";
import { getUi } from "@/content/ui";
import { Icon } from "@/components/Icon";
import { ContactCta, ProjectCard, SectionTitle } from "@/components/ui";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "home",
    absoluteTitle: true,
    title: locale === "fr" ? "Data Scientist et consultant IA à Abidjan | Constant Foksouna" : "Data Scientist & AI consultant in Abidjan | Constant Foksouna",
    description: locale === "fr" ? "Data Scientist et consultant IA à Abidjan : tableaux de bord Power BI, analyse de données Python et SQL, intégration de l'IA en entreprise. Côte d'Ivoire et Afrique." : "Data Scientist and AI consultant in Abidjan: Power BI dashboards, Python and SQL data analysis, AI integration for businesses in Côte d'Ivoire and Africa.",
  });
}

export default async function Home({ params }: P) {
  const { locale } = await params;
  const u = getUi(locale);
  const fr = locale === "fr";
  const projects = await getProjects();
  const featured = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 3);
  const testimonials = await getTestimonials();

  const stats = [
    { value: "2025", label: fr ? "création de Djamba Group" : "Djamba Group founded" },
    { value: String(certifications.length), label: fr ? "certifications data & IA" : "data & AI certifications" },
    { value: String(projects.filter((p) => !p.inProgress).length), label: fr ? "études de cas publiées, code ouvert" : "published case studies, open code" },
    { value: "4", label: fr ? "pays de parcours : Tchad, Bénin, Cameroun, Côte d'Ivoire" : "countries: Chad, Benin, Cameroon, Côte d'Ivoire" },
  ];

  return (
    <>
      {/* F01 — Accueil */}
      <section className="pattern border-b border-line">
        <div className="container-page grid items-center gap-8 py-8 md:grid-cols-[1.25fr_1fr] md:py-20">
          <div className="reveal">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-semibold">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ok" /></span>
              {profile.availability[locale]}
            </p>
            <h1 className="mt-5 text-[2rem] font-semibold leading-[1.15] tracking-tight md:text-5xl">
              <span className="eyebrow mb-3 block">{fr ? "Data Scientist et consultant IA à Abidjan" : "Data Scientist & AI consultant in Abidjan"}</span>{" "}
              {fr ? <>Vos données en <span className="text-brand">décisions</span>, l&apos;IA dans votre <span className="text-accent">quotidien</span>.</> : <>Your data into <span className="text-brand">decisions</span>, AI into your <span className="text-accent">daily work</span>.</>}
            </h1>
            <p className="mt-4 text-base text-muted md:text-lg">
              <strong className="font-semibold text-ink">{profile.fullName}</strong> — {profile.title[locale]}. {profile.promise[locale]}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={href(locale, "contact")} className="btn btn-primary" data-umami-event="cta-hero-contact">{u.contactMe} <Icon name="arrow" /></Link>
              <Link href={href(locale, "projects")} className="btn btn-ghost" data-umami-event="cta-hero-projects">{u.seeProjects}</Link>
            </div>
          </div>
          <div className="reveal mx-auto w-52 md:w-full md:max-w-md">
            <div className="relative">
              <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-accent-soft" aria-hidden="true" />
              <Image src="/images/constant-foksouna.webp" alt={fr ? "Portrait de Djamba Constant Foksouna en costume" : "Portrait of Djamba Constant Foksouna in a suit"}
                width={1000} height={1250} priority quality={85} sizes="(min-width: 768px) 448px, 208px" className="relative rounded-[1.75rem] border border-line object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="container-page mt-14" aria-label={fr ? "Chiffres clés" : "Key figures"}>
        <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="card p-4 md:p-5">
              <p className="num text-2xl text-brand md:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted md:text-sm">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Piliers */}
      <section className="container-page mt-20">
        <SectionTitle eyebrow={fr ? "Ce que je fais" : "What I do"} title={fr ? "Quatre expertises, une seule logique : des résultats mesurables" : "Four areas, one goal: measurable results"} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <li key={p.id} className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name={p.icon} /></span>
              <h3 className="mt-4 font-semibold">{p.name[locale]}</h3>
              <p className="mt-2 text-sm text-muted">{p.text[locale]}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link href={href(locale, "services")} className="font-semibold text-brand hover:underline">{fr ? "Voir les offres Djamba Group →" : "See Djamba Group offers →"}</Link>
          <Link href={href(locale, "ai")} className="font-semibold text-brand hover:underline">{fr ? "Conseil IA pour entreprises →" : "AI consulting for companies →"}</Link>
        </div>
      </section>

      {/* Projets phares */}
      <section className="container-page mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow={fr ? "Études de cas" : "Case studies"} title={fr ? "Projets phares" : "Featured projects"} intro={fr ? "Chaque projet : la question métier, les données, la méthode, le résultat chiffré et le code." : "Each project: the business question, data, method, measured result and code."} />
          <Link href={href(locale, "projects")} className="btn btn-ghost mb-8">{u.allProjects} <Icon name="arrow" /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <ProjectCard key={p.slug} p={p} locale={locale} />)}
        </div>
      </section>

      {/* F12 — Témoignages (publiés uniquement avec accord écrit) */}
      {testimonials.length > 0 && (
        <section className="container-page mt-20">
          <SectionTitle eyebrow={fr ? "Témoignages" : "Testimonials"} title={fr ? "Ils m'ont fait confiance" : "They trusted me"} />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.id} className="card p-6">
                <blockquote className="text-ink">“{t.quote[locale]}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  {t.photo && <Image src={t.photo} alt={t.name} width={44} height={44} className="h-11 w-11 rounded-full object-cover" />}
                  <span><span className="block font-semibold">{t.name}</span><span className="text-sm text-muted">{t.role[locale]}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <ContactCta locale={locale}
        title={fr ? "Un projet data, IA ou web ? Parlons-en." : "A data, AI or web project? Let's talk."}
        text={fr ? "Recruteur, entreprise ou partenaire : je réponds sous 24 h ouvrées." : "Recruiter, company or partner: I reply within one business day."} />
    </>
  );
}
