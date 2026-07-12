import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { formatMoney } from "@/lib/format";

export function ProductCardA({ product, eager = false }: { product: Product; eager?: boolean }) {
  return (
    <Link
      href={`/a/product/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-lift"
    >
      <div className="relative aspect-square overflow-hidden bg-white p-6">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            loading={eager ? "eager" : "lazy"}
            className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {product.regularPrice && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-deep px-2.5 py-1 text-xs font-bold text-white">
            Sale
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col border-t border-line p-4">
        <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-brand-strong">
          <BadgeCheck className="h-3.5 w-3.5" /> Original
        </p>
        <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold leading-snug text-ink group-hover:text-brand-strong">
          {product.name}
        </h3>
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="text-base font-bold tabular-nums text-ink">
            {formatMoney(product.price)}
          </span>
          {product.regularPrice && (
            <span className="text-xs tabular-nums text-ink-faint line-through">
              {formatMoney(product.regularPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
