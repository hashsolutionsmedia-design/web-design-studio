import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { divisions, productsForGroup } from "@/lib/catalog";

export const metadata: Metadata = { title: "Shop" };

const ORDER = ["lg", "hp", "lubricants"] as const;

export default function ShopA() {
  const ordered = ORDER.map((id) => divisions.find((d) => d.id === id)!);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">The catalogue</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">Shop original</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Every item below is imported through official channels and covered by a genuine
          manufacturer warranty — that’s what being the authorized agent means.
        </p>
      </Reveal>

      {ordered.map((division) => (
        <section key={division.id} id={division.id} className="mt-14 scroll-mt-28 first-of-type:mt-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">{division.name}</h2>
              <p className="mt-1 text-ink-soft">{division.blurb}</p>
            </div>
          </Reveal>
          <Stagger className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {division.groups.map((group) => {
              const products = productsForGroup(group.id);
              if (products.length === 0) return null;
              const cover = products.find((p) => p.image)?.image;
              return (
                <StaggerItem key={group.id} className="h-full">
                  <Link
                    href={`/a/shop/${group.id}`}
                    className="group flex h-full items-center gap-5 rounded-card border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-lift"
                  >
                    <div className="relative h-24 w-24 shrink-0 rounded-2xl bg-surface-warm">
                      {cover && (
                        <Image
                          src={cover}
                          alt=""
                          fill
                          sizes="96px"
                          className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold leading-tight text-ink group-hover:text-brand-strong">
                        {group.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{group.blurb}</p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-strong">
                        {products.length} {products.length === 1 ? "product" : "products"}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>
      ))}
    </div>
  );
}
