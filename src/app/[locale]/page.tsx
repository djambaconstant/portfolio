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
  const featured = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 2);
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
      <section className="border-b border-line">
        <div className="container-page grid items-center gap-10 py-10 md:grid-cols-[1.4fr_1fr] md:gap-16 md:py-24">
          <div>
            <div className="mb-5 h-[3px] w-12 bg-ochre" aria-hidden="true" />
            <h1 className="text-[2rem] font-semibold leading-[1.15] tracking-tight md:text-5xl">
              <span className="eyebrow mb-3 block">{fr ? "Data Scientist et consultant IA à Abidjan" : "Data Scientist & AI consultant in Abidjan"}</span>{" "}
              {fr ? "Vos données en décisions, l'IA dans votre quotidien." : "Your data into decisions, AI into your daily work."}
            </h1>
            <p className="mt-4 text-base text-muted md:text-lg">
              <strong className="font-semibold text-ink">{profile.fullName}</strong> — {profile.title[locale]}. {profile.promise[locale]}
            </p>
            <p className="mt-3 text-sm text-muted">{profile.availability[locale]}</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link href={href(locale, "contact")} className="btn btn-primary" data-umami-event="cta-hero-contact">{u.contactMe} <Icon name="arrow" /></Link>
              <Link href={href(locale, "projects")} className="link" data-umami-event="cta-hero-projects">{u.seeProjects}</Link>
            </div>
          </div>
          <div className="mx-auto w-52 md:w-full md:max-w-md">
            <Image src="/images/constant-foksouna.webp" alt={fr ? "Portrait de Djamba Constant Foksouna en costume" : "Portrait of Djamba Constant Foksouna in a suit"}
              width={1000} height={1250} priority quality={85} sizes="(min-width: 768px) 448px, 208px" className="border-b-[3px] border-ochre object-cover" />
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="container-page mt-14" aria-label={fr ? "Chiffres clés" : "Key figures"}>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="border-t border-line pt-4">
              <p className="num text-2xl text-brand md:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted md:text-sm">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Piliers */}
      <section className="container-page mt-24">
        <SectionTitle eyebrow={fr ? "Ce que je fais" : "What I do"} title={fr ? "Quatre expertises, une seule logique : des résultats mesurables" : "Four areas, one goal: measurable results"} />
        <ul className="border-b border-line">
          {pillars.map((p) => (
            <li key={p.id} className="grid gap-2 border-t border-line py-6 md:grid-cols-[1fr_2fr] md:gap-10 md:py-8">
              <h3 className="text-xl md:text-2xl">{p.name[locale]}</h3>
              <p className="text-muted">{p.text[locale]}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <Link href={href(locale, "services")} className="link">{fr ? "Voir les offres Djamba Group" : "See Djamba Group offers"}</Link>
          <Link href={href(locale, "ai")} className="link">{fr ? "Conseil IA pour entreprises" : "AI consulting for companies"}</Link>
        </div>
      </section>

      {/* Projets phares */}
      <section className="container-page mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow={fr ? "Études de cas" : "Case studies"} title={fr ? "Projets phares" : "Featured projects"} intro={fr ? "Chaque projet : la question métier, les données, la méthode, le résultat chiffré et le code." : "Each project: the business question, data, method, measured result and code."} />
          <Link href={href(locale, "projects")} className="btn btn-ghost mb-8">{u.allProjects} <Icon name="arrow" /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((p) => <ProjectCard key={p.slug} p={p} locale={locale} />)}
        </div>
      </section>

      {/* F12 — Témoignages (publiés uniquement avec accord écrit) */}
      {testimonials.length > 0 && (
        <section className="container-page mt-24">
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
