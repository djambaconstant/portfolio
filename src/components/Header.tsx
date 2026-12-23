"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { href, type Locale, type RouteKey } from "@/lib/i18n";
import { getUi } from "@/content/ui";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";
import { LangSwitch } from "./LangSwitch";

const items: RouteKey[] = ["projects", "services", "ai", "journey", "skills", "about"];

export function Header({ locale }: { locale: Locale }) {
  const u = getUi(locale);
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (k: RouteKey) => pathname.startsWith(href(locale, k));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 btn btn-primary">{u.skip}</a>
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link href={href(locale, "home")} className="font-display text-lg leading-tight text-brand-strong sm:whitespace-nowrap">
          Constant Foksouna<span className="hidden font-sans text-xs font-normal text-muted sm:block">Data · IA · Web</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {items.map((k) => (
              <li key={k}>
                <Link href={href(locale, k)} aria-current={isActive(k) ? "page" : undefined}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold ${isActive(k) ? "text-brand" : "text-muted hover:text-ink"}`}>
                  {u.nav[k as keyof typeof u.nav]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LangSwitch locale={locale} label={u.switchLang} />
          <ThemeToggle label={u.theme} />
          <Link href={href(locale, "contact")} className="btn btn-primary ml-1 max-[479px]:!hidden" data-umami-event="cta-header-contact">{u.contactMe}</Link>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-xl xl:hidden" aria-expanded={open} aria-controls="mobile-nav"
            aria-label={open ? u.close : u.menu} onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Navigation mobile" className="border-t border-line bg-bg xl:hidden">
          <ul className="container-page grid gap-1 py-3">
            {[...items, "cv" as RouteKey, "contact" as RouteKey].map((k) => (
              <li key={k}>
                <Link href={href(locale, k)} className="block rounded-lg px-3 py-3 font-semibold hover:bg-surface-2">{u.nav[k as keyof typeof u.nav]}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
