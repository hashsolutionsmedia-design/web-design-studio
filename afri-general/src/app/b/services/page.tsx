import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { RequestForm } from "@/components/forms/RequestForm";
import { site } from "@/lib/site";
import { TECHNICAL_SERVICES, TECHNICIAN_FORM_OPTIONS } from "@/content/services";

export const metadata: Metadata = { title: "Technical Services" };

export default function ServicesB() {
  return (
    <>
      <section className="border-b-2 border-line bg-brand px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <Reveal mode="spring">
            <h1 className="font-display text-4xl uppercase leading-none text-ink sm:text-6xl">
              We fix what
              <br />
              we sell.
            </h1>
            <p className="mt-5 max-w-xl text-lg font-semibold text-ink">
              Factory-trained technicians. Genuine parts. Free installation on everything we sell
              in Juba.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b-2 border-line">
        <Stagger className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-3" gap={0.04}>
          {TECHNICAL_SERVICES.map((s, i) => (
            <StaggerItem key={s.name} mode="spring" distance={30} className="h-full">
              <div className="flex h-full flex-col border-b-2 border-line p-6 sm:border-r-2 lg:p-8">
                <span className="flex items-center justify-between">
                  <s.icon className="h-8 w-8 text-brand-strong" />
                  <span className="font-display text-sm text-ink-faint">0{i + 1}</span>
                </span>
                <h2 className="mt-4 font-display text-lg uppercase leading-snug text-ink">{s.name}</h2>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-surface-warm">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <Reveal mode="spring">
            <h2 className="font-display text-3xl uppercase text-ink sm:text-4xl">
              Request a technician
            </h2>
            <p className="mt-4 max-w-md font-semibold leading-snug text-ink-soft">
              Straight to our service desk on WhatsApp — same-day response whenever possible,
              transparent quotes before any work begins.
            </p>
            <a
              href={`tel:${site.phoneE164}`}
              className="mt-7 inline-flex items-center gap-2 border-2 border-line bg-cream px-6 py-3 text-sm font-black uppercase text-ink shadow-punch transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" /> Or call {site.phoneDisplay}
            </a>
          </Reveal>
          <Reveal mode="spring" delay={0.08}>
            <div className="border-2 border-line bg-cream p-6 shadow-punch sm:p-8">
              <RequestForm
                intro="New technician request (website)"
                serviceLabel="What do you need?"
                serviceOptions={TECHNICIAN_FORM_OPTIONS}
                detailsLabel="Describe the job"
                submitLabel="Request technician"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
