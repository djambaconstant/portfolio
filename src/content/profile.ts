/**
 * Données de profil : une seule source pour le site, le CV web et le CV PDF (F05).
 * Les projets et témoignages sont gérés dans l'admin Keystatic (/keystatic).
 */
import type { L } from "@/lib/i18n";

export const profile = {
  firstName: "Constant",
  fullName: "Djamba Constant Foksouna",
  title: {
    fr: "Data Scientist · Consultant IA · Fondateur de Djamba Group",
    en: "Data Scientist · AI Consultant · Founder of Djamba Group",
  } satisfies L,
  promise: {
    fr: "J'aide les entreprises africaines à transformer leurs données en décisions et à intégrer l'IA dans leur travail — Power BI, Python, SQL, ML, IA et web.",
    en: "I help African businesses turn their data into decisions and bring AI into their daily work — Power BI, Python, SQL, ML, AI and web.",
  } satisfies L,
  availability: {
    fr: "Disponible : emploi, missions, collaborations",
    en: "Available: jobs, projects, collaborations",
  } satisfies L,
  seeking: {
    fr: "Un poste (CDI, CDD), des missions ou des collaborations — à Abidjan ou à distance.",
    en: "A job (permanent or fixed-term), projects or collaborations — in Abidjan or remote.",
  } satisfies L,
  location: { fr: "Abidjan, Côte d'Ivoire", en: "Abidjan, Côte d'Ivoire" } satisfies L,
  nationality: { fr: "Tchadien", en: "Chadian" } satisfies L,
  summary: {
    fr: "Étudiant en Licence Data Science et fondateur de Djamba Group, agence data & web à Abidjan. Je conçois des bases de données, des tableaux de bord Power BI, des analyses statistiques et des applications web, et j'accompagne les entreprises dans l'adoption de l'IA.",
    en: "Data Science undergraduate and founder of Djamba Group, a data & web agency in Abidjan. I design databases, Power BI dashboards, statistical analyses and web applications, and I help companies adopt AI.",
  } satisfies L,
};

export const pillars = [
  {
    id: "data",
    icon: "chart",
    name: { fr: "Data & BI", en: "Data & BI" },
    text: {
      fr: "Bases SQL, nettoyage, analyses statistiques et tableaux de bord Power BI pour piloter l'activité.",
      en: "SQL databases, data cleaning, statistical analysis and Power BI dashboards to run the business.",
    },
  },
  {
    id: "ai",
    icon: "spark",
    name: { fr: "Conseil IA", en: "AI consulting" },
    text: {
      fr: "Diagnostic, choix des outils, intégration et formation des équipes à un usage sûr de l'IA.",
      en: "Assessment, tool selection, integration and team training for a safe use of AI.",
    },
  },
  {
    id: "web",
    icon: "code",
    name: { fr: "Développement web", en: "Web development" },
    text: {
      fr: "Sites et applications React, Next.js et Supabase, rapides et faciles à maintenir.",
      en: "Fast, maintainable websites and apps with React, Next.js and Supabase.",
    },
  },
  {
    id: "automation",
    icon: "bolt",
    name: { fr: "Automatisation", en: "Automation" },
    text: {
      fr: "Workflows n8n qui suppriment les tâches répétitives : relances, rapports, synchronisations.",
      en: "n8n workflows that remove repetitive work: follow-ups, reports, data syncs.",
    },
  },
] as const;

/* ---------- Compétences (F09 : chaque compétence renvoie aux projets qui la prouvent) ---------- */
export type Skill = { id: string; name: string | L; level?: L };
export type SkillGroup = { name: L; skills: Skill[] };

const notions: L = { fr: "notions", en: "basic" };

export const skillGroups: SkillGroup[] = [
  {
    name: { fr: "Langages", en: "Languages" },
    skills: [
      { id: "python", name: "Python" },
      { id: "pandas", name: "pandas · NumPy" },
      { id: "scikit-learn", name: "scikit-learn" },
      { id: "matplotlib", name: "Matplotlib · Seaborn" },
      { id: "sql", name: "SQL" },
      { id: "r", name: "R", level: notions },
    ],
  },
  {
    name: { fr: "Bases de données", en: "Databases" },
    skills: [
      { id: "sqlite", name: "SQLite" },
      { id: "postgresql", name: "PostgreSQL" },
      { id: "mysql", name: "MySQL" },
      { id: "sql-server", name: "SQL Server" },
      { id: "supabase", name: "Supabase" },
    ],
  },
  {
    name: { fr: "Visualisation & BI", en: "Visualization & BI" },
    skills: [
      { id: "power-bi", name: "Power BI" },
      { id: "dax", name: "DAX" },
      { id: "tableau", name: "Tableau" },
      { id: "excel", name: { fr: "Excel avancé · Power Query", en: "Advanced Excel · Power Query" } },
    ],
  },
  {
    name: { fr: "Statistiques & Machine Learning", en: "Statistics & Machine Learning" },
    skills: [
      { id: "statistics", name: { fr: "Statistiques · tests · régression", en: "Statistics · testing · regression" } },
      { id: "machine-learning", name: "Machine Learning" },
    ],
  },
  {
    name: { fr: "Web & automatisation", en: "Web & automation" },
    skills: [
      { id: "react", name: "React" },
      { id: "nextjs", name: "Next.js" },
      { id: "typescript", name: "TypeScript · JavaScript" },
      { id: "html-css", name: "HTML · CSS" },
      { id: "n8n", name: "n8n" },
    ],
  },
  {
    name: { fr: "IA & outils", en: "AI & tools" },
    skills: [
      { id: "ai", name: { fr: "IA générative · LLM (Claude)", en: "Generative AI · LLMs (Claude)" } },
      { id: "git", name: "Git · GitHub" },
      { id: "jupyter", name: "Jupyter · Google Colab" },
      { id: "spark", name: "Spark · Airflow · Cloud", level: notions },
    ],
  },
];

export const allSkills = skillGroups.flatMap((g) => g.skills);
export const skillName = (id: string, locale: "fr" | "en") => {
  const n = allSkills.find((s) => s.id === id)?.name ?? id;
  return typeof n === "string" ? n : n[locale];
};

export const softSkills: L[] = [
  { fr: "Transformer un besoin métier en question analytique", en: "Turning a business need into an analytical question" },
  { fr: "Communication et vulgarisation des résultats", en: "Communicating and explaining results clearly" },
  { fr: "Gestion de projet et relation client", en: "Project management and client relations" },
  { fr: "Formation et accompagnement", en: "Training and coaching" },
  { fr: "Autonomie, rigueur, gestion des priorités", en: "Autonomy, rigor, prioritization" },
];

export const languages: { name: L; level: L }[] = [
  { name: { fr: "Français", en: "French" }, level: { fr: "langue maternelle", en: "native" } },
  { name: { fr: "Anglais", en: "English" }, level: { fr: "courant", en: "fluent" } },
];

export const interests: L[] = [
  { fr: "Podcasts", en: "Podcasts" },
  { fr: "Lecture", en: "Reading" },
];

/* ---------- Parcours (F10) ---------- */
export type TimelineItem = {
  kind: "experience" | "education" | "certification";
  period: L;
  title: L;
  org: string;
  place?: L;
  points?: L[];
  verifyUrl?: string;
  credentialId?: string;
};

export const experience: TimelineItem[] = [
  {
    kind: "experience",
    period: { fr: "Depuis 2025", en: "Since 2025" },
    title: { fr: "Fondateur — agence data & web", en: "Founder — data & web agency" },
    org: "Djamba Group",
    place: { fr: "Abidjan", en: "Abidjan" },
    points: [
      { fr: "Tableaux de bord Power BI pour le suivi d'indicateurs", en: "Power BI dashboards to track KPIs" },
      { fr: "Automatisation de tâches répétitives avec n8n", en: "Automating repetitive tasks with n8n" },
      { fr: "Applications web React, Next.js et Supabase pour des clients locaux", en: "React, Next.js and Supabase web apps for local clients" },
      { fr: "Accompagnement d'entreprises dans l'intégration et l'usage de l'IA", en: "Helping companies integrate and use AI" },
      { fr: "Gestion de projet, prospection et relation client en autonomie", en: "Independent project management, business development and client relations" },
    ],
  },
];

export const education: TimelineItem[] = [
  {
    kind: "education",
    period: { fr: "En cours", en: "Ongoing" },
    title: { fr: "Licence Data Science", en: "Bachelor's degree in Data Science" },
    org: "Institut CERCO International",
    place: { fr: "Abidjan", en: "Abidjan" },
  },
  {
    kind: "education",
    period: { fr: "2024 – 2025", en: "2024 – 2025" },
    title: { fr: "Baccalauréat série D, mention Assez bien", en: "Scientific Baccalaureate (Series D), with honours" },
    org: "Lycée Hérédité",
    place: { fr: "N'Djamena, Tchad", en: "N'Djamena, Chad" },
  },
  {
    kind: "education",
    period: { fr: "2021 – 2022", en: "2021 – 2022" },
    title: { fr: "BEPC", en: "Lower secondary certificate (BEPC)" },
    org: "Lycée classique de Dschang",
    place: { fr: "Dschang, Cameroun", en: "Dschang, Cameroon" },
  },
];

/** Renseigner verifyUrl pour chaque certificat (lien public de vérification). */
export const certifications: TimelineItem[] = [
  { kind: "certification", period: { fr: "Oct. 2026", en: "Oct 2026" }, title: { fr: "Claude 101", en: "Claude 101" }, org: "Anthropic — Claude Academy", credentialId: "8120414b623ac8781e2cc7fc91972a2e", verifyUrl: "" },
  { kind: "certification", period: { fr: "Nov. 2026", en: "Nov 2026" }, title: { fr: "Diploma in SQL: Beginner to Advanced Levels", en: "Diploma in SQL: Beginner to Advanced Levels" }, org: "Unithema (3 mois en ligne)", verifyUrl: "" },
  { kind: "certification", period: { fr: "Mars 2026", en: "Mar 2026" }, title: { fr: "Réalisez une analyse exploratoire de données", en: "Perform an exploratory data analysis" }, org: "OpenClassrooms", verifyUrl: "" },
  { kind: "certification", period: { fr: "Févr. 2026", en: "Feb 2026" }, title: { fr: "Développez votre culture de données", en: "Develop your data literacy" }, org: "OpenClassrooms", verifyUrl: "" },
  { kind: "certification", period: { fr: "Janv. 2026", en: "Jan 2026" }, title: { fr: "Perfectionnez votre maîtrise de SQL", en: "Master SQL" }, org: "OpenClassrooms", verifyUrl: "" },
  { kind: "certification", period: { fr: "Déc. 2025", en: "Dec 2025" }, title: { fr: "Analysez et nettoyez vos données avec R", en: "Analyze and clean your data with R" }, org: "OpenClassrooms", verifyUrl: "" },
  { kind: "certification", period: { fr: "Nov. 2025", en: "Nov 2025" }, title: { fr: "Réalisez des dashboards avec Power BI", en: "Build dashboards with Power BI" }, org: "OpenClassrooms", verifyUrl: "" },
  { kind: "certification", period: { fr: "Oct. 2025", en: "Oct 2025" }, title: { fr: "Learn Python for Data Science", en: "Learn Python for Data Science" }, org: "OpenClassrooms", verifyUrl: "" },
];

/* ---------- Services Djamba Group (F11) ---------- */
export type Service = {
  id: string;
  name: L;
  pitch: L;
  deliverables: L[];
  delay: L;
  skills: string[];
};

export const services: Service[] = [
  {
    id: "data",
    name: { fr: "Data & BI", en: "Data & BI" },
    pitch: { fr: "Vos chiffres réunis, fiables et lisibles en un coup d'œil.", en: "Your numbers gathered, reliable and readable at a glance." },
    deliverables: [
      { fr: "Audit et nettoyage de vos fichiers Excel ou bases", en: "Audit and cleaning of your Excel files or databases" },
      { fr: "Base de données SQL structurée", en: "Structured SQL database" },
      { fr: "Tableau de bord Power BI publié, avec mesures DAX", en: "Published Power BI dashboard with DAX measures" },
      { fr: "Rapport d'analyse et prise en main", en: "Analysis report and handover session" },
    ],
    delay: { fr: "2 à 4 semaines", en: "2 to 4 weeks" },
    skills: ["power-bi", "sql", "python"],
  },
  {
    id: "ai",
    name: { fr: "Conseil IA", en: "AI consulting" },
    pitch: { fr: "Adopter l'IA là où elle fait gagner du temps, sans risque pour vos données.", en: "Adopt AI where it saves time, without risk to your data." },
    deliverables: [
      { fr: "Diagnostic des usages et des risques", en: "Assessment of use cases and risks" },
      { fr: "Choix des outils et règles d'usage", en: "Tool selection and usage policy" },
      { fr: "Intégration dans vos processus", en: "Integration into your workflows" },
      { fr: "Formation des équipes", en: "Team training" },
    ],
    delay: { fr: "1 à 6 semaines selon le périmètre", en: "1 to 6 weeks depending on scope" },
    skills: ["ai", "n8n"],
  },
  {
    id: "web",
    name: { fr: "Développement web", en: "Web development" },
    pitch: { fr: "Un site ou une application qui travaille pour vous.", en: "A website or app that works for you." },
    deliverables: [
      { fr: "Site vitrine ou application Next.js", en: "Showcase website or Next.js app" },
      { fr: "Base Supabase et espace d'administration", en: "Supabase backend and admin area" },
      { fr: "Référencement de base et mise en ligne", en: "Basic SEO and deployment" },
      { fr: "Maintenance sur demande", en: "Maintenance on request" },
    ],
    delay: { fr: "2 à 6 semaines", en: "2 to 6 weeks" },
    skills: ["nextjs", "react", "supabase"],
  },
  {
    id: "automation",
    name: { fr: "Automatisation", en: "Automation" },
    pitch: { fr: "Les tâches répétitives se font seules, vos équipes se concentrent sur l'essentiel.", en: "Repetitive tasks run on their own, your team focuses on what matters." },
    deliverables: [
      { fr: "Cartographie des tâches à automatiser", en: "Map of tasks to automate" },
      { fr: "Workflows n8n (relances, rapports, synchronisations)", en: "n8n workflows (follow-ups, reports, syncs)" },
      { fr: "Alertes e-mail, WhatsApp ou Telegram", en: "Email, WhatsApp or Telegram alerts" },
      { fr: "Documentation et transfert", en: "Documentation and handover" },
    ],
    delay: { fr: "1 à 3 semaines", en: "1 to 3 weeks" },
    skills: ["n8n", "ai"],
  },
];

/* ---------- Conseil IA ---------- */
export const aiSteps: { name: L; text: L }[] = [
  { name: { fr: "Diagnostic", en: "Assessment" }, text: { fr: "Entretiens avec la direction et les équipes : tâches chronophages, données disponibles, risques.", en: "Interviews with leadership and teams: time-consuming tasks, available data, risks." } },
  { name: { fr: "Choix des outils", en: "Tool selection" }, text: { fr: "Sélection d'outils adaptés à votre budget et règles d'usage claires (données sensibles, validation humaine).", en: "Tools that fit your budget, with clear usage rules (sensitive data, human review)." } },
  { name: { fr: "Intégration", en: "Integration" }, text: { fr: "Mise en place dans vos processus : assistants, automatisations n8n, connexion à vos documents.", en: "Rollout in your processes: assistants, n8n automations, connection to your documents." } },
  { name: { fr: "Formation des équipes", en: "Team training" }, text: { fr: "Ateliers pratiques, en français, sur vos propres cas : rédiger, analyser, vérifier.", en: "Hands-on workshops on your own cases: writing, analysing, checking." } },
  { name: { fr: "Suivi", en: "Follow-up" }, text: { fr: "Mesure du temps gagné et ajustements après 30 et 90 jours.", en: "Measuring time saved and adjusting after 30 and 90 days." } },
];

export const aiUseCases: { name: L; text: L }[] = [
  { name: { fr: "Rédaction et synthèse", en: "Writing and summarizing" }, text: { fr: "Comptes rendus, courriers, synthèses de rapports, en gardant un humain dans la boucle.", en: "Minutes, letters and report summaries, with a human in the loop." } },
  { name: { fr: "Analyse de données assistée", en: "AI-assisted data analysis" }, text: { fr: "Questions en langage naturel sur vos fichiers, avec contrôle des chiffres.", en: "Plain-language questions on your files, with figure checks." } },
  { name: { fr: "Service client", en: "Customer service" }, text: { fr: "Réponses types et tri des demandes entrantes (WhatsApp, e-mail).", en: "Draft replies and triage of incoming requests (WhatsApp, email)." } },
  { name: { fr: "Automatisation des processus", en: "Process automation" }, text: { fr: "Workflows n8n qui combinent IA et vos outils existants.", en: "n8n workflows combining AI with your existing tools." } },
];

/* ---------- À propos ---------- */
export const aboutStory: L[] = [
  {
    fr: "Je suis né à N'Djamena, au Tchad. Mon parcours scolaire m'a mené au Bénin, puis au Cameroun — cinq ans à Dschang —, de retour au Tchad pour le baccalauréat, et aujourd'hui en Côte d'Ivoire.",
    en: "I was born in N'Djamena, Chad. My schooling took me to Benin, then Cameroon — five years in Dschang —, back to Chad for my baccalaureate, and now to Côte d'Ivoire.",
  },
  {
    fr: "Ces déménagements m'ont appris à m'adapter vite, à écouter avant de proposer et à comprendre deux régions d'Afrique, centrale et de l'Ouest. C'est ce que j'apporte à chaque projet : partir du terrain, pas d'un modèle tout fait.",
    en: "Moving so often taught me to adapt fast, to listen before proposing, and to understand two African regions, Central and West. That is what I bring to every project: starting from the field, not from a ready-made template.",
  },
  {
    fr: "En 2025, j'ai fondé Djamba Group à Abidjan pour aider les entreprises à mieux utiliser leurs données, puis l'IA. En parallèle, je poursuis une Licence Data Science à l'Institut CERCO.",
    en: "In 2025 I founded Djamba Group in Abidjan to help companies make better use of their data, then of AI. Alongside, I am completing a Bachelor's in Data Science at Institut CERCO.",
  },
  {
    fr: "Ce chemin, je le dois à mon père, Djamba Ndakamsou Peter, qui a tout donné pour que je réussisse.",
    en: "I owe this path to my father, Djamba Ndakamsou Peter, who gave everything for me to succeed.",
  },
];

export const values: { name: L; text: L }[] = [
  { name: { fr: "Exactitude", en: "Accuracy" }, text: { fr: "Des chiffres vérifiés et des limites dites clairement.", en: "Checked figures and clearly stated limits." } },
  { name: { fr: "Utilité", en: "Usefulness" }, text: { fr: "Chaque analyse doit permettre une décision.", en: "Every analysis should enable a decision." } },
  { name: { fr: "Transmission", en: "Knowledge sharing" }, text: { fr: "Former les équipes pour qu'elles restent autonomes.", en: "Training teams so they stay autonomous." } },
];
