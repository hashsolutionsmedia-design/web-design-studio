import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Info } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { ProductCardA } from "@/designs/a/ProductCard";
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

export default async function GroupPageA({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  const hit = getGroup(group);
  if (!hit) notFound();
  const products = productsForGroup(group);
  const hasPlaceholders = products.some((p) => p.placeholder);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-soft">
        <Link href="/a/shop" className="hover:text-brand-strong">Shop</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/a/shop#${hit.division.id}`} className="hover:text-brand-strong">
          {hit.division.shortName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span aria-current="page" className="font-semibold text-ink">{hit.group.name}</span>
      </nav>

      <h1 className="mt-5 font-display text-3xl font-bold text-ink sm:text-4xl">{hit.group.name}</h1>
      <p className="mt-2 max-w-2xl text-ink-soft">{hit.group.blurb}</p>

      {hasPlaceholders && (
        <p className="mt-6 flex max-w-2xl items-start gap-2.5 rounded-card border border-brand/40 bg-brand-tint px-4 py-3 text-sm text-brand-strong">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          Sample range shown — final models and prices are being confirmed. Message us on
          WhatsApp for today’s availability and a same-day quote.
        </p>
      )}

      <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {products.map((p, i) => (
          <StaggerItem key={p.slug}>
            <ProductCardA product={p} eager={i < 4} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
