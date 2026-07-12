import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Marquee } from "@/components/Marquee";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { site, trustPoints } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutB() {
  return (
    <>
      <section className="border-b-2 border-line bg-brand">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:py-20">
          <Reveal mode="spring">
            <h1 className="font-display text-4xl uppercase leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
              Experience.
              <br />
              Original quality.
              <br />
              <span className="text-cream [text-shadow:3px_3px_0_#23150c]">Every time.</span>
            </h1>
          </Reveal>
          <Reveal mode="spring" from="left" distance={40}>
            <div className="mx-auto w-fit border-2 border-line bg-cream p-6 shadow-punch">
              <Image
                src="/brand/afri-logo.png"
                alt="Afri General logo"
                width={220}
                height={175}
                className="h-36 w-auto"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b-2 border-line bg-surface-deep py-3 text-cream">
        <Marquee>
          {["Sole authorized LG agent", "Authorized HP agent", "Genuine Shell lubricants", "Since day one — no grey market"].map((t) => (
            <span key={t} className="mx-6 inline-flex items-center gap-6 font-display text-sm uppercase tracking-[0.15em]">
              {t} <span className="text-brand">◆</span>
            </span>
          ))}
        </Marquee>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal mode="spring">
            <h2 className="font-display text-3xl uppercase leading-tight text-ink sm:text-4xl">
              What “authorized”
              <br />
              actually means.
            </h2>
            <div className="mt-6 space-y-4 text-base font-semibold leading-relaxed text-ink-soft">
              <p>
                Anyone can put a logo on a shopfront. Being the <span className="text-brand-strong">authorized agent</span> is
                different: LG appointed Afri General to represent them in South Sudan — official
                supply lines, factory training for our technicians, and warranties the
                manufacturer actually honours.
              </p>
              <p>
                The grey market sells lookalike boxes with none of that backing. They cost a
                little less on day one — and far more on day one hundred.
              </p>
            </div>
            <Link
              href="/b/shop"
              className="mt-8 inline-flex items-center gap-2 border-2 border-line bg-ink px-7 py-3.5 text-sm font-black uppercase text-cream shadow-punch transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              Shop the genuine range <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2" gap={0.05}>
            {trustPoints.map((t, i) => (
              <StaggerItem key={t.title} mode="spring" className="h-full">
                <div className="flex h-full flex-col border-2 border-line bg-cream p-5">
                  <span className="flex items-center justify-between">
                    <BadgeCheck className="h-6 w-6 text-brand-strong" />
                    <span className="font-display text-sm text-ink-faint">0{i + 1}</span>
                  </span>
                  <h3 className="mt-3 font-display text-base uppercase leading-snug text-ink">{t.title}</h3>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">{t.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-t-2 border-line bg-surface-warm">
        <div className="mx-auto grid max-w-7xl gap-px border-x-2 border-line bg-line md:grid-cols-3">
          {[
            { name: "LG Electronics", body: "Sole authorized agent — appliances, TVs, air conditioning and audio for homes and businesses." },
            { name: "HP", body: "Authorized agent for laptops, printers and original consumables." },
            { name: "Shell Lubricants", body: "Genuine engine oils, gear oils and hydraulic fluids in sealed original packaging." },
          ].map((d, i) => (
            <div key={d.name} className="bg-surface-warm p-8">
              <span className="font-display text-sm text-brand-strong">0{i + 1}</span>
              <h3 className="mt-2 font-display text-2xl uppercase text-ink">{d.name}</h3>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-ink-soft">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand px-4 py-12 text-center sm:px-6">
        <p className="mx-auto max-w-3xl font-display text-2xl uppercase leading-snug text-ink sm:text-4xl">
          Visit us at the LG Building — {site.addressShort}
        </p>
        <Link
          href="/b/contact"
          className="mt-7 inline-flex items-center gap-2 border-2 border-line bg-cream px-7 py-3.5 text-sm font-black uppercase text-ink shadow-punch transition-transform hover:-translate-y-0.5"
        >
          Contact us <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
