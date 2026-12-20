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
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 btn btn-primary">{u.skip}</a>
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link href={href(locale, "home")} className="flex items-center gap-2.5 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-sm text-white dark:text-bg">CF</span><span className="sr-only sm:hidden">Constant Foksouna</span>
          <span className="font-display hidden whitespace-nowrap leading-tight sm:block">Constant Foksouna<span className="block font-sans text-xs font-normal text-muted">Data · IA · Web</span></span>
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
          <Link href={href(locale, "contact")} className="btn btn-primary ml-1 hidden sm:inline-flex" data-umami-event="cta-header-contact">{u.contactMe}</Link>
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
