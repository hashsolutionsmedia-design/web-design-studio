import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Droplets, Laptop, MapPin, ShieldCheck, Sparkles, Truck, Wrench,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { ProductCardA } from "@/designs/a/ProductCard";
import { featuredProducts, productBySlug, productsForDivision } from "@/lib/catalog";
import { site, trustPoints } from "@/lib/site";
import { waGeneral, waLaundry, waTechnician } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

export default function HomeA() {
  const featured = featuredProducts(8);
  const heroProduct =
    productBySlug("649l-side-by-side-refrigerator-smart-inverter-compressor") ?? featured[0];
  const lgCount = productsForDivision("lg").length;
  const lubricant = productsForDivision("lubricants")[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-tint blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-strong">
                <ShieldCheck className="h-4 w-4" />
                Sole authorized LG agent · South Sudan
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
                Original quality,
                <br />
                <span className="text-brand-deep">every single time.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
                Genuine LG electronics, HP computing and Shell lubricants — imported through
                official channels, backed by real warranties, and installed free in Juba by our
                own technicians.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/a/shop"
                  className="inline-flex h-12 items-center gap-2 rounded-button bg-brand-deep px-7 text-sm font-bold text-white shadow-punch transition-all hover:brightness-110"
                >
                  Shop genuine products <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waGeneral()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-button border-2 border-[#25D366] bg-white px-6 text-sm font-bold text-ink transition-colors hover:bg-[#25D366]/10"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp us
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-ink-soft">
                <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-brand-deep" /> LG Electronics</span>
                <span className="flex items-center gap-2"><Laptop className="h-4 w-4 text-brand-deep" /> HP Computing</span>
                <span className="flex items-center gap-2"><Droplets className="h-4 w-4 text-brand-deep" /> Shell Lubricants</span>
              </div>
            </Reveal>
          </div>

          <Reveal from="left" delay={0.15} className="relative">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
              <div className="absolute inset-x-6 bottom-0 top-10 rounded-[2.5rem] bg-brand-tint" />
              {heroProduct?.image && (
                <Image
                  src={heroProduct.image}
                  alt={heroProduct.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-contain drop-shadow-2xl"
                />
              )}
              <div className="absolute -left-2 bottom-8 rounded-card border border-line bg-white/95 px-4 py-3 shadow-lift backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Featured</p>
                <p className="mt-0.5 max-w-56 text-sm font-bold leading-snug text-ink line-clamp-2">
                  {heroProduct?.name}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust stats band */}
      <section className="border-y border-line bg-white">
        <Stagger className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, big: "100% original", small: "official-channel imports only" },
            { icon: Truck, big: "Free in Juba", small: "delivery & installation included" },
            { icon: Sparkles, big: `${lgCount}+ LG products`, small: "in stock across every category" },
            { icon: Wrench, big: "Own technicians", small: "install, service and repair" },
          ].map((s) => (
            <StaggerItem key={s.big} className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-tint">
                <s.icon className="h-5 w-5 text-brand-deep" />
              </span>
              <span>
                <span className="block font-display text-lg font-bold text-ink">{s.big}</span>
                <span className="text-sm text-ink-soft">{s.small}</span>
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Divisions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Three agencies, one promise</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold text-ink sm:text-4xl">
            Everything we sell is original — because we’re the authorized agent.
          </h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              href: "/a/shop#lg",
              title: "LG Electronics & Appliances",
              body: "Refrigerators, washers, OLED TVs, air conditioners and more — South Sudan’s only authorized LG source.",
              image: productBySlug("410l-top-freezer-refrigerator-inverter-linear-compressor")?.image,
            },
            {
              href: "/a/shop#hp",
              title: "HP Computers & Printing",
              body: "Laptops, printers and original consumables for offices, NGOs and homes — with genuine HP warranty.",
              image: "/products/hp-placeholder-laptop.svg",
            },
            {
              href: "/a/shop#lubricants",
              title: "Shell Oils & Lubricants",
              body: "Rimula, Spirax and Tellus in sealed original packaging for fleets, generators and industry.",
              image: lubricant?.image,
            },
          ].map((d) => (
            <StaggerItem key={d.title}>
              <Link
                href={d.href}
                className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface-warm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[4/3] bg-white p-8">
                  {d.image && (
                    <Image
                      src={d.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 90vw, 30vw"
                      className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col border-t border-line p-6">
                  <h3 className="font-display text-xl font-bold text-ink">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-strong">
                    Browse the range
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Featured products */}
      <section className="border-t border-line bg-surface-warm">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Hand-picked</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">Featured this week</h2>
            </div>
            <Link href="/a/shop" className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-strong">
              View all products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {featured.map((p) => (
              <StaggerItem key={p.slug}>
                <ProductCardA product={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Originality manifesto */}
      <section className="bg-surface-deep">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-widest text-brand">Why it matters</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                The grey market sells boxes.
                <br />
                We sell the real thing.
              </h2>
              <p className="mt-5 max-w-lg leading-relaxed text-white/70">
                Unauthorized imports look the same on the shelf — until they fail early, carry no
                valid warranty, and cost you twice. As the authorized agent, every product we sell
                is sealed, traceable and fully backed.
              </p>
              <Link
                href="/a/about"
                className="mt-7 inline-flex h-11 items-center gap-2 rounded-button border border-white/25 px-6 text-sm font-bold text-white transition-colors hover:border-brand hover:text-brand"
              >
                Our story <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <Stagger className="grid gap-4 sm:grid-cols-2">
              {trustPoints.map((t) => (
                <StaggerItem key={t.title} className="rounded-card border border-white/10 bg-white/5 p-5">
                  <BadgeCheck className="h-6 w-6 text-brand" />
                  <h3 className="mt-3 font-semibold text-white">{t.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{t.body}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Beyond the showroom</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">Services that keep it running</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-card border border-line bg-white p-8">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-tint">
                <Wrench className="h-6 w-6 text-brand-deep" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink">Technical Services</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Installation, maintenance and repair for the products we sell — air conditioners,
                appliances, TVs and more, handled by factory-trained technicians.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/a/services"
                  className="inline-flex h-11 items-center gap-2 rounded-button bg-brand-deep px-6 text-sm font-bold text-white transition-all hover:brightness-110"
                >
                  Request a technician
                </Link>
                <a
                  href={waTechnician()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-button border border-line-strong px-5 text-sm font-semibold text-ink hover:bg-surface-warm"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-card border border-line bg-white p-8">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-tint">
                <Sparkles className="h-6 w-6 text-brand-deep" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink">Laundry Shop</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Professional washing, drying and pressing on commercial LG equipment — the same
                machines we sell, run by people who know them inside out.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/a/laundry"
                  className="inline-flex h-11 items-center gap-2 rounded-button bg-brand-deep px-6 text-sm font-bold text-white transition-all hover:brightness-110"
                >
                  Book a pickup
                </Link>
                <a
                  href={waLaundry()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-button border border-line-strong px-5 text-sm font-semibold text-ink hover:bg-surface-warm"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visit banner */}
      <section className="border-t border-line bg-cream">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Visit the LG Building in Juba</h2>
            <p className="mt-2 flex items-start gap-2 text-ink-soft">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-deep" /> {site.address}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-3">
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-button bg-ink px-6 text-sm font-bold text-white transition-all hover:brightness-125"
              >
                Open in Maps <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/a/contact"
                className="inline-flex h-11 items-center gap-2 rounded-button border border-line-strong bg-white px-6 text-sm font-semibold text-ink hover:border-brand-deep hover:text-brand-strong"
              >
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
