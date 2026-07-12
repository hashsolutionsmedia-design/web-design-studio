import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { RequestForm } from "@/components/forms/RequestForm";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Contact" };

export default function ContactA() {
  return (
    <>
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-18">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Contact</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">Talk to us today</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink-soft">
              Quotes, availability, service bookings — WhatsApp is fastest, but every channel below
              reaches a real person at the LG Building.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <ul className="space-y-5">
            <li>
              <a
                href={`https://wa.me/${site.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-card border border-line bg-white p-5 transition-all hover:border-[#25D366] hover:shadow-lift"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366]/10">
                  <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
                </span>
                <span>
                  <span className="block font-semibold text-ink">WhatsApp — fastest response</span>
                  <span className="text-sm text-ink-soft">{site.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phoneE164}`}
                className="group flex items-center gap-4 rounded-card border border-line bg-white p-5 transition-all hover:border-brand-deep hover:shadow-lift"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-tint">
                  <Phone className="h-6 w-6 text-brand-deep" />
                </span>
                <span>
                  <span className="block font-semibold text-ink">Call us</span>
                  <span className="text-sm text-ink-soft">{site.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-4 rounded-card border border-line bg-white p-5 transition-all hover:border-brand-deep hover:shadow-lift"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-tint">
                  <Mail className="h-6 w-6 text-brand-deep" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-ink">Email</span>
                  <span className="break-all text-sm text-ink-soft">{site.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-card border border-line bg-white p-5 transition-all hover:border-brand-deep hover:shadow-lift"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-tint">
                  <MapPin className="h-6 w-6 text-brand-deep" />
                </span>
                <span>
                  <span className="block font-semibold text-ink">Visit the showroom</span>
                  <span className="text-sm text-ink-soft">{site.address}</span>
                </span>
              </a>
            </li>
          </ul>

          <div className="mt-8 flex items-center gap-4">
            <p className="text-sm font-semibold text-ink">Follow us</p>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-brand-deep hover:text-brand-deep">
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-brand-deep hover:text-brand-deep">
              <FacebookIcon className="h-5 w-5" />
            </a>
            <span className="text-sm text-ink-soft">{site.instagramHandle}</span>
          </div>

          <p className="mt-8 flex items-start gap-2.5 rounded-card border border-line bg-surface-warm px-5 py-4 text-sm text-ink-soft">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" />
            Opening hours available on request — message us on WhatsApp and we’ll confirm today’s hours.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-card border border-line bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-ink">Send a message</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Fill this in and it lands straight in our WhatsApp inbox.
            </p>
            <div className="mt-6">
              <RequestForm intro="New website enquiry" detailsLabel="Your message" submitLabel="Send message" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
