"use client";
import { useState } from "react";
import { siteConfig } from "@root/site.config";
import { Icon } from "./Icon";

/** L'adresse n'apparaît jamais en clair dans le HTML : elle est assemblée au clic (anti-robots). */
export function EmailLink({ label, className = "btn btn-ghost" }: { label: string; className?: string }) {
  const [email, setEmail] = useState<string | null>(null);
  if (email) {
    return (
      <a href={`mailto:${email}`} className={className} data-umami-event="contact-email">
        <Icon name="mail" /> {email}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={() => setEmail(`${siteConfig.emailUser}@${siteConfig.emailDomain}`)}>
      <Icon name="mail" /> {label}
    </button>
  );
}
