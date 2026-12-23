import { NextResponse } from "next/server";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { siteConfig } from "@root/site.config";

export const runtime = "nodejs";

/* Limitation simple par IP : 5 envois / 10 min (mémoire de l'instance). */
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const reasonLabel: Record<ContactInput["reason"], { fr: string; en: string }> = {
  recrutement: { fr: "Recrutement", en: "Recruitment" },
  client: { fr: "Projet client", en: "Client project" },
  ia: { fr: "Conseil IA", en: "AI consulting" },
  partenariat: { fr: "Partenariat", en: "Partnership" },
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // non configuré (développement) : le honeypot et la limitation restent actifs
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const j = (await r.json()) as { success: boolean };
  return j.success;
}

async function saveToSupabase(d: ContactInput) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  const { consent, website, turnstileToken, ...row } = d;
  void website; void turnstileToken;
  const r = await fetch(`${url}/rest/v1/contact_requests`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ ...row, consent, consent_at: new Date().toISOString() }),
  });
  if (!r.ok) console.error("Supabase insert failed", r.status, await r.text());
}

async function sendEmail(to: string, subject: string, html: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.info(`[contact] e-mail non envoyé (RESEND_API_KEY absent) → ${to} : ${subject}`); return; }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>", to, subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!r.ok) console.error("Resend failed", r.status, await r.text());
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let raw: unknown;
  try { raw = await req.json(); } catch { return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 }); }

  // Honeypot rempli : on répond "ok" sans rien faire, pour ne pas renseigner le robot.
  if (raw && typeof raw === "object" && "website" in raw && (raw as { website?: string }).website) return NextResponse.json({ ok: true });

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  const d = parsed.data;

  if (!(await verifyTurnstile(d.turnstileToken, ip))) return NextResponse.json({ ok: false, error: "captcha" }, { status: 400 });

  // En production, sans aucun canal de réception configuré, on refuse plutôt que de perdre le message.
  const hasChannel = process.env.RESEND_API_KEY || (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) || process.env.N8N_WEBHOOK_URL;
  if (!hasChannel && process.env.NODE_ENV === "production") return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });

  const label = reasonLabel[d.reason];
  const details: [string, string][] = ([
    ["Motif", label.fr], ["Nom", d.name], ["E-mail", d.email], ["Téléphone", d.phone], ["Organisation", d.organization],
    ["Poste", d.role], ["Contrat", d.contract], ["Offre", d.service], ["Échéance", d.deadline], ["Taille", d.companySize],
    ["Objectif IA", d.goal], ["Collaboration", d.collabType], ["Langue", d.locale],
  ] as [string, string][]).filter(([, v]) => v);
  const table = details.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${k}</td><td><b>${esc(v)}</b></td></tr>`).join("");

  await Promise.allSettled([
    saveToSupabase(d),
    // Notification immédiate à Constant
    sendEmail(process.env.CONTACT_TO ?? `${siteConfig.emailUser}@${siteConfig.emailDomain}`, `[Portfolio] ${label.fr} : ${d.name}`,
      `<table>${table}</table><p style="white-space:pre-wrap;margin-top:16px">${esc(d.message)}</p>`, d.email),
    // Accusé de réception automatique
    sendEmail(d.email,
      d.locale === "fr" ? "Votre message a bien été reçu | Constant Foksouna" : "Your message was received | Constant Foksouna",
      d.locale === "fr"
        ? `<p>Bonjour ${esc(d.name)},</p><p>Merci pour votre message (${label.fr}). Je vous réponds sous 24 h ouvrées.</p><p>Pour un échange rapide : WhatsApp ${siteConfig.whatsappDisplay}.</p><p>Constant Foksouna<br/>Data Scientist · Consultant IA · Fondateur de Djamba Group</p><p style="color:#777;font-size:12px">Vos données servent uniquement à répondre à votre demande et sont conservées 24 mois au maximum. Pour les faire supprimer, répondez simplement à cet e-mail.</p>`
        : `<p>Hello ${esc(d.name)},</p><p>Thank you for your message (${label.en}). I will reply within one business day.</p><p>For a quick chat: WhatsApp ${siteConfig.whatsappDisplay}.</p><p>Constant Foksouna<br/>Data Scientist · AI Consultant · Founder of Djamba Group</p><p style="color:#777;font-size:12px">Your data is used only to answer your request and kept for 24 months at most. To have it deleted, simply reply to this email.</p>`),
    // Automatisation n8n optionnelle (CRM, relance J+3…)
    process.env.N8N_WEBHOOK_URL
      ? fetch(process.env.N8N_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, turnstileToken: undefined }) })
      : Promise.resolve(),
  ]);

  return NextResponse.json({ ok: true });
}
