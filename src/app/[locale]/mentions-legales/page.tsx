import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@root/site.config";
import { PageHeader } from "@/components/ui";
import { EmailLink } from "@/components/EmailLink";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "legal",
    title: locale === "fr" ? "Mentions légales et politique de confidentialité" : "Legal notice and privacy policy",
    description: locale === "fr" ? "Éditeur, hébergeur, données personnelles (loi ivoirienne n° 2013-450), cookies et vos droits." : "Publisher, host, personal data (Ivorian law no. 2013-450), cookies and your rights.",
  });
}

export default async function LegalPage({ params }: P) {
  const { locale } = await params;
  const fr = locale === "fr";
  const h2 = "mt-10 text-xl font-semibold";
  return (
    <>
      <PageHeader title={fr ? "Mentions légales et confidentialité" : "Legal notice and privacy"} />
      <div className="container-page mt-10 max-w-3xl leading-relaxed text-muted [&_strong]:text-ink">
        {fr ? (
          <>
            <h2 className={h2 + " text-ink"}>Éditeur du site</h2>
            <p className="mt-3"><strong>{siteConfig.name}</strong>, fondateur de Djamba Group, {siteConfig.city}, {siteConfig.country}. Contact : formulaire de la page Contact ou WhatsApp {siteConfig.whatsappDisplay}.</p>
            <div className="mt-3"><EmailLink label="Afficher l'e-mail" /></div>
            <h2 className={h2 + " text-ink"}>Hébergement</h2>
            <p className="mt-3">Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.</p>
            <h2 className={h2 + " text-ink"}>Propriété intellectuelle</h2>
            <p className="mt-3">Les textes, visuels et études de cas sont la propriété de {siteConfig.name}, sauf mention contraire. Le code des projets publié sur GitHub suit sa propre licence. Les données publiques citées (FAO, NASA, NOAA…) restent soumises aux conditions de leurs producteurs.</p>

            <h2 id="confidentialite" className={h2 + " scroll-mt-24 text-ink"}>Politique de confidentialité</h2>
            <p className="mt-3">Ce site respecte la <strong>loi ivoirienne n° 2013-450 du 19 juin 2013</strong> relative à la protection des données à caractère personnel, sous le contrôle de l&apos;<strong>ARTCI</strong>.</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li><strong>Données collectées :</strong> celles que vous saisissez dans le formulaire de contact (nom, e-mail, téléphone facultatif, organisation, message et informations liées à votre motif).</li>
              <li><strong>Finalité :</strong> répondre à votre demande et assurer le suivi de l&apos;échange. Aucune revente, aucune prospection sans votre accord.</li>
              <li><strong>Base légale :</strong> votre consentement, donné par la case à cocher du formulaire.</li>
              <li><strong>Durée de conservation :</strong> 24 mois au maximum après le dernier échange, puis suppression.</li>
              <li><strong>Destinataires et sous-traitants :</strong> {siteConfig.name} uniquement ; hébergement de la base (Supabase), envoi d&apos;e-mails (Resend), protection anti-robot (Cloudflare Turnstile).</li>
              <li><strong>Vos droits :</strong> accès, rectification, opposition et suppression sur simple demande via le formulaire, WhatsApp ou en répondant à l&apos;e-mail d&apos;accusé de réception. Vous pouvez aussi saisir l&apos;ARTCI.</li>
            </ul>
            <h2 className={h2 + " text-ink"}>Cookies et mesure d&apos;audience</h2>
            <p className="mt-3">Aucun cookie publicitaire. La mesure d&apos;audience (Umami) est anonyme, sans cookie, et sert uniquement à savoir quelles pages et quels boutons sont utiles. Le choix du thème clair/sombre est mémorisé dans votre navigateur (stockage local), jamais transmis.</p>
          </>
        ) : (
          <>
            <h2 className={h2 + " text-ink"}>Publisher</h2>
            <p className="mt-3"><strong>{siteConfig.name}</strong>, founder of Djamba Group, {siteConfig.city}, {siteConfig.country}. Contact: the form on the Contact page or WhatsApp {siteConfig.whatsappDisplay}.</p>
            <div className="mt-3"><EmailLink label="Show email" /></div>
            <h2 className={h2 + " text-ink"}>Hosting</h2>
            <p className="mt-3">Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA — vercel.com.</p>
            <h2 className={h2 + " text-ink"}>Intellectual property</h2>
            <p className="mt-3">Texts, visuals and case studies belong to {siteConfig.name} unless stated otherwise. Project code on GitHub follows its own license. Public data cited (FAO, NASA, NOAA…) remains subject to its producers&apos; terms.</p>
            <h2 id="confidentialite" className={h2 + " scroll-mt-24 text-ink"}>Privacy policy</h2>
            <p className="mt-3">This site complies with <strong>Ivorian law no. 2013-450 of 19 June 2013</strong> on personal data protection, supervised by <strong>ARTCI</strong>.</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li><strong>Data collected:</strong> what you enter in the contact form (name, email, optional phone, organization, message and details related to your reason).</li>
              <li><strong>Purpose:</strong> answering your request and following up. No resale, no marketing without your consent.</li>
              <li><strong>Legal basis:</strong> your consent, given through the form checkbox.</li>
              <li><strong>Retention:</strong> 24 months at most after the last exchange, then deletion.</li>
              <li><strong>Recipients and processors:</strong> {siteConfig.name} only; database hosting (Supabase), email delivery (Resend), anti-bot protection (Cloudflare Turnstile).</li>
              <li><strong>Your rights:</strong> access, correction, objection and deletion on simple request via the form, WhatsApp or by replying to the confirmation email. You may also contact ARTCI.</li>
            </ul>
            <h2 className={h2 + " text-ink"}>Cookies and analytics</h2>
            <p className="mt-3">No advertising cookies. Analytics (Umami) is anonymous and cookie-free, used only to learn which pages and buttons are useful. Your light/dark theme choice is stored locally in your browser and never sent.</p>
          </>
        )}
      </div>
    </>
  );
}
