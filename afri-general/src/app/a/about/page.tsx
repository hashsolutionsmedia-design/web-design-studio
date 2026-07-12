import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Droplets, Laptop, ShieldCheck } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { site, trustPoints } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutA() {
  return (
    <>
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-24">
          <Reveal>
            <Image
              src="/brand/afri-logo.png"
              alt="Afri General logo"
              width={120}
              height={95}
              className="mx-auto h-20 w-auto"
            />
            <h1 className="mt-8 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
              {site.tagline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Afri General is South Sudan’s sole authorized LG Electronics agent — and an
              authorized agent for HP and supplier of Shell lubricants. From the LG Building in
              Juba, we import genuine products through official channels, install them free, and
              stand behind every warranty.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">What “authorized” means</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              A direct line to the manufacturer.
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
              <p>
                Anyone can put a logo on a shopfront. Being the <em>authorized agent</em> is
                different: it means LG appointed us to represent them in South Sudan — with
                official supply lines, factory training for our technicians, and warranties the
                manufacturer actually honours.
              </p>
              <p>
                The grey market offers lookalike products with no such backing. They may cost a
                little less on day one, and far more on day one hundred. Our promise is in our
                tagline: experience, original quality, every time.
              </p>
            </div>
            <Link
              href="/a/shop"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-button bg-brand-deep px-7 text-sm font-bold text-white transition-all hover:brightness-110"
            >
              Shop the genuine range <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {trustPoints.map((t) => (
              <StaggerItem key={t.title} className="h-full">
                <div className="flex h-full flex-col rounded-card border border-line bg-white p-5">
                  <BadgeCheck className="h-6 w-6 text-brand-deep" />
                  <h3 className="mt-3 font-semibold text-ink">{t.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-t border-line bg-surface-warm">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-bold text-ink">Three agencies under one roof</h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: ShieldCheck, name: "LG Electronics", body: "Sole authorized agent — appliances, TVs, air conditioning and audio for homes and businesses." },
              { icon: Laptop, name: "HP", body: "Authorized agent for laptops, printers and original consumables." },
              { icon: Droplets, name: "Shell Lubricants", body: "Genuine engine oils, gear oils and hydraulic fluids in sealed original packaging." },
            ].map((d) => (
              <StaggerItem key={d.name} className="h-full">
                <div className="flex h-full flex-col items-center rounded-card border border-line bg-white p-8 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-tint">
                    <d.icon className="h-7 w-7 text-brand-deep" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">{d.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
