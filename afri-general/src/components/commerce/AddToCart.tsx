"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { waProductEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function AddToCart({ product, cartHref }: { product: Product; cartHref: string }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const purchasable = product.price != null && product.inStock;

  return (
    <div className="flex flex-col gap-3">
      {purchasable ? (
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-button border border-line-strong">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid h-11 w-11 cursor-pointer place-items-center text-ink-soft transition-colors hover:text-ink"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((q) => Math.min(99, q + 1))}
              className="grid h-11 w-11 cursor-pointer place-items-center text-ink-soft transition-colors hover:text-ink"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              add(product, qty);
              setAdded(true);
              setTimeout(() => setAdded(false), 2000);
            }}
            className={cn(
              "inline-flex h-11 cursor-pointer items-center gap-2 rounded-button px-6 text-sm font-semibold transition-all duration-200",
              added
                ? "bg-success text-white"
                : "bg-brand-deep text-white hover:brightness-110 active:scale-[0.98]",
            )}
          >
            {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
            {added ? "Added to cart" : "Add to cart"}
          </button>
          {added && (
            <Link
              href={cartHref}
              className="text-sm font-semibold text-brand-strong underline underline-offset-4"
            >
              View cart →
            </Link>
          )}
        </div>
      ) : (
        <p className="text-sm font-medium text-ink-soft">
          {product.price == null
            ? "Price on request — message us and we’ll quote you right away."
            : "Currently out of stock — ask us about the next shipment."}
        </p>
      )}

      <a
        href={waProductEnquiry(product)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 w-fit cursor-pointer items-center gap-2 rounded-button border-2 border-[#25D366] px-6 text-sm font-semibold text-ink transition-colors hover:bg-[#25D366]/10"
      >
        <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
        {purchasable ? "Order on WhatsApp" : "Enquire on WhatsApp"}
      </a>
    </div>
  );
}
