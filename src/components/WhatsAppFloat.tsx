import { whatsappLink } from "@root/site.config";
import { WhatsAppIcon } from "./Icon";

/** F03 : wa.me ouvre l'application sur mobile et WhatsApp Web sur ordinateur. */
export function WhatsAppFloat({ label, message }: { label: string; message: string }) {
  return (
    <a data-floating href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
      data-umami-event="cta-whatsapp-float"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f8f4e] text-white shadow-lg shadow-black/20 transition hover:scale-105 hover:bg-[#177a41]">
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
