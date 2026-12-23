import { siteConfig } from "@root/site.config";
import { Icon } from "./Icon";

export function EmailLink({ className = "btn btn-ghost" }: { className?: string }) {
  const email = `${siteConfig.emailUser}@${siteConfig.emailDomain}`;
  return (
    <a href={`mailto:${email}`} className={`${className} !whitespace-normal [overflow-wrap:anywhere]`} data-umami-event="contact-email">
      <Icon name="mail" /> {email}
    </a>
  );
}
