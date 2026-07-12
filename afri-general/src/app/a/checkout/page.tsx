import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/commerce/CheckoutFlow";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPageA() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Checkout</h1>
      <div className="mt-8">
        <CheckoutFlow base="/a" />
      </div>
    </div>
  );
}
