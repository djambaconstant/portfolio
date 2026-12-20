import Image from "next/image";
import { type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { aboutStory, interests, profile, values } from "@/content/profile";
import { BookingButtons, ContactCta, PageHeader } from "@/components/ui";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "about",
    title: locale === "fr" ? "À propos : Data Scientist tchadien à Abidjan" : "About: Chadian Data Scientist in Abidjan",
    description: locale === "fr" ? "Djamba Constant Foksouna, Data Scientist tchadien installé à Abidjan et fondateur de Djamba Group : un parcours entre Tchad, Bénin, Cameroun et Côte d'Ivoire, et ses valeurs." : "Djamba Constant Foksouna, a Chadian Data Scientist based in Abidjan and founder of Djamba Group: a journey through Chad, Benin, Cameroon and Côte d'Ivoire, and his values.",
  });
}

export default async function AboutPage({ params }: P) {
  const { locale } = await params;
  const fr = locale === "fr";
  const video = process.env.NEXT_PUBLIC_PITCH_VIDEO; // URL d'une vidéo MP4 de 60 s
  const captions = process.env.NEXT_PUBLIC_PITCH_CAPTIONS_FR; // fichier .vtt
  const captionsEn = process.env.NEXT_PUBLIC_PITCH_CAPTIONS_EN;

  return (
    <>
      <PageHeader eyebrow={fr ? "À propos de Djamba Constant Foksouna" : "About Djamba Constant Foksouna"} title={fr ? "Tchadien, installé à Abidjan, tourné vers l'Afrique" : "Chadian, based in Abidjan, focused on Africa"} />
      <div className="container-page mt-12 grid gap-12 md:grid-cols-[1fr_20rem]">
        <div className="grid gap-5 text-lg leading-relaxed">
          {aboutStory.map((p, i) => <p key={i} className={i === aboutStory.length - 1 ? "border-l-4 border-accent pl-4 italic text-muted" : ""}>{p[locale]}</p>)}

          {video && (
            <figure className="mt-6">
              <video controls preload="none" className="w-full rounded-2xl border border-line" poster="/images/constant-foksouna.webp">
                <source src={video} type="video/mp4" />
                {captions && <track kind="subtitles" src={captions} srcLang="fr" label="Français" default={fr} />}
                {captionsEn && <track kind="subtitles" src={captionsEn} srcLang="en" label="English" default={!fr} />}
              </video>
              <figcaption className="mt-2 text-sm text-muted">{fr ? "Pitch de 60 secondes, sous-titré" : "60-second pitch, subtitled"}</figcaption>
            </figure>
          )}

          <h2 className="mt-8 text-2xl font-semibold">{fr ? "Mes valeurs" : "My values"}</h2>
          <ul className="grid gap-4 text-base sm:grid-cols-3">
            {values.map((v) => (
              <li key={v.name.fr} className="card p-5"><p className="font-semibold text-brand">{v.name[locale]}</p><p className="mt-1 text-sm text-muted">{v.text[locale]}</p></li>
            ))}
          </ul>

          <div className="card mt-6 p-6 text-base">
            <h2 className="text-xl font-semibold">{fr ? "Partenaires et collaborateurs" : "Partners and collaborators"}</h2>
            <p className="mt-2 text-muted">{fr ? "Agence, freelance ou institution : je cherche des complémentarités en data, IA et web. Réservons 30 minutes pour en parler." : "Agency, freelancer or institution: I'm looking for complementary partners in data, AI and web. Let's book 30 minutes."}</p>
            <div className="mt-4"><BookingButtons locale={locale} reason={fr ? "Partenariat" : "Partnership"} /></div>
          </div>
        </div>
        <aside className="grid content-start gap-5">
          <Image src="/images/constant-foksouna.webp" alt={fr ? "Portrait de Djamba Constant Foksouna" : "Portrait of Djamba Constant Foksouna"} width={1000} height={1250} quality={85} sizes="(min-width: 768px) 320px, 100vw" className="rounded-2xl border border-line" />
          <dl className="card grid gap-3 p-5 text-sm">
            <div><dt className="text-muted">{fr ? "Nationalité" : "Nationality"}</dt><dd className="font-semibold">{profile.nationality[locale]}</dd></div>
            <div><dt className="text-muted">{fr ? "Basé à" : "Based in"}</dt><dd className="font-semibold">{profile.location[locale]}</dd></div>
            <div><dt className="text-muted">{fr ? "Recherche" : "Looking for"}</dt><dd className="font-semibold">{profile.seeking[locale]}</dd></div>
            <div><dt className="text-muted">{fr ? "Centres d'intérêt" : "Interests"}</dt><dd className="font-semibold">{interests.map((i) => i[locale]).join(", ")}</dd></div>
          </dl>
        </aside>
      </div>
      <ContactCta locale={locale} title={fr ? "Faisons connaissance" : "Let's get to know each other"} text={fr ? "Un projet, un poste, une idée de collaboration : écrivez-moi." : "A project, a role, a collaboration idea: get in touch."} />
    </>
  );
}
