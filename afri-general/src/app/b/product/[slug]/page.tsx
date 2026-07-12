import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info, ShieldCheck, Truck, Wrench } from "lucide-react";
import { AddToCart } from "@/components/commerce/AddToCart";
import { ProductCardB } from "@/designs/b/ProductCard";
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

export default async function ProductPageB({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  const hit = groupForProduct(product);
  const related = relatedProducts(product);
  const description = product.description || product.shortDescription;

  return (
    <>
      <div className="border-b-2 border-line bg-brand px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Link
            href={hit ? `/b/shop/${hit.group.id}` : "/b/shop"}
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-ink hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> {hit ? hit.group.name : "Shop"}
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="relative aspect-square border-2 border-line bg-white shadow-punch">
              {product.image && (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-contain p-8"
                />
              )}
              <span className="absolute left-0 top-0 bg-ink px-3 py-1.5 text-xs font-black uppercase tracking-widest text-cream">
                Original ✓
              </span>
            </div>
            {product.gallery.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-4">
                {product.gallery.map((g) => (
                  <div key={g} className="relative aspect-square border-2 border-line bg-white">
                    <Image src={g} alt="" fill sizes="30vw" className="object-contain p-3" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h1 className="font-display text-2xl uppercase leading-tight text-ink sm:text-4xl">
              {product.name}
            </h1>
            {product.sku && (
              <p className="mt-3 inline-block border-2 border-line bg-cream px-3 py-1 text-xs font-black uppercase tracking-widest text-ink">
                Model {product.sku}
              </p>
            )}

            <p className="mt-6 font-display text-4xl tabular-nums text-brand-strong sm:text-5xl">
              {formatMoney(product.price)}
              {product.regularPrice && (
                <span className="ml-3 align-middle text-xl text-ink-faint line-through">
                  {formatMoney(product.regularPrice)}
                </span>
              )}
            </p>

            {product.placeholder && (
              <p className="mt-5 flex items-start gap-2.5 border-2 border-line bg-brand-tint px-4 py-3 text-sm font-bold text-ink">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                Sample listing — exact model availability and pricing confirmed on enquiry.
              </p>
            )}

            <div className="mt-7">
              <AddToCart product={product} cartHref="/b/cart" />
            </div>

            <div className="mt-8 grid gap-px border-2 border-line bg-line text-sm sm:grid-cols-3">
              {[
                { icon: Truck, label: "Free delivery + install (Juba)" },
                { icon: ShieldCheck, label: "Genuine agent warranty" },
                { icon: Wrench, label: "Our own service team" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-3 bg-cream p-4 font-bold text-ink">
                  <f.icon className="h-5 w-5 shrink-0 text-brand-strong" /> {f.label}
                </div>
              ))}
            </div>

            {description && (
              <div className="mt-8 border-2 border-line bg-cream p-5">
                <h2 className="font-display text-base uppercase text-ink">About this product</h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-soft">
                  {description}
                </p>
              </div>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl uppercase text-ink sm:text-3xl">More like this</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCardB key={p.slug} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
