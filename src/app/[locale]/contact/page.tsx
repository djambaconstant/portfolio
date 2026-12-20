import { Suspense } from "react";
import { siteConfig, whatsappLink } from "@root/site.config";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getUi } from "@/content/ui";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { EmailLink } from "@/components/EmailLink";
import { BookingButtons, PageHeader } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "contact",
    title: locale === "fr" ? "Contact : Data Scientist et consultant IA" : "Contact a Data Scientist & AI consultant",
    description: locale === "fr" ? "Contactez Djamba Constant Foksouna, Data Scientist et consultant IA à Abidjan : formulaire, WhatsApp ou appel. Recrutement, projet data, conseil IA. Réponse sous 24 h." : "Contact Djamba Constant Foksouna, Data Scientist and AI consultant in Abidjan: form, WhatsApp or call. Hiring, data projects, AI consulting. Reply within 24 h.",
  });
}

export default async function ContactPage({ params }: P) {
  const { locale } = await params;
  const u = getUi(locale);
  const fr = locale === "fr";
  return (
    <>
      <PageHeader eyebrow={fr ? "Contacter un Data Scientist à Abidjan" : "Contact a Data Scientist in Abidjan"} title={fr ? "Parlons de votre besoin" : "Let's talk about your needs"}
        intro={fr ? "Choisissez votre motif : le formulaire s'adapte. Réponse sous 24 h ouvrées." : "Pick your reason: the form adapts. Reply within one business day."} />
      <div className="container-page mt-10 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <Suspense fallback={null}><ContactForm locale={locale} /></Suspense>
        <aside className="grid content-start gap-4">
          <div className="card p-5">
            <h2 className="font-semibold">{fr ? "Le plus rapide" : "Fastest"}</h2>
            <a href={whatsappLink(u.whatsappMsg)} target="_blank" rel="noopener noreferrer" className="btn mt-3 w-full bg-[#1f8f4e] text-white hover:bg-[#177a41]" data-umami-event="contact-whatsapp">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
            <p className="mt-2 text-center text-sm text-muted">{siteConfig.whatsappDisplay}</p>
          </div>
          <div className="card p-5">
            <h2 className="font-semibold">{fr ? "Réserver un appel" : "Book a call"}</h2>
            <p className="mt-1 text-sm text-muted">{fr ? "15 ou 30 minutes, en visio ou par téléphone." : "15 or 30 minutes, video or phone."}</p>
            <div className="mt-3"><BookingButtons locale={locale} reason="Contact" /></div>
          </div>
          <div className="card grid gap-2 p-5">
            <h2 className="font-semibold">{u.links}</h2>
            <EmailLink label={u.email} className="btn btn-ghost w-full" />
            <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer me" className="btn btn-ghost w-full" data-umami-event="contact-linkedin"><Icon name="linkedin" /> LinkedIn</a>
            <a href={siteConfig.github} target="_blank" rel="noopener noreferrer me" className="btn btn-ghost w-full" data-umami-event="contact-github"><Icon name="github" /> GitHub</a>
            {siteConfig.freelance.map((f) => <a key={f.url} href={f.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">{f.label}</a>)}
            <a href={`/api/cv?lang=${locale}`} className="btn btn-ghost w-full" data-umami-event="contact-cv"><Icon name="download" /> {u.downloadCv}</a>
          </div>
          <p className="text-sm text-muted">{siteConfig.city}, {siteConfig.country}</p>
        </aside>
      </div>
    </>
  );
}
