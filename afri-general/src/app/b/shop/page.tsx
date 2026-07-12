import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { divisions, productsForGroup } from "@/lib/catalog";

export const metadata: Metadata = { title: "Shop" };

const ORDER = ["lg", "hp", "lubricants"] as const;

export default function ShopB() {
  const ordered = ORDER.map((id) => divisions.find((d) => d.id === id)!);

  return (
    <>
      <section className="border-b-2 border-line bg-brand px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <Reveal mode="spring">
            <h1 className="font-display text-5xl uppercase leading-none text-ink sm:text-7xl">
              The catalogue
            </h1>
            <p className="mt-4 max-w-xl text-lg font-semibold text-ink">
              Every product below is original, sealed and agent-backed. No grey market. Ever.
            </p>
          </Reveal>
        </div>
      </section>

      {ordered.map((division, di) => (
        <section key={division.id} id={division.id} className="scroll-mt-28 border-b-2 border-line last:border-b-0">
          <div className="border-b-2 border-line bg-surface-deep px-4 py-5 text-cream sm:px-6">
            <div className="mx-auto flex max-w-7xl items-baseline gap-4">
              <span className="font-display text-sm text-brand">0{di + 1}</span>
              <h2 className="font-display text-2xl uppercase sm:text-3xl">{division.name}</h2>
            </div>
          </div>
          <Stagger className="mx-auto max-w-7xl px-4 sm:px-6" gap={0.04}>
            {division.groups.map((group) => {
              const products = productsForGroup(group.id);
              if (products.length === 0) return null;
              const cover = products.find((p) => p.image)?.image;
              return (
                <StaggerItem key={group.id} mode="spring" distance={30}>
                  <Link
                    href={`/b/shop/${group.id}`}
                    className="group flex items-center gap-4 border-b-2 border-line py-5 transition-colors duration-150 last:border-b-0 hover:bg-ink hover:text-cream sm:gap-8"
                  >
                    <div className="relative hidden h-20 w-20 shrink-0 border-2 border-line bg-white sm:block">
                      {cover && (
                        <Image src={cover} alt="" fill sizes="80px" className="object-contain p-2" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-xl uppercase leading-none sm:text-3xl">
                        {group.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-1 text-sm font-semibold opacity-70">{group.blurb}</p>
                    </div>
                    <span className="shrink-0 border-2 border-current px-3 py-1 text-xs font-black uppercase tracking-widest">
                      {products.length}
                    </span>
                    <ArrowUpRight className="h-7 w-7 shrink-0 transition-transform duration-150 group-hover:rotate-45" />
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>
      ))}
    </>
  );
}
