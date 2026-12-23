import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { aiSteps, aiUseCases, certifications } from "@/content/profile";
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
    description: locale === "fr" ? "Consultant en intelligence artificielle à Abidjan : diagnostic, choix des outils (ChatGPT, Claude, n8n), intégration et formation de vos équipes." : "Artificial intelligence consultant in Abidjan: assessment, tool selection (ChatGPT, Claude, n8n), integration and team training.",
  });
}

export default async function AiPage({ params }: P) {
  const { locale } = await params;
  const fr = locale === "fr";
  const aiCerts = certifications.filter((c) => /claude|anthropic/i.test(c.org + c.title.fr));

  return (
    <>
      <PageHeader eyebrow={fr ? "Consultant IA à Abidjan" : "AI consultant in Abidjan"} title={fr ? "Intégrer l'IA dans votre entreprise" : "Bringing AI into your company"}
        intro={fr ? "Pour les directions, DSI et PME qui veulent utiliser l'IA et garder la maîtrise de leurs données." : "For leadership teams, IT departments and SMEs who want to use AI and stay in control of their data."} />

      <section className="container-page mt-12">
        <div className="card flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h2 className="text-xl font-semibold">{fr ? "Réservez un diagnostic IA" : "Book an AI assessment"}</h2>
            <p className="mt-1 text-muted">{fr ? "30 minutes pour passer en revue vos tâches et repérer celles où l'IA peut aider." : "30 minutes to go through your tasks and spot those where AI can help."}</p>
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
            <li key={s.name.fr} className="border-t border-line pt-4">
              <span className="num text-sm text-accent">{i + 1}</span>
              <h3 className="mt-1 text-lg">{s.name[locale]}</h3>
              <p className="mt-2 text-sm text-muted">{s.text[locale]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page mt-16">
        <SectionTitle eyebrow={fr ? "Cas d'usage" : "Use cases"} title={fr ? "Quatre usages possibles" : "Four possible uses"}
          intro={fr ? "Exemples à adapter à vos outils et à valider avec vos équipes." : "Examples to adapt to your tools and validate with your teams."} />
        <ul className="grid border-b border-line sm:grid-cols-2 sm:gap-x-12">
          {aiUseCases.map((c) => (
            <li key={c.name.fr} className="border-t border-line py-5">
              <h3 className="text-lg">{c.name[locale]}</h3><p className="mt-1 text-sm text-muted">{c.text[locale]}</p>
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
            ).map((t) => <li key={t} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{t}</li>)}
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">{fr ? "Certifications IA" : "AI certifications"}</h2>
          <ul className="mt-3 grid gap-2 text-sm">
            {aiCerts.map((c) => <li key={c.title.fr}><span className="font-semibold">{c.title[locale]}</span>, {c.org} · {c.period[locale]}</li>)}
          </ul>
          <Link href={href(locale, "journey")} className="mt-4 inline-block text-sm link">{fr ? "Voir toutes les certifications" : "See all certifications"}</Link>
        </div>
      </section>

      <Faq items={aiFaq} locale={locale} />

      <ContactCta locale={locale} title={fr ? "Vous envisagez d'utiliser l'IA ?" : "Are you considering using AI?"} text={fr ? "Décrivez-moi vos tâches et les outils que vous utilisez déjà." : "Tell me about your tasks and the tools you already use."} />
    </>
  );
}
