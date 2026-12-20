import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { certifications, education, experience, type TimelineItem } from "@/content/profile";
import { getUi } from "@/content/ui";
import { Icon } from "@/components/Icon";
import { ContactCta, PageHeader } from "@/components/ui";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "journey",
    title: locale === "fr" ? "Parcours de Data Scientist et entrepreneur" : "Data Scientist and entrepreneur journey",
    description: locale === "fr" ? "Fondateur de Djamba Group, Licence Data Science à l'Institut CERCO, certifications OpenClassrooms, SQL et Claude (Anthropic)." : "Founder of Djamba Group, Data Science degree at Institut CERCO, OpenClassrooms, SQL and Claude (Anthropic) certifications.",
  });
}

function Timeline({ items, locale }: { items: TimelineItem[]; locale: Locale }) {
  const u = getUi(locale);
  return (
    <ol className="relative ml-3 border-l-2 border-line">
      {items.map((it) => (
        <li key={it.title.fr + it.org} className="relative mb-8 pl-7 last:mb-0">
          <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-bg bg-accent" aria-hidden="true" />
          <p className="num text-sm text-accent">{it.period[locale]}</p>
          <h3 className="mt-0.5 text-lg font-semibold">{it.title[locale]}</h3>
          <p className="text-muted">{it.org}{it.place ? ` · ${it.place[locale]}` : ""}</p>
          {it.points && (
            <ul className="mt-3 grid gap-1.5 text-sm">
              {it.points.map((p) => <li key={p.fr} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-ok" />{p[locale]}</li>)}
            </ul>
          )}
          {(it.verifyUrl || it.credentialId) && (
            <p className="mt-2 flex flex-wrap items-center gap-3 text-sm">
              {it.verifyUrl && <a href={it.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"><Icon name="external" className="h-4 w-4" />{u.verify}</a>}
              {it.credentialId && <span className="text-muted">{u.credential} : <code className="text-xs">{it.credentialId}</code></span>}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

export default async function JourneyPage({ params }: P) {
  const { locale } = await params;
  const fr = locale === "fr";
  return (
    <>
      <PageHeader eyebrow={fr ? "Parcours : expérience, formation, certifications" : "Experience, education, certifications"} title={fr ? "Entrepreneur et étudiant en data science" : "Entrepreneur and data science student"}
        intro={fr ? "J'apprends en continu et j'applique aussitôt chez mes clients : chaque certification se retrouve dans un projet." : "I learn continuously and apply it right away with clients: every certification shows up in a project."} />
      <div className="container-page mt-12 grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="xp">
          <h2 id="xp" className="mb-6 text-2xl font-semibold">{fr ? "Expérience" : "Experience"}</h2>
          <Timeline items={experience} locale={locale} />
          <h2 className="mb-6 mt-12 text-2xl font-semibold">{fr ? "Formation" : "Education"}</h2>
          <Timeline items={education} locale={locale} />
        </section>
        <section aria-labelledby="certs">
          <h2 id="certs" className="mb-6 text-2xl font-semibold">{fr ? "Certifications" : "Certifications"}</h2>
          <Timeline items={certifications} locale={locale} />
        </section>
      </div>
      <ContactCta locale={locale} title={fr ? "Un poste ou une mission à me proposer ?" : "A role or a project for me?"} text={fr ? "Poste, mission ou collaboration : je suis disponible." : "A job, a project or a collaboration: I'm available."} />
    </>
  );
}
