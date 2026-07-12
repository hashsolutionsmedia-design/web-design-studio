import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, MapPin, ShieldCheck, Sparkles, Truck, Wrench,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { HeroA } from "@/designs/a/Hero";
import { ProductCardA } from "@/designs/a/ProductCard";
import { featuredProducts, productBySlug, productsForDivision, type Product } from "@/lib/catalog";
import { site, trustPoints } from "@/lib/site";
import { waLaundry, waTechnician } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

const HERO_ROTATION = [
  "649l-side-by-side-refrigerator-smart-inverter-compressor",
  "lg-83-oled-b4-4k-smart-tv-2024",
  "f4v9bdp2ee12kg-8kg-front-load-washer-dryer-ai-dd-steam-turbowash",
  "shell-gear-oil-spirax-s2g-90-4l",
];

export default function HomeA() {
  const featured = featuredProducts(8);
  const heroProducts = HERO_ROTATION.map((s) => productBySlug(s)).filter(
    (p): p is Product => Boolean(p?.image),
  );
  const lgCount = productsForDivision("lg").length;
  const lubricant = productsForDivision("lubricants")[0];

  return (
    <>
      <HeroA products={heroProducts.length > 0 ? heroProducts : featured.slice(0, 4)} />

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
              href: "/shop#lg",
              title: "LG Electronics & Appliances",
              body: "Refrigerators, washers, OLED TVs, air conditioners and more — South Sudan’s only authorized LG source.",
              image: productBySlug("410l-top-freezer-refrigerator-inverter-linear-compressor")?.image,
            },
            {
              href: "/shop#hp",
              title: "HP Computers & Printing",
              body: "Laptops, printers and original consumables for offices, NGOs and homes — with genuine HP warranty.",
              image: "/products/hp-placeholder-laptop.svg",
            },
            {
              href: "/shop#lubricants",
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
            <Link href="/shop" className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-strong">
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
                href="/about"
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
                  href="/services"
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
                  href="/laundry"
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
                href="/contact"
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
