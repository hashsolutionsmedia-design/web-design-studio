import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { RequestForm } from "@/components/forms/RequestForm";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Contact" };

const CHANNELS = [
  {
    href: `https://wa.me/${site.whatsappNumber}`,
    external: true,
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: site.phoneDisplay,
    note: "Fastest response",
  },
  {
    href: `tel:${site.phoneE164}`,
    external: false,
    icon: Phone,
    label: "Call",
    value: site.phoneDisplay,
    note: "Sales & service",
  },
  {
    href: `mailto:${site.email}`,
    external: false,
    icon: Mail,
    label: "Email",
    value: site.email,
    note: "Quotes & documents",
  },
  {
    href: site.mapsUrl,
    external: true,
    icon: MapPin,
    label: "Showroom",
    value: site.address,
    note: "Open in maps",
  },
] as const;

export default function ContactB() {
  return (
    <>
      <section className="border-b-2 border-line bg-brand px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <Reveal mode="spring">
            <h1 className="font-display text-5xl uppercase leading-none text-ink sm:text-7xl">
              Talk to us.
            </h1>
            <p className="mt-4 max-w-xl text-lg font-semibold text-ink">
              Quotes, availability, service bookings — every channel below reaches a real person
              at the LG Building.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b-2 border-line">
        <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex flex-col border-b-2 border-line p-6 transition-colors duration-150 last:border-b-0 hover:bg-ink hover:text-cream sm:border-r-2 lg:border-b-0 lg:p-8"
            >
              <span className="flex items-center justify-between">
                <c.icon className="h-8 w-8 text-brand-strong group-hover:text-brand" />
                <ArrowUpRight className="h-5 w-5 transition-transform duration-150 group-hover:rotate-45" />
              </span>
              <h2 className="mt-5 font-display text-xl uppercase">{c.label}</h2>
              <p className="mt-1 break-all text-sm font-bold opacity-80">{c.value}</p>
              <p className="mt-auto pt-3 text-xs font-black uppercase tracking-widest text-brand-strong group-hover:text-brand">
                {c.note}
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-surface-warm">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <Reveal mode="spring">
            <h2 className="font-display text-3xl uppercase text-ink sm:text-4xl">
              Send a message
            </h2>
            <p className="mt-4 max-w-md font-semibold leading-snug text-ink-soft">
              Fill in the form and it lands straight in our WhatsApp inbox — we reply during
              business hours, usually much faster.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="grid h-12 w-12 place-items-center border-2 border-line bg-cream transition-colors hover:bg-ink hover:text-cream">
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className="grid h-12 w-12 place-items-center border-2 border-line bg-cream transition-colors hover:bg-ink hover:text-cream">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <span className="text-sm font-black uppercase tracking-wider text-ink">{site.instagramHandle}</span>
            </div>
          </Reveal>
          <Reveal mode="spring" delay={0.08}>
            <div className="border-2 border-line bg-cream p-6 shadow-punch sm:p-8">
              <RequestForm intro="New website enquiry" detailsLabel="Your message" submitLabel="Send message" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
