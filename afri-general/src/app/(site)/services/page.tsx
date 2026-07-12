import type { Metadata } from "next";
import { CheckCircle2, Phone } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { RequestForm } from "@/components/forms/RequestForm";
import { site } from "@/lib/site";
import { TECHNICAL_SERVICES, TECHNICIAN_FORM_OPTIONS } from "@/content/services";

export const metadata: Metadata = { title: "Technical Services" };

export default function ServicesA() {
  return (
    <>
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Technical services</p>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold text-ink sm:text-5xl">
              Installed right. Serviced for life.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
              The same team that sells you a genuine product keeps it running — factory-trained
              technicians, genuine spare parts, and free installation on everything we sell in Juba.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECHNICAL_SERVICES.map((s) => (
            <StaggerItem key={s.name} className="h-full">
              <div className="flex h-full flex-col rounded-card border border-line bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-tint">
                  <s.icon className="h-5 w-5 text-brand-deep" />
                </span>
                <h2 className="mt-4 font-display text-lg font-bold text-ink">{s.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="border-t border-line bg-surface-warm">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink">Request a technician</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Tell us what needs installing or fixing and we’ll schedule a visit. Requests go
              straight to our service desk on WhatsApp.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink-soft">
              {[
                "Coverage across Juba — same-day response whenever possible",
                "Free installation for products purchased from Afri General",
                "Transparent quotes before any repair work begins",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {t}
                </li>
              ))}
            </ul>
            <a
              href={`tel:${site.phoneE164}`}
              className="mt-7 inline-flex h-11 items-center gap-2 rounded-button border border-line-strong bg-white px-6 text-sm font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-strong"
            >
              <Phone className="h-4 w-4 text-brand-deep" /> Or call {site.phoneDisplay}
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-card border border-line bg-white p-6 sm:p-8">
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
