import { siteConfig } from "@root/site.config";
import { Icon } from "./Icon";

export function EmailLink({ className = "btn btn-ghost" }: { className?: string }) {
  return (
    <a href={`mailto:${siteConfig.email}`} className={`${className} !whitespace-normal [overflow-wrap:anywhere]`} data-umami-event="contact-email">
      <Icon name="mail" /> {siteConfig.email}
    </a>
  );
}
