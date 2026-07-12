import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { LAUNDRY_FORM_OPTIONS, LAUNDRY_OFFERS } from "@/content/services";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { RequestForm } from "@/components/forms/RequestForm";
import { productsForGroup } from "@/lib/catalog";

export const metadata: Metadata = { title: "Laundry Shop" };

export default function LaundryA() {
  const commercial = productsForGroup("laundry").filter((p) =>
    p.categories.some((c) => c.slug.startsWith("commercial")),
  );
  const machine = commercial.find((p) => p.image) ?? null;

  return (
    <>
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">Afri General Laundry</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">
              Professional care for every fabric.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
              Our laundry shop runs on the same commercial LG equipment we sell — operated by
              people who know these machines inside out. Drop off at the LG Building or book a
              pickup below.
            </p>
          </Reveal>
          {machine?.image && (
            <Reveal from="left" delay={0.1}>
              <div className="relative mx-auto aspect-square w-full max-w-sm">
                <div className="absolute inset-6 rounded-[2.5rem] bg-brand-tint" />
                <Image
                  src={machine.image}
                  alt={machine.name}
                  fill
                  sizes="(max-width: 1024px) 80vw, 30vw"
                  className="object-contain drop-shadow-xl"
                />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LAUNDRY_OFFERS.map((o) => (
            <StaggerItem key={o.name} className="h-full">
              <div className="flex h-full flex-col rounded-card border border-line bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-tint">
                  <o.icon className="h-5 w-5 text-brand-deep" />
                </span>
                <h2 className="mt-4 font-display text-lg font-bold text-ink">{o.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{o.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-8">
          <p className="rounded-card border border-line bg-surface-warm px-5 py-4 text-sm text-ink-soft">
            Rates depend on load size and finish — message us for the current price list.
            Running a hotel, clinic or camp?{" "}
            <Link href="/a/shop/laundry" className="font-semibold text-brand-strong underline underline-offset-4">
              We also sell and install the commercial machines themselves.
            </Link>
          </p>
        </Reveal>
      </section>

      <section className="border-t border-line bg-surface-warm">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink">Book a pickup</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Tell us where you are and what you’re sending — we’ll confirm the pickup time and
              price on WhatsApp.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink-soft">
              {[
                "Pickup and drop-off within Juba",
                "Commercial LG washers & dryers — consistent results",
                "Careful handling for delicates and bulky items",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-card border border-line bg-white p-6 sm:p-8">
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
