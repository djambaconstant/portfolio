import type { Locale } from "@/lib/i18n";
import type { FaqItem } from "@/content/faq";
import { JsonLd } from "@/lib/seo";
import { SectionTitle } from "./ui";

export function Faq({ items, locale }: { items: FaqItem[]; locale: Locale }) {
  const fr = locale === "fr";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q[locale], acceptedAnswer: { "@type": "Answer", text: i.a[locale] } })),
  };
  return (
    <section className="container-page mt-16">
      <JsonLd data={jsonLd} />
      <SectionTitle eyebrow="FAQ" title={fr ? "Questions fréquentes" : "Frequently asked questions"} />
      <div className="grid gap-3">
        {items.map((i) => (
          <details key={i.q.fr} className="card group p-5">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <span className="flex items-start justify-between gap-4">
                <span>{i.q[locale]}</span>
                <span aria-hidden className="text-brand transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 max-w-[65ch] text-muted">{i.a[locale]}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
