import { z } from "zod";

import { reasons } from "./reasons";
export { reasons, type Reason } from "./reasons";

const s = (max: number) => z.string().trim().max(max).optional().default("");

export const contactSchema = z.object({
  reason: z.enum(reasons),
  locale: z.enum(["fr", "en"]).default("fr"),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: s(40),
  organization: s(160),
  // champs spécifiques au motif
  role: s(160),        // recrutement : poste
  contract: s(40),     // recrutement : CDI / CDD / mission / collaboration
  service: s(60),      // client : offre souhaitée
  deadline: s(80),     // client : échéance
  companySize: s(40),  // IA : taille
  goal: s(300),        // IA : objectif
  collabType: s(120),  // partenariat
  message: z.string().trim().min(10).max(4000),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(""), // honeypot : doit rester vide
  turnstileToken: z.string().max(4000).optional().default(""),
});
export type ContactInput = z.infer<typeof contactSchema>;
