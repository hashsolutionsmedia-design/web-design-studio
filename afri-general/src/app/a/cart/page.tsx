import type { Metadata } from "next";
import { CartView } from "@/components/commerce/CartView";

export const metadata: Metadata = { title: "Cart" };

export default function CartPageA() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Your cart</h1>
      <div className="mt-8">
        <CartView base="/a" />
      </div>
    </div>
  );
}
