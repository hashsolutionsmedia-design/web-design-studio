import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import { waGeneral } from "@/lib/whatsapp";

/** Persistent floating WhatsApp + call actions (bottom-right). */
export function WhatsAppRail() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:right-6">
      <a
        href={`tel:${site.phoneE164}`}
        aria-label={`Call ${site.phoneDisplay}`}
        className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-lift transition-transform hover:scale-105"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={waGeneral()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
