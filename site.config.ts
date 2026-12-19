/**
 * Configuration centrale du site : coordonnées, liens et intégrations.
 * Modifier ce fichier suffit à mettre à jour tout le site, le CV web et le CV PDF.
 */
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://djambaconstant.djambagroup.com",
  name: "Djamba Constant Foksouna",
  shortName: "Constant Foksouna",
  city: "Abidjan",
  country: "Côte d'Ivoire",

  // Coordonnées
  whatsapp: "2250507281238", // format international sans "+" (Côte d'Ivoire : 225)
  whatsappDisplay: "+225 05 07 28 12 38",
  // L'e-mail n'est jamais écrit en clair dans le HTML : il est assemblé dans le navigateur au clic.
  emailUser: "afrotech.constant",
  emailDomain: "gmail.com",

  // Prise de rendez-vous (F04) : renseigner les liens Cal.com ou Calendly.
  // Exemple : "https://cal.com/constant-foksouna/15min". Vide = repli sur WhatsApp et formulaire.
  booking15: process.env.NEXT_PUBLIC_BOOKING_15 ?? "",
  booking30: process.env.NEXT_PUBLIC_BOOKING_30 ?? "",

  // Réseaux (F06)
  linkedin: "https://www.linkedin.com/in/constant-djamba-foksouna-4ba079392",
  github: "https://github.com/djambaconstant",
  agency: "https://djambagroup.com/",
  freelance: [] as { label: string; url: string }[], // ex. { label: "Malt", url: "https://..." }

  // Disponibilité affichée dans le badge (F01)
  available: true,
} as const;

export const whatsappLink = (text: string) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
