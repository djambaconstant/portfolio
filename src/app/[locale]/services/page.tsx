import Link from "next/link";
import { whatsappLink } from "@root/site.config";
import { href, type Locale } from "@/lib/i18n";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { getProjects } from "@/lib/content";
import { pillars, services, skillName } from "@/content/profile";
import { getUi } from "@/content/ui";
import { Icon } from "@/components/Icon";
import { Faq } from "@/components/Faq";
import { servicesFaq } from "@/content/faq";
import { ContactCta, PageHeader } from "@/components/ui";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "services",
    title: locale === "fr" ? "Power BI, IA et création de site web à Abidjan" : "Power BI, AI and website services in Abidjan",
    description: locale === "fr" ? "Création de tableaux de bord Power BI, bases de données, conseil IA, sites web et automatisations n8n pour les PME d'Abidjan. Livrables et délais clairs, devis sur demande." : "Power BI dashboard development, databases, AI consulting, websites and n8n automations for SMEs in Abidjan. Clear deliverables and timelines, quote on request.",
  });
}

export default async function ServicesPage({ params }: P) {
  const { locale } = await params;
  const u = getUi(locale);
  const fr = locale === "fr";
  const projects = await getProjects();

  const offers = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Djamba Group",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name[locale], description: s.pitch[locale], areaServed: "CI" } })),
  };

  return (
    <>
      <JsonLd data={offers} />
      <PageHeader eyebrow={fr ? "Services data, IA et web — Djamba Group" : "Data, AI and web services — Djamba Group"} title={fr ? "Des offres claires, des livrables concrets" : "Clear offers, concrete deliverables"}
        intro={fr ? "Djamba Group est l'agence data & web que j'ai fondée à Abidjan en 2025. Chaque mission démarre par un échange gratuit pour cadrer votre besoin et vous remettre un devis précis." : "Djamba Group is the data & web agency I founded in Abidjan in 2025. Every engagement starts with a free call to scope your need and send you a precise quote."} />

      <section className="container-page mt-12 grid gap-6 md:grid-cols-2">
        {services.map((s) => {
          const pillar = pillars.find((p) => p.id === s.id);
          const proofs = projects.filter((p) => p.tools.some((t) => s.skills.includes(t)) && !p.inProgress);
          const msg = fr ? `Bonjour Constant, je souhaite un devis pour : ${s.name.fr}.` : `Hello Constant, I'd like a quote for: ${s.name.en}.`;
          return (
            <article key={s.id} id={s.id} className="card flex flex-col p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name={pillar?.icon ?? "chart"} /></span>
                <h2 className="text-xl font-semibold">{s.name[locale]}</h2>
              </div>
              <p className="mt-3 text-muted">{s.pitch[locale]}</p>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-accent">{u.deliverables}</h3>
              <ul className="mt-2 grid gap-2">
                {s.deliverables.map((d) => <li key={d.fr} className="flex gap-2 text-sm"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-ok" />{d[locale]}</li>)}
              </ul>
              <dl className="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-surface-2 p-4 text-sm">
                <div><dt className="text-muted">{u.typicalDelay}</dt><dd className="font-semibold">{s.delay[locale]}</dd></div>
                <div><dt className="text-muted">{u.price}</dt><dd className="font-semibold">{u.onRequest}</dd></div>
              </dl>
              {proofs.length > 0 && (
                <p className="mt-4 text-sm text-muted">{u.provenBy} : {proofs.map((p, i) => (
                  <span key={p.slug}>{i > 0 && ", "}<Link className="font-semibold text-brand hover:underline" href={href(locale, "projects", p.slug)}>{p.title[locale]}</Link></span>
                ))}</p>
              )}
              <p className="mt-2 text-xs text-muted">{s.skills.map((t) => skillName(t, locale)).join(" · ")}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Link href={`${href(locale, "contact")}?motif=${s.id === "ai" ? "ia" : "client"}`} className="btn btn-primary" data-umami-event={`service-quote-${s.id}`}>{u.requestQuote}</Link>
                <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" data-umami-event={`service-whatsapp-${s.id}`}>WhatsApp</a>
              </div>
            </article>
          );
        })}
      </section>

      <section className="container-page mt-16">
        <h2 className="text-2xl font-semibold">{fr ? "Comment se déroule une mission" : "How an engagement works"}</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-4">
          {(fr
            ? ["Échange gratuit de 30 min", "Devis précis sous 48 h", "Réalisation avec points d'étape", "Livraison, formation, suivi"]
            : ["Free 30-min call", "Precise quote within 48 h", "Delivery with checkpoints", "Handover, training, follow-up"]
          ).map((s, i) => (
            <li key={s} className="card p-5"><span className="num text-sm text-accent">0{i + 1}</span><p className="mt-1 font-semibold">{s}</p></li>
          ))}
        </ol>
      </section>

      <Faq items={servicesFaq} locale={locale} />

      <ContactCta locale={locale} title={fr ? "Obtenez un devis adapté à votre projet" : "Get a quote tailored to your project"} text={fr ? "Les tarifs dépendent du périmètre : décrivez votre besoin, je vous réponds sous 24 h ouvrées." : "Pricing depends on scope: describe your need and I'll reply within one business day."} />
    </>
  );
}
