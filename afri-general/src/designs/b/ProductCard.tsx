import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { formatMoney } from "@/lib/format";

export function ProductCardB({ product, eager = false }: { product: Product; eager?: boolean }) {
  return (
    <Link
      href={`/b/product/${product.slug}`}
      className="group flex h-full flex-col border-2 border-line bg-cream transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-punch"
    >
      <div className="relative aspect-square overflow-hidden border-b-2 border-line bg-white">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            loading={eager ? "eager" : "lazy"}
            className="object-contain p-5 transition-transform duration-200 group-hover:scale-105"
          />
        )}
        <span className="absolute left-0 top-0 bg-ink px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-cream">
          Original ✓
        </span>
        {product.regularPrice && (
          <span className="absolute right-0 top-0 bg-brand px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-ink">
            Sale
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 transition-colors duration-150 group-hover:bg-ink group-hover:text-cream">
        <h3 className="line-clamp-2 text-sm font-bold leading-snug">{product.name}</h3>
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="font-display text-lg tabular-nums">{formatMoney(product.price)}</span>
          {product.regularPrice && (
            <span className="text-xs tabular-nums opacity-60 line-through">
              {formatMoney(product.regularPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
