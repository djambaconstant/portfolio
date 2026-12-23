import Link from "next/link";
import { siteConfig, whatsappLink } from "@root/site.config";
import { href, type Locale, type RouteKey } from "@/lib/i18n";
import { getUi } from "@/content/ui";
import { Icon, WhatsAppIcon } from "./Icon";
import { EmailLink } from "./EmailLink";

export function Footer({ locale }: { locale: Locale }) {
  const u = getUi(locale);
  const nav: RouteKey[] = ["projects", "services", "ai", "journey", "skills", "about", "cv", "contact"];
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-semibold">{siteConfig.name}</p>
          <p className="mt-2 max-w-xs text-sm text-muted">{u.footerTagline}</p>
          <p className="mt-2 text-sm text-muted">{siteConfig.city}, {siteConfig.country}</p>
        </div>
        <nav aria-label="Pied de page">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {nav.map((k) => (
              <li key={k}><Link className="text-muted hover:text-brand" href={href(locale, k)}>{u.nav[k as keyof typeof u.nav]}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2 lg:col-span-1">
          <p className="text-sm font-semibold">{u.links}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            <li><a className="btn btn-ghost !min-h-10 !px-3" href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer me" data-umami-event="footer-linkedin"><Icon name="linkedin" /> LinkedIn</a></li>
            <li><a className="btn btn-ghost !min-h-10 !px-3" href={siteConfig.github} target="_blank" rel="noopener noreferrer me" data-umami-event="footer-github"><Icon name="github" /> GitHub</a></li>
            <li><a className="btn btn-ghost !min-h-10 !px-3" href={siteConfig.agency} target="_blank" rel="noopener noreferrer">Djamba Group</a></li>
            {siteConfig.freelance.map((f) => (
              <li key={f.url}><a className="btn btn-ghost !min-h-10 !px-3" href={f.url} target="_blank" rel="noopener noreferrer">{f.label}</a></li>
            ))}
            <li><a className="btn btn-ghost !min-h-10 !px-3" href={whatsappLink(u.whatsappMsg)} target="_blank" rel="noopener noreferrer" data-umami-event="footer-whatsapp"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a></li>
            <li><EmailLink className="btn btn-ghost !min-h-10 !px-3" /></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. {u.rights}</p>
          <Link href={href(locale, "legal")} className="hover:text-brand">{u.legal}</Link>
        </div>
      </div>
    </footer>
  );
}
