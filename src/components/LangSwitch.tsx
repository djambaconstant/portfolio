"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { switchPath, type Locale } from "@/lib/i18n";

export function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const other: Locale = locale === "fr" ? "en" : "fr";
  return (
    <Link href={switchPath(pathname, other)} hrefLang={other} lang={other} aria-label={label} title={label}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-xl px-2 text-sm font-semibold uppercase text-muted hover:bg-surface-2 hover:text-ink">
      {other}
    </Link>
  );
}
