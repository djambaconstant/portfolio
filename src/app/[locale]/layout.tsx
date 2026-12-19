import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import { siteConfig } from "@root/site.config";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { JsonLd } from "@/lib/seo";
import { profile } from "@/content/profile";
import { getUi } from "@/content/ui";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { themeScript } from "@/components/ThemeToggle";
import "../globals.css";

// next/font télécharge les polices au build et les sert depuis le site (aucun appel à Google Fonts).
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-jakarta", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-mono-jb", display: "swap" });

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f8f9fc" }, { media: "(prefers-color-scheme: dark)", color: "#0b1020" }],
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = (isLocale(locale) ? locale : "fr") as Locale;
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: `${profile.fullName} — ${profile.title[l]}`, template: `%s · ${siteConfig.shortName}` },
    description: profile.promise[l],
    authors: [{ name: profile.fullName }],
    creator: profile.fullName,
    verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION, other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const u = getUi(locale);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: profile.fullName,
    alternateName: ["Constant Foksouna", "Constant Djamba"],
    jobTitle: profile.title[locale],
    description: profile.promise[locale],
    url: siteConfig.url,
    image: `${siteConfig.url}/images/constant-foksouna.webp`,
    nationality: "Chad",
    address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Institut CERCO International" },
    worksFor: { "@id": `${siteConfig.url}/#djamba-group` },
    knowsAbout: ["Data Science", "Power BI", "SQL", "Python", "Machine Learning", "Artificial Intelligence", "Next.js"],
    knowsLanguage: ["fr", "en"],
    sameAs: [siteConfig.linkedin, siteConfig.github],
  };
  const agency = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#djamba-group`,
    name: "Djamba Group",
    url: siteConfig.agency,
    founder: { "@id": `${siteConfig.url}/#person` },
    foundingDate: "2025",
    areaServed: ["CI", "TD", "Africa"],
    address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
    serviceType: ["Data & BI", "AI consulting", "Web development", "Automation"],
  };

  const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC ?? "https://cloud.umami.is/script.js";

  return (
    <html lang={locale} className={`${jakarta.variable} ${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={person} />
        <JsonLd data={agency} />
      </head>
      <body className="min-h-dvh font-sans">
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <WhatsAppFloat label={u.whatsapp} message={u.whatsappMsg} />
        {umamiId && <Script src={umamiSrc} data-website-id={umamiId} strategy="afterInteractive" />}
      </body>
    </html>
  );
}
