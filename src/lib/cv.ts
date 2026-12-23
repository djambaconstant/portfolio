import "server-only";
import { siteConfig } from "@root/site.config";
import { certifications, education, experience, languages, profile, skillGroups, softSkills } from "@/content/profile";
import { getProjects } from "./content";
import { metricValue, type Locale } from "./i18n";

/** F05 : le CV web et le CV PDF sont construits à partir de cette fonction, donc toujours à jour. */
export async function buildCv(locale: Locale) {
  const fr = locale === "fr";
  const projects = (await getProjects()).filter((p) => !p.inProgress);
  return {
    name: profile.fullName,
    title: profile.title[locale],
    summary: profile.summary[locale],
    seeking: profile.seeking[locale],
    contact: [
      profile.location[locale],
      siteConfig.whatsappDisplay,
      `${siteConfig.emailUser}@${siteConfig.emailDomain}`,
      siteConfig.linkedin.replace("https://www.", ""),
      siteConfig.github.replace("https://", ""),
      siteConfig.url.replace(/^https?:\/\//, ""),
    ],
    labels: {
      experience: fr ? "Expérience" : "Experience",
      projects: fr ? "Projets" : "Projects",
      skills: fr ? "Compétences" : "Skills",
      education: fr ? "Formation" : "Education",
      certifications: fr ? "Certifications" : "Certifications",
      languages: fr ? "Langues" : "Languages",
      soft: fr ? "Atouts" : "Strengths",
      seeking: fr ? "Recherche" : "Looking for",
    },
    experience: experience.map((e) => ({ period: e.period[locale], title: e.title[locale], org: `${e.org}${e.place ? `, ${e.place[locale]}` : ""}`, points: (e.points ?? []).map((p) => p[locale]) })),
    projects: projects.map((p) => ({
      title: p.title[locale],
      summary: p.summary[locale],
      // Les polices PDF standard n'ont pas le signe moins typographique (U+2212).
      metrics: p.metrics.slice(0, 3).map((m) => `${metricValue(m.value, locale)} ${m.label[locale]}`).join(" · ").replace(/\u2212/g, "-"),
      url: p.links.repo ?? "",
    })),
    skills: skillGroups.map((g) => ({
      group: g.name[locale],
      items: g.skills.map((s) => `${typeof s.name === "string" ? s.name : s.name[locale]}${s.level ? ` (${s.level[locale]})` : ""}`).join(", "),
    })),
    education: education.map((e) => ({ period: e.period[locale], title: e.title[locale], org: `${e.org}${e.place ? `, ${e.place[locale]}` : ""}` })),
    certifications: certifications.map((c) => ({ period: c.period[locale], title: c.title[locale], org: c.org })),
    languages: languages.map((l) => `${l.name[locale]}${fr ? " :" : ":"} ${l.level[locale]}`).join(" · "),
    soft: softSkills.map((s) => s[locale]),
  };
}
export type Cv = Awaited<ReturnType<typeof buildCv>>;
