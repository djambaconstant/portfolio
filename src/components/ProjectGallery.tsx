"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

type Opt = { value: string; label: string };
type Item = { slug: string; domain: string; tools: string[]; card: ReactNode };
type Labels = { domain: string; tool: string; all: string; reset: string; results: string[]; empty: string };

/** F07 : filtres combinables (domaine + outil), état dans l'URL donc partageable. Cartes rendues côté serveur. */
export function ProjectGallery({ items, domains, tools, labels }: { items: Item[]; domains: Opt[]; tools: Opt[]; labels: Labels }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const domain = sp.get("domaine") ?? "";
  const tool = sp.get("outil") ?? "";

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(sp.toString());
    if (value) next.set(key, value); else next.delete(key);
    const q = next.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  const shown = items.filter((i) => (!domain || i.domain === domain) && (!tool || i.tools.includes(tool)));

  const group = (name: string, k: string, opts: Opt[], current: string) => (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-muted">{name}</legend>
      <div className="flex flex-wrap gap-2">
        {[{ value: "", label: labels.all }, ...opts].map((o) => (
          <button key={o.value || "all"} type="button" aria-pressed={current === o.value} onClick={() => set(k, o.value)}
            className={`min-h-10 rounded-full border px-3.5 text-sm font-semibold transition ${current === o.value ? "border-brand bg-brand text-white dark:text-bg" : "border-line bg-surface text-muted hover:border-brand hover:text-brand"}`}>
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <>
      <div className="card mb-8 grid gap-5 p-5">
        {group(labels.domain, "domaine", domains, domain)}
        {group(labels.tool, "outil", tools, tool)}
        <div className="flex items-center justify-between text-sm">
          <p aria-live="polite" className="font-semibold">{labels.results[Math.min(shown.length, 2)].replace("{n}", String(shown.length))}</p>
          {(domain || tool) && <button type="button" className="font-semibold text-brand hover:underline" onClick={() => router.replace(pathname, { scroll: false })}>{labels.reset}</button>}
        </div>
      </div>
      {shown.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.map((i) => <div key={i.slug} className="grid">{i.card}</div>)}</div>
      ) : (
        <p className="card p-8 text-center text-muted">{labels.empty}</p>
      )}
    </>
  );
}
