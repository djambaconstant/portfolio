import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { buildCv } from "@/lib/cv";
import { getUi } from "@/content/ui";
import { Icon } from "@/components/Icon";
import { PrintButton } from "@/components/PrintButton";

type P = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return pageMetadata({
    locale, route: "cv",
    title: locale === "fr" ? "CV de Djamba Constant Foksouna — Data Scientist, consultant IA" : "Resume of Djamba Constant Foksouna — Data Scientist, AI consultant",
    description: locale === "fr" ? "CV web imprimable et PDF en français et en anglais : expérience, projets, compétences, formation, certifications." : "Printable web resume and PDF in English and French: experience, projects, skills, education, certifications.",
  });
}

export default async function CvPage({ params }: P) {
  const { locale } = await params;
  const u = getUi(locale);
  const cv = await buildCv(locale);
  const fr = locale === "fr";
  return (
    <div className="container-page mt-10">
      <div className="no-print mb-6 flex flex-wrap gap-3">
        <a href={`/api/cv?lang=${locale}`} className="btn btn-primary" data-umami-event={`cv-download-${locale}`}><Icon name="download" /> {u.downloadCv}</a>
        <a href={`/api/cv?lang=${fr ? "en" : "fr"}`} className="btn btn-ghost" data-umami-event={`cv-download-${fr ? "en" : "fr"}`}><Icon name="download" /> {fr ? "English resume (PDF)" : "CV en français (PDF)"}</a>
        <PrintButton label={u.print} />
      </div>
      <article className="card p-6 md:p-10">
        <header className="flex flex-col gap-5 border-b-2 border-brand pb-6 sm:flex-row sm:items-center">
          <Image src="/images/constant-foksouna.webp" alt="" width={110} height={138} quality={85} className="rounded-xl border border-line" />
          <div>
            <h1 className="text-3xl font-semibold">{cv.name}</h1>
            <p className="mt-1 text-lg text-brand">{cv.title}</p>
            <p className="mt-2 text-sm text-muted">{cv.contact.filter((c) => !c.includes("@")).join(" · ")}</p>
          </div>
        </header>
        <p className="mt-5">{cv.summary}</p>
        <p className="mt-2"><strong className="font-semibold">{cv.labels.seeking} :</strong> {cv.seeking}</p>
        <div className="mt-6 grid gap-8 md:grid-cols-[1.7fr_1fr]">
          <div>
            <h2 className="eyebrow mt-2">{cv.labels.experience}</h2>
            {cv.experience.map((e) => (
              <section key={e.title} className="mt-3">
                <h3 className="font-semibold">{e.title} — {e.org}</h3>
                <p className="text-sm text-muted">{e.period}</p>
                <ul className="mt-1 list-disc pl-5 text-sm">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </section>
            ))}
            <h2 className="eyebrow mt-8">{cv.labels.projects}</h2>
            {cv.projects.map((p) => (
              <section key={p.title} className="mt-3">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm">{p.summary}</p>
                {p.metrics && <p className="text-sm text-muted">{p.metrics}</p>}
              </section>
            ))}
            <h2 className="eyebrow mt-8">{cv.labels.education}</h2>
            {cv.education.map((e) => (
              <p key={e.title} className="mt-2 text-sm"><span className="font-semibold">{e.title}</span> — {e.org} <span className="text-muted">({e.period})</span></p>
            ))}
          </div>
          <div>
            <h2 className="eyebrow mt-2">{cv.labels.skills}</h2>
            {cv.skills.map((g) => <p key={g.group} className="mt-2 text-sm"><span className="font-semibold">{g.group} :</span> {g.items}</p>)}
            <h2 className="eyebrow mt-8">{cv.labels.certifications}</h2>
            <ul className="mt-2 grid gap-1.5 text-sm">{cv.certifications.map((c) => <li key={c.title}>{c.title} <span className="text-muted">— {c.org}, {c.period}</span></li>)}</ul>
            <h2 className="eyebrow mt-8">{cv.labels.languages}</h2>
            <p className="mt-2 text-sm">{cv.languages}</p>
            <h2 className="eyebrow mt-8">{cv.labels.soft}</h2>
            <ul className="mt-2 list-disc pl-5 text-sm">{cv.soft.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </article>
    </div>
  );
}
