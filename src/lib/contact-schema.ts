import { z } from "zod";

import { reasons } from "./reasons";

const s = (max: number) => z.string().trim().max(max).optional().default("");

export const contactSchema = z.object({
  reason: z.enum(reasons),
  locale: z.enum(["fr", "en"]).default("fr"),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: s(40),
  organization: s(160),
  role: s(160),
  contract: s(40),
  service: s(60),
  deadline: s(80),
  companySize: s(40),
  goal: s(300),
  collabType: s(120),
  message: z.string().trim().min(10).max(4000),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(""), // honeypot : doit rester vide
  turnstileToken: z.string().max(4000).optional().default(""),
});
export type ContactInput = z.infer<typeof contactSchema>;
