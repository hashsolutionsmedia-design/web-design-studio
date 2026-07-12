import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { RequestForm } from "@/components/forms/RequestForm";
import { productsForGroup } from "@/lib/catalog";
import { LAUNDRY_FORM_OPTIONS, LAUNDRY_OFFERS } from "@/content/services";

export const metadata: Metadata = { title: "Laundry Shop" };

export default function LaundryB() {
  const commercial = productsForGroup("laundry").filter((p) =>
    p.categories.some((c) => c.slug.startsWith("commercial")),
  );
  const machine = commercial.find((p) => p.image) ?? null;

  return (
    <>
      <section className="border-b-2 border-line bg-brand">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:py-16">
          <Reveal mode="spring">
            <h1 className="font-display text-4xl uppercase leading-none text-ink sm:text-6xl">
              Serious
              <br />
              laundry.
            </h1>
            <p className="mt-5 max-w-lg text-lg font-semibold text-ink">
              Washed, dried and pressed on commercial LG machines — by the people who sell and
              service them. Drop off at the LG Building or book a pickup.
            </p>
          </Reveal>
          {machine?.image && (
            <Reveal mode="spring" from="left" distance={40}>
              <div className="relative mx-auto aspect-square w-full max-w-xs border-2 border-line bg-cream shadow-punch">
                <Image
                  src={machine.image}
                  alt={machine.name}
                  fill
                  sizes="(max-width: 1024px) 70vw, 25vw"
                  className="object-contain p-6"
                />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="border-b-2 border-line">
        <Stagger className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4" gap={0.04}>
          {LAUNDRY_OFFERS.map((o, i) => (
            <StaggerItem key={o.name} mode="spring" distance={30} className="h-full">
              <div className="flex h-full flex-col border-b-2 border-line p-6 sm:border-r-2">
                <span className="flex items-center justify-between">
                  <o.icon className="h-8 w-8 text-brand-strong" />
                  <span className="font-display text-sm text-ink-faint">0{i + 1}</span>
                </span>
                <h2 className="mt-4 font-display text-lg uppercase text-ink">{o.name}</h2>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">{o.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="border-t-2 border-line bg-surface-warm px-4 py-4 text-center text-sm font-bold text-ink sm:px-6">
          Rates depend on load size and finish — message us for the price list. Need the machines
          themselves?{" "}
          <Link href="/b/shop/laundry" className="underline underline-offset-4 hover:text-brand-strong">
            We sell and install commercial LG laundry equipment too.
          </Link>
        </p>
      </section>

      <section className="bg-surface-warm">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <Reveal mode="spring">
            <h2 className="font-display text-3xl uppercase text-ink sm:text-4xl">Book a pickup</h2>
            <p className="mt-4 max-w-md font-semibold leading-snug text-ink-soft">
              Tell us where you are and what you’re sending — we confirm time and price on
              WhatsApp. Pickup and drop-off across Juba.
            </p>
          </Reveal>
          <Reveal mode="spring" delay={0.08}>
            <div className="border-2 border-line bg-cream p-6 shadow-punch sm:p-8">
              <RequestForm
                intro="New laundry pickup request (website)"
                serviceLabel="Service"
                serviceOptions={LAUNDRY_FORM_OPTIONS}
                detailsLabel="Pickup address & preferred time"
                submitLabel="Book pickup"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
