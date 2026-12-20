import type { Locale } from "@/lib/i18n";

type L = Record<Locale, string>;
export type FaqItem = { q: L; a: L };

/** Questions fréquentes : contenu utile pour les visiteurs et pour Google (FAQPage). Aucun prix affiché. */
export const aiFaq: FaqItem[] = [
  {
    q: { fr: "Que fait un consultant IA pour une entreprise à Abidjan ?", en: "What does an AI consultant do for a company in Abidjan?" },
    a: {
      fr: "Il repère les tâches où l'IA fait gagner du temps (rédaction, synthèse de documents, service client, analyse de données), choisit des outils adaptés à votre budget, les met en place avec vos équipes et fixe des règles d'usage pour protéger vos données.",
      en: "They identify the tasks where AI saves time (writing, document summaries, customer service, data analysis), choose tools that fit your budget, set them up with your teams and write usage rules that protect your data.",
    },
  },
  {
    q: { fr: "Faut-il un service informatique pour intégrer l'IA ?", en: "Do you need an IT department to adopt AI?" },
    a: {
      fr: "Non. Beaucoup d'usages utiles reposent sur des outils prêts à l'emploi (ChatGPT, Claude, Copilot) et des automatisations simples avec n8n. Je forme vos équipes pour qu'elles soient autonomes au quotidien.",
      en: "No. Many useful cases rely on ready-made tools (ChatGPT, Claude, Copilot) and simple n8n automations. I train your teams so they can work independently day to day.",
    },
  },
  {
    q: { fr: "Mes données restent-elles confidentielles ?", en: "Do my data stay confidential?" },
    a: {
      fr: "Oui. Aucune donnée sensible n'est envoyée à un outil sans votre accord, les comptes professionnels sont configurés pour ne pas servir à l'entraînement des modèles, et la démarche respecte la loi ivoirienne n° 2013-450 sur les données personnelles.",
      en: "Yes. No sensitive data is sent to any tool without your consent, business accounts are configured so your data is not used to train models, and the approach complies with Ivorian personal data law no. 2013-450.",
    },
  },
  {
    q: { fr: "Combien de temps dure un accompagnement IA ?", en: "How long does an AI engagement take?" },
    a: {
      fr: "Le diagnostic prend 30 minutes. Un premier cas d'usage est en général opérationnel en deux à quatre semaines, selon vos outils et la disponibilité de vos équipes. Le tarif se discute selon votre besoin.",
      en: "The assessment takes 30 minutes. A first use case is usually live within two to four weeks, depending on your tools and your teams' availability. Pricing is discussed based on your needs.",
    },
  },
];

export const servicesFaq: FaqItem[] = [
  {
    q: { fr: "Pourquoi créer un tableau de bord Power BI pour mon entreprise ?", en: "Why build a Power BI dashboard for my business?" },
    a: {
      fr: "Un tableau de bord rassemble vos chiffres clés (ventes, stocks, crédits, charges) sur une seule page mise à jour automatiquement. Vous voyez les tendances et les alertes sans retraiter vos fichiers Excel chaque semaine.",
      en: "A dashboard brings your key figures (sales, stock, loans, costs) together on one automatically refreshed page. You see trends and alerts without reworking your Excel files every week.",
    },
  },
  {
    q: { fr: "Travaillez-vous avec des PME hors d'Abidjan ?", en: "Do you work with SMEs outside Abidjan?" },
    a: {
      fr: "Oui. Je suis basé à Abidjan et je travaille à distance avec des entreprises de Côte d'Ivoire et d'Afrique francophone, en français ou en anglais.",
      en: "Yes. I am based in Abidjan and work remotely with companies across Côte d'Ivoire and French-speaking Africa, in French or English.",
    },
  },
  {
    q: { fr: "Comment se passe un projet data avec Djamba Group ?", en: "How does a data project with Djamba Group work?" },
    a: {
      fr: "Un échange pour comprendre votre besoin, un devis avec livrables et délais, puis des points réguliers jusqu'à la livraison. Vous recevez les fichiers, la documentation et une prise en main.",
      en: "A call to understand your needs, a quote with deliverables and timelines, then regular check-ins until delivery. You receive the files, documentation and a hand-over session.",
    },
  },
  {
    q: { fr: "Quels sont vos tarifs ?", en: "What are your rates?" },
    a: {
      fr: "Chaque projet est différent : le tarif dépend du périmètre, des données et des délais. Contactez-moi par WhatsApp ou via le formulaire pour en parler.",
      en: "Every project is different: pricing depends on scope, data and timelines. Contact me on WhatsApp or through the form to discuss it.",
    },
  },
];
