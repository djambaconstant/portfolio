import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { aiSteps, aiUseCases, certifications } from "@/content/profile";
import { getUi } from "@/content/ui";
import { Icon } from "@/components/Icon";
import { Faq } from "@/components/Faq";
import { aiFaq } from "@/content/faq";
import { BookingButtons, ContactCta, PageHeader, SectionTitle } from "@/components/ui";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "ai",
    title: locale === "fr" ? "Consultant IA à Abidjan : l'IA en entreprise" : "AI consultant in Abidjan: AI for your business",
    description: locale === "fr" ? "Consultant en intelligence artificielle à Abidjan : diagnostic, choix des outils (ChatGPT, Claude, n8n), intégration et formation de vos équipes. Concret et sécurisé." : "Artificial intelligence consultant in Abidjan: assessment, tool selection (ChatGPT, Claude, n8n), integration and team training. Practical and secure.",
  });
}

export default async function AiPage({ params }: P) {
  const { locale } = await params;
  const u = getUi(locale);
  const fr = locale === "fr";
  const aiCerts = certifications.filter((c) => /claude|anthropic/i.test(c.org + c.title.fr));

  return (
    <>
      <PageHeader eyebrow={fr ? "Consultant IA à Abidjan" : "AI consultant in Abidjan"} title={fr ? "Intégrer l'IA dans votre entreprise, concrètement et sans risque" : "Bring AI into your company, practically and safely"}
        intro={fr ? "Pour les directions, DSI et PME qui veulent gagner du temps avec l'IA sans exposer leurs données. J'accompagne de l'idée à l'usage quotidien par vos équipes." : "For leadership teams, IT departments and SMEs who want to save time with AI without exposing their data. I guide you from idea to everyday use by your teams."} />

      <section className="container-page mt-12">
        <div className="card flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h2 className="text-xl font-semibold">{fr ? "Réservez un diagnostic IA" : "Book an AI assessment"}</h2>
            <p className="mt-1 text-muted">{fr ? "30 minutes pour identifier 3 usages à fort impact dans votre activité." : "30 minutes to identify 3 high-impact use cases for your business."}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <BookingButtons locale={locale} reason={fr ? "Diagnostic IA" : "AI assessment"} />
            <Link href={`${href(locale, "contact")}?motif=ia`} className="btn btn-ghost">{fr ? "Écrire une demande" : "Send a request"}</Link>
          </div>
        </div>
      </section>

      <section className="container-page mt-16">
        <SectionTitle eyebrow={fr ? "Méthode" : "Method"} title={fr ? "Un accompagnement en 5 étapes" : "A 5-step engagement"} />
        <ol className="grid gap-4 md:grid-cols-5">
          {aiSteps.map((s, i) => (
            <li key={s.name.fr} className="card p-5">
              <span className="grid h-9 w-9 place-items-center num rounded-full bg-accent-soft text-sm text-accent">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{s.name[locale]}</h3>
              <p className="mt-2 text-sm text-muted">{s.text[locale]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page mt-16">
        <SectionTitle eyebrow={fr ? "Cas d'usage" : "Use cases"} title={fr ? "Où l'IA fait gagner du temps dès le premier mois" : "Where AI saves time from the first month"}
          intro={fr ? "Exemples d'usages que je mets en place ; chaque cas est adapté à vos outils et validé avec vos équipes." : "Examples of what I set up; each case is adapted to your tools and validated with your teams."} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {aiUseCases.map((c) => (
            <li key={c.name.fr} className="card flex gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name="spark" /></span>
              <div><h3 className="font-semibold">{c.name[locale]}</h3><p className="mt-1 text-sm text-muted">{c.text[locale]}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-16 grid gap-6 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-lg font-semibold">{fr ? "Sécurité et confiance" : "Security and trust"}</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted">
            {(fr
              ? ["Aucune donnée sensible envoyée à un outil sans votre accord", "Validation humaine des contenus produits par l'IA", "Règles d'usage écrites pour vos équipes", "Respect de la loi ivoirienne n° 2013-450 sur les données personnelles"]
              : ["No sensitive data sent to any tool without your consent", "Human review of AI-generated content", "Written usage rules for your teams", "Compliance with Ivorian personal data law no. 2013-450"]
            ).map((t) => <li key={t} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-ok" />{t}</li>)}
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">{fr ? "Certifications IA" : "AI certifications"}</h2>
          <ul className="mt-3 grid gap-2 text-sm">
            {aiCerts.map((c) => <li key={c.title.fr}><span className="font-semibold">{c.title[locale]}</span> — {c.org} · {c.period[locale]}</li>)}
          </ul>
          <Link href={href(locale, "journey")} className="mt-4 inline-block text-sm font-semibold text-brand hover:underline">{fr ? "Voir toutes les certifications →" : "See all certifications →"}</Link>
        </div>
      </section>

      <Faq items={aiFaq} locale={locale} />

      <ContactCta locale={locale} title={fr ? "Prêt à faire travailler l'IA pour vos équipes ?" : "Ready to put AI to work for your teams?"} text={u.footerTagline} />
    </>
  );
}
