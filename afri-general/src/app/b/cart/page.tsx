import type { Metadata } from "next";
import { CartView } from "@/components/commerce/CartView";

export const metadata: Metadata = { title: "Cart" };

export default function CartPageB() {
  return (
    <>
      <section className="border-b-2 border-line bg-brand px-4 py-10 sm:px-6">
        <h1 className="mx-auto max-w-7xl font-display text-4xl uppercase leading-none text-ink sm:text-6xl">
          Your cart
        </h1>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <CartView base="/b" />
      </div>
    </>
  );
}
