import Link from "next/link";
import Image from "next/image";
import { siteConfig, whatsappLink } from "@root/site.config";
import { href, type Locale } from "@/lib/i18n";
import { getUi } from "@/content/ui";
import { skillName } from "@/content/profile";
import { domains, type Project } from "@/lib/content";
import { Icon, WhatsAppIcon } from "./Icon";

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="pattern border-b border-line">
      <div className="container-page py-14 md:py-20">
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
          {eyebrow && <><span className="eyebrow mb-2 block">{eyebrow}</span>{" "}</>}
          {title}
        </h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
      </div>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, intro, id }: { eyebrow?: string; title: string; intro?: string; id?: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </div>
  );
}

export function ProjectCard({ p, locale }: { p: Project; locale: Locale }) {
  const u = getUi(locale);
  return (
    <article className={`card group relative flex flex-col overflow-hidden transition ${p.inProgress ? "" : "hover:-translate-y-0.5 hover:border-brand"}`}>
      <div className="relative aspect-[16/9] overflow-hidden bg-surface-2">
        {p.cover ? (
          <Image src={p.cover} alt={p.coverAlt[locale]} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
        ) : (
          <ProjectPlaceholder p={p} locale={locale} />
        )}
        {p.inProgress && <span className="chip chip-text absolute left-3 top-3 !bg-accent-soft !text-accent">{u.inProgress}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">{domains[p.domain][locale]} · {p.year}</p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug">
          {p.inProgress ? p.title[locale] : <Link href={href(locale, "projects", p.slug)} className="after:absolute after:inset-0 after:content-['']">{p.title[locale]}</Link>}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-muted">{p.summary[locale]}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={u.skillsUsed}>
          {p.tools.slice(0, 4).map((t) => <li key={t} className="chip">{skillName(t, locale)}</li>)}
        </ul>
        {p.inProgress ? (
          <span className="mt-auto pt-5 text-sm font-semibold text-muted">{u.soon}</span>
        ) : (
          <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand">{u.readCase} <Icon name="arrow" className="h-4 w-4" /></span>
        )}
      </div>
    </article>
  );
}

/** Visuel généré à partir des chiffres du projet quand aucune capture n'est fournie. */
function ProjectPlaceholder({ p, locale }: { p: Project; locale: Locale }) {
  const m = p.metrics[0];
  return (
    <div className="pattern absolute inset-0 flex flex-col justify-end bg-gradient-to-br from-brand-soft to-accent-soft p-5">
      {m ? (
        <>
          <span className="num text-4xl text-brand-strong">{m.value}</span>
          <span className="text-sm text-muted">{m.label[locale]}</span>
        </>
      ) : (
        <span className="text-lg font-semibold text-brand-strong">{domains[p.domain][locale]}</span>
      )}
    </div>
  );
}

export function ContactCta({ locale, title, text }: { locale: Locale; title: string; text: string }) {
  const u = getUi(locale);
  return (
    <section className="container-page mt-20" aria-labelledby="cta-title">
      <div className="relative overflow-hidden rounded-3xl bg-brand-strong px-6 py-12 text-white md:px-12 dark:bg-brand-soft">
        <div className="pattern absolute inset-0 opacity-10" aria-hidden="true" />
        <div className="relative max-w-2xl">
          <h2 id="cta-title" className="text-2xl font-semibold md:text-3xl">{title}</h2>
          <p className="mt-3 text-white/85 dark:text-muted">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={href(locale, "contact")} className="btn bg-white text-brand-strong hover:bg-accent-soft dark:bg-brand dark:text-bg" data-umami-event="cta-final-contact">{u.contactMe} <Icon name="arrow" /></Link>
            <a href={whatsappLink(u.whatsappMsg)} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:bg-white/10 dark:text-ink" data-umami-event="cta-final-whatsapp">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BookingButtons({ locale, reason }: { locale: Locale; reason: string }) {
  const u = getUi(locale);
  const label15 = locale === "fr" ? "Appel de 15 min" : "15-min call";
  const label30 = locale === "fr" ? "Appel de 30 min" : "30-min call";
  const withReason = (url: string) => `${url}${url.includes("?") ? "&" : "?"}notes=${encodeURIComponent(reason)}`;
  if (!siteConfig.booking15 && !siteConfig.booking30) {
    const msg = locale === "fr" ? `Bonjour Constant, je souhaite réserver un appel (${reason}). Mes disponibilités : ` : `Hello Constant, I'd like to book a call (${reason}). My availability: `;
    return (
      <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-umami-event="cta-booking-whatsapp">
        <Icon name="calendar" /> {u.bookCall}
      </a>
    );
  }
  return (
    <div className="flex flex-wrap gap-3">
      {siteConfig.booking15 && <a href={withReason(siteConfig.booking15)} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-umami-event="cta-booking-15"><Icon name="calendar" /> {label15}</a>}
      {siteConfig.booking30 && <a href={withReason(siteConfig.booking30)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" data-umami-event="cta-booking-30"><Icon name="calendar" /> {label30}</a>}
    </div>
  );
}
