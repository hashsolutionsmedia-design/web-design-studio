import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/commerce/CheckoutFlow";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPageB() {
  return (
    <>
      <section className="border-b-2 border-line bg-brand px-4 py-10 sm:px-6">
        <h1 className="mx-auto max-w-6xl font-display text-4xl uppercase leading-none text-ink sm:text-6xl">
          Checkout
        </h1>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <CheckoutFlow base="/b" />
      </div>
    </>
  );
}
