import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ChevronRight, Info, ShieldCheck, Truck, Wrench } from "lucide-react";
import { AddToCart } from "@/components/commerce/AddToCart";
import { Reveal } from "@/components/Reveal";
import { ProductCardA } from "@/designs/a/ProductCard";
import { allProducts, groupForProduct, productBySlug, relatedProducts } from "@/lib/catalog";
import { formatMoney } from "@/lib/format";

export function generateStaticParams() {
  return allProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  return { title: product?.name ?? "Product" };
}

export default async function ProductPageA({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  const hit = groupForProduct(product);
  const related = relatedProducts(product);
  const description = product.description || product.shortDescription;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-ink-soft">
        <Link href="/a/shop" className="hover:text-brand-strong">Shop</Link>
        {hit && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/a/shop/${hit.group.id}`} className="hover:text-brand-strong">
              {hit.group.name}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5" />
        <span aria-current="page" className="line-clamp-1 max-w-64 font-semibold text-ink">
          {product.name}
        </span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal from="none" duration={0.4}>
          <div className="relative aspect-square overflow-hidden rounded-card border border-line bg-white">
            {product.image && (
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-contain p-10"
              />
            )}
          </div>
          {product.gallery.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-4">
              {product.gallery.map((g) => (
                <div key={g} className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-white">
                  <Image src={g} alt="" fill sizes="30vw" className="object-contain p-3" />
                </div>
              ))}
            </div>
          )}
        </Reveal>

        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-strong">
            <BadgeCheck className="h-4 w-4" />
            100% original · authorized agent stock
          </p>
          <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
            {product.name}
          </h1>
          {product.sku && (
            <p className="mt-2 text-sm text-ink-soft">
              Model: <span className="font-semibold text-ink">{product.sku}</span>
            </p>
          )}

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold tabular-nums text-ink">
              {formatMoney(product.price)}
            </span>
            {product.regularPrice && (
              <span className="text-lg tabular-nums text-ink-faint line-through">
                {formatMoney(product.regularPrice)}
              </span>
            )}
          </div>

          {product.placeholder && (
            <p className="mt-4 flex items-start gap-2.5 rounded-card border border-brand/40 bg-brand-tint px-4 py-3 text-sm text-brand-strong">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              Sample listing — exact model availability and pricing confirmed on enquiry.
            </p>
          )}

          <div className="mt-7">
            <AddToCart product={product} cartHref="/a/cart" />
          </div>

          <ul className="mt-8 space-y-3 rounded-card border border-line bg-surface-warm p-5 text-sm">
            <li className="flex items-center gap-3">
              <Truck className="h-4 w-4 shrink-0 text-brand-deep" />
              <span className="text-ink-soft">
                <span className="font-semibold text-ink">Free delivery & installation</span> within Juba
              </span>
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 shrink-0 text-brand-deep" />
              <span className="text-ink-soft">
                <span className="font-semibold text-ink">Genuine warranty</span> — authorized-agent backed
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Wrench className="h-4 w-4 shrink-0 text-brand-deep" />
              <span className="text-ink-soft">
                <span className="font-semibold text-ink">After-sales service</span> by our own technicians
              </span>
            </li>
          </ul>

          {description && (
            <div className="mt-8">
              <h2 className="font-display text-lg font-bold text-ink">About this product</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-soft">
                {description}
              </p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-2xl font-bold text-ink">You may also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCardA key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
