import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { ProductCardB } from "@/designs/b/ProductCard";
import { divisions, getGroup, productsForGroup } from "@/lib/catalog";

export function generateStaticParams() {
  return divisions.flatMap((d) => d.groups.map((g) => ({ group: g.id })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ group: string }>;
}): Promise<Metadata> {
  const { group } = await params;
  const hit = getGroup(group);
  return { title: hit ? hit.group.name : "Shop" };
}

export default async function GroupPageB({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  const hit = getGroup(group);
  if (!hit) notFound();
  const products = productsForGroup(group);
  const hasPlaceholders = products.some((p) => p.placeholder);

  return (
    <>
      <section className="border-b-2 border-line bg-brand px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/b/shop"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-ink hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> {hit.division.shortName}
          </Link>
          <h1 className="mt-4 font-display text-4xl uppercase leading-none text-ink sm:text-6xl">
            {hit.group.name}
          </h1>
          <p className="mt-3 max-w-xl font-semibold text-ink">{hit.group.blurb}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        {hasPlaceholders && (
          <p className="mb-8 flex max-w-2xl items-start gap-2.5 border-2 border-line bg-brand-tint px-4 py-3 text-sm font-bold text-ink">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            Sample range — final models and prices being confirmed. WhatsApp us for today’s
            availability and a same-day quote.
          </p>
        )}
        <Stagger className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4" gap={0.04}>
          {products.map((p, i) => (
            <StaggerItem key={p.slug} mode="spring" distance={30}>
              <ProductCardB product={p} eager={i < 4} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </>
  );
}
