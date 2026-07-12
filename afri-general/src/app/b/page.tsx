import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Phone } from "lucide-react";
import { CountUp } from "@/components/CountUp";
import { Marquee } from "@/components/Marquee";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { ProductCardB } from "@/designs/b/ProductCard";
import { divisions, featuredProducts, productBySlug, productsForDivision } from "@/lib/catalog";
import { site, trustPoints } from "@/lib/site";
import { waGeneral, waLaundry, waTechnician } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

export default function HomeB() {
  const featured = featuredProducts(8);
  const heroProduct =
    productBySlug("649l-side-by-side-refrigerator-smart-inverter-compressor") ?? featured[0];
  const lgCount = productsForDivision("lg").length;
  const lubCount = productsForDivision("lubricants").length;
  const hpCount = productsForDivision("hp").length;

  return (
    <>
      {/* Hero — full-bleed orange */}
      <section className="relative overflow-hidden border-b-2 border-line bg-brand">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pb-20 lg:pt-16">
          <div>
            <Reveal mode="spring" from="up" distance={40}>
              <p className="inline-flex items-center gap-2 border-2 border-line bg-cream px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-ink">
                <BadgeCheck className="h-4 w-4" /> Sole authorized LG agent · South Sudan
              </p>
            </Reveal>
            <Reveal mode="spring" from="up" distance={40} delay={0.08}>
              <h1 className="mt-6 font-display text-5xl leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
                Original.
                <br />
                <span className="text-cream [text-shadow:3px_3px_0_#23150c]">Or nothing.</span>
              </h1>
            </Reveal>
            <Reveal mode="spring" from="up" distance={40} delay={0.16}>
              <p className="mt-6 max-w-md text-lg font-semibold leading-snug text-ink">
                Genuine LG. Genuine HP. Genuine Shell. Imported officially, installed free in
                Juba, backed for real.
              </p>
            </Reveal>
            <Reveal mode="spring" from="up" distance={40} delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/b/shop"
                  className="inline-flex h-13 items-center gap-2 border-2 border-line bg-ink px-7 py-3.5 text-sm font-black uppercase tracking-wide text-cream shadow-punch transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none"
                >
                  Shop now <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waGeneral()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center gap-2 border-2 border-line bg-cream px-7 py-3.5 text-sm font-black uppercase tracking-wide text-ink shadow-punch transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal mode="spring" from="left" distance={48} delay={0.15}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative aspect-[4/5] border-2 border-line bg-cream shadow-punch">
                {heroProduct?.image && (
                  <Image
                    src={heroProduct.image}
                    alt={heroProduct.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-contain p-8"
                  />
                )}
                <span className="absolute left-0 top-0 bg-ink px-3 py-1.5 text-xs font-black uppercase tracking-widest text-cream">
                  In the showroom
                </span>
              </div>
              <p className="mt-3 line-clamp-1 text-sm font-black uppercase tracking-wide text-ink">
                {heroProduct?.name}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats — inverted band */}
      <section className="border-b-2 border-line bg-surface-deep text-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x-2 divide-cream/15 px-0 md:grid-cols-4">
          {[
            { n: lgCount, suffix: "+", label: "genuine LG products" },
            { n: hpCount, suffix: "+", label: "HP computing lines" },
            { n: lubCount, suffix: "+", label: "Shell lubricants" },
            { n: 100, suffix: "%", label: "original — zero grey market" },
          ].map((s) => (
            <div key={s.label} className="px-6 py-8">
              <p className="font-display text-4xl text-brand sm:text-5xl">
                <CountUp to={s.n} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-cream/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Division tiles */}
      <section className="border-b-2 border-line">
        {[
          { id: "lg", n: "01", bg: "bg-cream" },
          { id: "hp", n: "02", bg: "bg-surface-warm" },
          { id: "lubricants", n: "03", bg: "bg-cream" },
        ].map(({ id, n, bg }) => {
          const d = divisions.find((x) => x.id === id)!;
          return (
            <Link
              key={id}
              href={`/b/shop#${id}`}
              className={`group flex items-center justify-between gap-4 border-b-2 border-line px-4 py-8 transition-colors duration-150 last:border-b-0 hover:bg-ink hover:text-cream sm:px-6 lg:px-10 ${bg}`}
            >
              <div className="flex min-w-0 items-baseline gap-4 sm:gap-8">
                <span className="font-display text-sm text-brand-strong group-hover:text-brand">{n}</span>
                <div className="min-w-0">
                  <h2 className="font-display text-2xl uppercase leading-none sm:text-4xl lg:text-5xl">
                    {d.name}
                  </h2>
                  <p className="mt-2 hidden text-sm font-semibold opacity-70 sm:block">{d.blurb}</p>
                </div>
              </div>
              <ArrowUpRight className="h-8 w-8 shrink-0 transition-transform duration-150 group-hover:rotate-45 sm:h-12 sm:w-12" />
            </Link>
          );
        })}
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <Reveal mode="spring" className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl uppercase text-ink sm:text-5xl">
            Fresh on the floor
          </h2>
          <Link
            href="/b/shop"
            className="inline-flex items-center gap-2 border-2 border-line bg-brand px-5 py-2.5 text-sm font-black uppercase text-ink shadow-punch transition-transform hover:-translate-y-0.5"
          >
            All products <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4" gap={0.05}>
          {featured.map((p) => (
            <StaggerItem key={p.slug} mode="spring" distance={36}>
              <ProductCardB product={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Grey-market warning — inverted manifesto */}
      <section className="border-y-2 border-line bg-surface-deep text-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <Reveal mode="spring">
            <h2 className="max-w-3xl font-display text-3xl uppercase leading-tight sm:text-5xl">
              Fake boxes cost you <span className="text-brand">twice</span>.
            </h2>
            <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-cream/75">
              Grey-market imports have no valid warranty, no service network and no guarantee of
              what’s inside the box. We’re the authorized agent — every unit is sealed,
              traceable and backed by the manufacturer.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-px bg-cream/15 sm:grid-cols-2 lg:grid-cols-4" gap={0.05}>
            {trustPoints.map((t, i) => (
              <StaggerItem key={t.title} mode="spring" className="h-full">
                <div className="flex h-full flex-col bg-surface-deep p-6">
                  <span className="font-display text-sm text-brand">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-base uppercase leading-snug">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">{t.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Services split */}
      <section className="grid border-b-2 border-line md:grid-cols-2">
        <div className="flex flex-col border-b-2 border-line bg-brand p-8 md:border-b-0 md:border-r-2 lg:p-12">
          <h2 className="font-display text-3xl uppercase text-ink sm:text-4xl">Technical services</h2>
          <p className="mt-4 max-w-md font-semibold leading-snug text-ink">
            Install, service, repair — by the same factory-trained team that sold you the
            machine. Free installation on everything we sell in Juba.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/b/services"
              className="inline-flex items-center gap-2 border-2 border-line bg-ink px-6 py-3 text-sm font-black uppercase text-cream shadow-punch transition-transform hover:-translate-y-0.5"
            >
              Request a technician <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waTechnician()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-line bg-cream px-6 py-3 text-sm font-black uppercase text-ink shadow-punch transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="flex flex-col bg-cream p-8 lg:p-12">
          <h2 className="font-display text-3xl uppercase text-ink sm:text-4xl">Laundry shop</h2>
          <p className="mt-4 max-w-md font-semibold leading-snug text-ink-soft">
            Wash, dry, press — professional care on commercial LG machines at the LG Building.
            Pickup and delivery across Juba.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/b/laundry"
              className="inline-flex items-center gap-2 border-2 border-line bg-brand px-6 py-3 text-sm font-black uppercase text-ink shadow-punch transition-transform hover:-translate-y-0.5"
            >
              Book a pickup <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waLaundry()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-line bg-surface px-6 py-3 text-sm font-black uppercase text-ink shadow-punch transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Visit band */}
      <section className="bg-brand">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl uppercase text-ink sm:text-4xl">
              Come to the LG Building
            </h2>
            <p className="mt-2 max-w-xl text-sm font-bold text-ink">{site.address}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-line bg-ink px-6 py-3 text-sm font-black uppercase text-cream shadow-punch transition-transform hover:-translate-y-0.5"
            >
              Open in maps <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`tel:${site.phoneE164}`}
              className="inline-flex items-center gap-2 border-2 border-line bg-cream px-6 py-3 text-sm font-black uppercase text-ink shadow-punch transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
