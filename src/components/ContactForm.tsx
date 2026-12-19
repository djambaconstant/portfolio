"use client";
import Link from "next/link";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { reasons, type Reason } from "@/lib/reasons";
import { href, type Locale } from "@/lib/i18n";

const T = {
  fr: {
    reason: "Motif de votre demande",
    reasons: { recrutement: "Recrutement", client: "Projet client", ia: "Conseil IA", partenariat: "Partenariat" },
    name: "Nom complet", email: "E-mail", phone: "Téléphone / WhatsApp (facultatif)",
    organization: { recrutement: "Entreprise ou cabinet", client: "Entreprise", ia: "Entreprise", partenariat: "Organisation" },
    role: "Poste proposé", contract: "Type d'engagement", contracts: ["CDI", "CDD", "Mission freelance", "Collaboration"],
    service: "Offre souhaitée", services: ["Data & BI", "Développement web", "Automatisation", "Autre"],
    deadline: "Échéance souhaitée", companySize: "Taille de l'entreprise", sizes: ["1-10", "11-50", "51-250", "250+"],
    goal: "Ce que vous attendez de l'IA", collabType: "Type de collaboration envisagée",
    message: "Votre message", messageHint: "Contexte, besoin, questions… (10 caractères minimum)",
    consent: "J'accepte que mes données soient utilisées pour répondre à ma demande. Elles sont conservées 24 mois au maximum et je peux en demander la suppression à tout moment.",
    privacy: "Politique de confidentialité",
    submit: "Envoyer", sending: "Envoi…",
    ok: "Merci ! Votre message est envoyé. Un accusé de réception arrive par e-mail ; je vous réponds sous 24 h ouvrées.",
    errors: { invalid: "Vérifiez les champs : nom, e-mail valide et message de 10 caractères minimum.", captcha: "La vérification anti-robot a échoué. Réessayez.", rate_limited: "Trop d'envois. Réessayez dans quelques minutes ou écrivez sur WhatsApp.", unavailable: "Le formulaire n'est pas encore activé. Écrivez-moi sur WhatsApp ou par e-mail (bouton à droite).", network: "Envoi impossible. Vérifiez votre connexion ou écrivez sur WhatsApp." },
    required: "obligatoire",
  },
  en: {
    reason: "Reason for contacting",
    reasons: { recrutement: "Recruitment", client: "Client project", ia: "AI consulting", partenariat: "Partnership" },
    name: "Full name", email: "Email", phone: "Phone / WhatsApp (optional)",
    organization: { recrutement: "Company or agency", client: "Company", ia: "Company", partenariat: "Organization" },
    role: "Position", contract: "Engagement type", contracts: ["Permanent", "Fixed-term", "Freelance project", "Collaboration"],
    service: "Service needed", services: ["Data & BI", "Web development", "Automation", "Other"],
    deadline: "Desired deadline", companySize: "Company size", sizes: ["1-10", "11-50", "51-250", "250+"],
    goal: "What you expect from AI", collabType: "Type of collaboration",
    message: "Your message", messageHint: "Context, needs, questions… (10 characters minimum)",
    consent: "I agree that my data will be used to answer my request. It is kept for 24 months at most and I can ask for its deletion at any time.",
    privacy: "Privacy policy",
    submit: "Send", sending: "Sending…",
    ok: "Thank you! Your message has been sent. A confirmation is on its way by email; I'll reply within one business day.",
    errors: { invalid: "Please check the fields: name, valid email and a message of at least 10 characters.", captcha: "Anti-bot check failed. Please try again.", rate_limited: "Too many submissions. Try again in a few minutes or use WhatsApp.", unavailable: "The form is not active yet. Please message me on WhatsApp or by email (button on the right).", network: "Could not send. Check your connection or use WhatsApp." },
    required: "required",
  },
};

const aliases: Record<string, Reason> = { recrutement: "recrutement", recruitment: "recrutement", client: "client", ia: "ia", ai: "ia", partenariat: "partenariat", partnership: "partenariat" };

export function ContactForm({ locale }: { locale: Locale }) {
  const t = T[locale];
  const sp = useSearchParams();
  const [reason, setReason] = useState<Reason>(aliases[sp.get("motif") ?? ""] ?? "recrutement");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data: Record<string, unknown> = Object.fromEntries(fd.entries());
    data.consent = fd.get("consent") === "on";
    data.turnstileToken = fd.get("cf-turnstile-response") ?? "";
    delete data["cf-turnstile-response"];
    data.reason = reason;
    data.locale = locale;
    setStatus("sending");
    setError("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = (await r.json()) as { ok: boolean; error?: keyof typeof t.errors };
      if (j.ok) {
        setStatus("ok");
        form.reset();
        (window as unknown as { umami?: { track: (e: string, d?: object) => void } }).umami?.track("contact-form-sent", { reason });
      } else {
        setStatus("error");
        setError(t.errors[j.error ?? "network"] ?? t.errors.network);
        (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
      }
    } catch {
      setStatus("error");
      setError(t.errors.network);
    }
  }

  const field = "mt-1.5 block w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";
  const lbl = "text-sm font-semibold";
  const req = <span className="text-accent" aria-hidden="true"> *</span>;

  if (status === "ok") {
    return <div role="status" className="card border-ok p-8 text-center"><p className="text-lg font-semibold text-ok">✓</p><p className="mt-2">{t.ok}</p></div>;
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-5 p-6 md:p-8" noValidate={false}>
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}
      <fieldset>
        <legend className={lbl}>{t.reason}</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-4">
          {reasons.map((r) => (
            <label key={r} className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 text-center text-sm font-semibold transition ${reason === r ? "border-brand bg-brand-soft text-brand-strong" : "border-line text-muted hover:border-brand"}`}>
              <input type="radio" name="reasonChoice" value={r} checked={reason === r} onChange={() => setReason(r)} className="sr-only" />
              {t.reasons[r]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 md:grid-cols-2">
        <label className={lbl}>{t.name}{req}<input name="name" required minLength={2} maxLength={120} autoComplete="name" className={field} /></label>
        <label className={lbl}>{t.email}{req}<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
        <label className={lbl}>{t.organization[reason]}<input name="organization" maxLength={160} autoComplete="organization" className={field} /></label>
        <label className={lbl}>{t.phone}<input name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} /></label>
      </div>

      {/* Champs propres au motif */}
      {reason === "recrutement" && (
        <div className="grid gap-5 md:grid-cols-2">
          <label className={lbl}>{t.role}<input name="role" maxLength={160} className={field} /></label>
          <label className={lbl}>{t.contract}<select name="contract" className={field}><option value="">—</option>{t.contracts.map((c) => <option key={c}>{c}</option>)}</select></label>
        </div>
      )}
      {reason === "client" && (
        <div className="grid gap-5 md:grid-cols-2">
          <label className={lbl}>{t.service}<select name="service" className={field}><option value="">—</option>{t.services.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className={lbl}>{t.deadline}<input name="deadline" maxLength={80} className={field} /></label>
        </div>
      )}
      {reason === "ia" && (
        <div className="grid gap-5 md:grid-cols-2">
          <label className={lbl}>{t.companySize}<select name="companySize" className={field}><option value="">—</option>{t.sizes.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className={lbl}>{t.goal}<input name="goal" maxLength={300} className={field} /></label>
        </div>
      )}
      {reason === "partenariat" && (
        <label className={lbl}>{t.collabType}<input name="collabType" maxLength={120} className={field} /></label>
      )}

      <label className={lbl}>{t.message}{req}<textarea name="message" required minLength={10} maxLength={4000} rows={5} placeholder={t.messageHint} className={field} /></label>

      {/* Honeypot : invisible pour les humains */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="flex gap-3 text-sm text-muted">
        <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0 accent-[var(--brand)]" />
        <span>{t.consent} <Link href={`${href(locale, "legal")}#confidentialite`} className="font-semibold text-brand hover:underline">{t.privacy}</Link></span>
      </label>

      {siteKey && <div className="cf-turnstile" data-sitekey={siteKey} data-language={locale} />}

      {status === "error" && <p role="alert" className="rounded-xl bg-accent-soft p-3 text-sm font-semibold text-accent">{error}</p>}

      <button type="submit" disabled={status === "sending"} className="btn btn-primary justify-self-start disabled:opacity-60">
        {status === "sending" ? t.sending : t.submit}
      </button>
    </form>
  );
}
