"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import { waOrder } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/lib/site";

export function CartView({ base = "" }: { base?: string }) {
  const { items, subtotal, setQty, remove } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-20 text-center">
        <ShoppingBag className="h-12 w-12 text-ink-faint" />
        <div>
          <p className="text-lg font-semibold text-ink">Your cart is empty</p>
          <p className="mt-1 text-sm text-ink-soft">
            Browse genuine LG, HP and Shell products — free delivery in Juba.
          </p>
        </div>
        <Link
          href={`${base}/shop`}
          className="inline-flex h-11 items-center gap-2 rounded-button bg-brand-deep px-6 text-sm font-semibold text-white transition-all hover:brightness-110"
        >
          Start shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <ul className="divide-y divide-line">
        {items.map((it) => (
          <li key={it.slug} className="flex gap-4 py-5">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-card bg-white">
              {it.image && (
                <Image src={it.image} alt={it.name} fill sizes="96px" className="object-contain p-2" />
              )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <Link
                  href={`${base}/product/${it.slug}`}
                  className="line-clamp-2 text-sm font-semibold text-ink hover:text-brand-strong"
                >
                  {it.name}
                </Link>
                <button
                  type="button"
                  aria-label={`Remove ${it.name}`}
                  onClick={() => remove(it.slug)}
                  className="cursor-pointer text-ink-faint transition-colors hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3">
                <div className="flex items-center rounded-button border border-line-strong">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty(it.slug, it.qty - 1)}
                    className="grid h-9 w-9 cursor-pointer place-items-center text-ink-soft hover:text-ink"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-sm font-semibold tabular-nums">{it.qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty(it.slug, it.qty + 1)}
                    className="grid h-9 w-9 cursor-pointer place-items-center text-ink-soft hover:text-ink"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-sm font-bold tabular-nums text-ink">
                  {formatMoney(it.price * it.qty)}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-card border border-line bg-surface-warm p-6">
        <h2 className="font-display text-xl font-bold text-ink">Order summary</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-soft">Subtotal</dt>
            <dd className="font-semibold tabular-nums text-ink">{formatMoney(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-soft">Delivery & installation (Juba)</dt>
            <dd className="font-semibold text-success">FREE</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-base">
            <dt className="font-semibold text-ink">Total</dt>
            <dd className="font-bold tabular-nums text-ink">{formatMoney(subtotal)}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-col gap-3">
          <a
            href={waOrder(items, subtotal)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-button bg-[#25D366] px-6 text-sm font-bold text-white transition-all hover:brightness-105"
          >
            <WhatsAppIcon className="h-5 w-5" /> Order via WhatsApp
          </a>
          <Link
            href={`${base}/checkout`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-button bg-brand-deep px-6 text-sm font-bold text-white transition-all hover:brightness-110"
          >
            Checkout with card <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={`tel:${site.phoneE164}`}
            className="text-center text-sm font-semibold text-brand-strong underline underline-offset-4"
          >
            or call {site.phoneDisplay} to order
          </a>
        </div>
      </aside>
    </div>
  );
}
