"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CircleCheck, CreditCard, Loader2, Lock } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import { getPaymentProvider, type PaymentResult } from "@/lib/payments";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Step = "details" | "payment" | "done";

interface Customer {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

const inputCls =
  "h-11 w-full rounded-button border border-line-strong bg-white px-4 text-sm text-ink placeholder:text-ink-faint focus:border-brand-deep focus:outline-none focus:ring-2 focus:ring-brand/40";

function Field({
  label, required, error, children,
}: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink">
        {label} {required && <span className="text-danger">*</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-danger">{error}</span>}
    </label>
  );
}

export function CheckoutFlow({ base = "" }: { base?: string }) {
  const { items, subtotal, clear } = useCart();
  const provider = getPaymentProvider();

  const [step, setStep] = useState<Step>("details");
  const [customer, setCustomer] = useState<Customer>({ name: "", phone: "", email: "", address: "", notes: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [card, setCard] = useState({ holder: "", number: "", expiry: "", cvc: "" });
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [result, setResult] = useState<Extract<PaymentResult, { status: "succeeded" }> | null>(null);

  if (items.length === 0 && step !== "done") {
    return (
      <div className="py-16 text-center">
        <p className="text-lg font-semibold text-ink">Nothing to check out yet.</p>
        <Link
          href={`${base}/shop`}
          className="mt-4 inline-flex h-11 items-center gap-2 rounded-button bg-brand-deep px-6 text-sm font-semibold text-white"
        >
          Browse the shop <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  function validateDetails(): boolean {
    const e: typeof errors = {};
    if (customer.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^\+?[\d\s-]{7,}$/.test(customer.phone.trim()))
      e.phone = "Enter a phone number we can reach you on (e.g. +211 …).";
    if (customer.email && !/^\S+@\S+\.\S+$/.test(customer.email.trim()))
      e.email = "This email doesn’t look right — fix it or leave it empty.";
    if (customer.address.trim().length < 5) e.address = "Tell us where to deliver in Juba.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function pay() {
    setPaying(true);
    setPayError(null);
    try {
      const order = {
        items,
        subtotal,
        customer: {
          name: customer.name,
          phone: customer.phone,
          email: customer.email || undefined,
          address: customer.address,
          notes: customer.notes || undefined,
        },
      };
      const intent = await provider.createIntent(order);
      const res = await provider.confirm(intent, card);
      if (res.status === "succeeded") {
        setResult(res);
        setStep("done");
        clear();
      } else {
        setPayError(res.message);
      }
    } catch (err) {
      setPayError(err instanceof Error ? err.message : "Payment failed — please try again.");
    } finally {
      setPaying(false);
    }
  }

  if (step === "done" && result) {
    return (
      <div className="mx-auto max-w-lg py-10 text-center">
        <CircleCheck className="mx-auto h-16 w-16 text-success" />
        <h2 className="mt-5 font-display text-3xl font-bold text-ink">Order confirmed</h2>
        <p className="mt-3 text-sm text-ink-soft">{result.receiptNote}</p>
        <div className="mt-6 rounded-card border border-line bg-surface-warm p-6 text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Order reference</p>
          <p className="mt-1 font-display text-2xl font-bold text-brand-strong">{result.orderId}</p>
          <p className="mt-3 text-sm text-ink-soft">
            Keep this reference — quote it on WhatsApp ({site.phoneDisplay}) for delivery updates.
            Free delivery and installation in Juba is included.
          </p>
        </div>
        <Link
          href={base || "/"}
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-button bg-brand-deep px-6 text-sm font-semibold text-white"
        >
          Back to home <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <div>
        {/* step indicator */}
        <ol className="mb-8 flex items-center gap-3 text-sm font-semibold">
          {(["details", "payment"] as const).map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span
                className={cn(
                  "grid h-7 w-7 place-items-center rounded-full text-xs font-bold",
                  step === s ? "bg-brand-deep text-white" : "bg-brand-tint text-brand-strong",
                )}
              >
                {i + 1}
              </span>
              <span className={step === s ? "text-ink" : "text-ink-faint"}>
                {s === "details" ? "Delivery details" : "Payment"}
              </span>
              {i === 0 && <span className="h-px w-8 bg-line-strong" />}
            </li>
          ))}
        </ol>

        {step === "details" && (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (validateDetails()) setStep("payment");
            }}
            className="space-y-5"
          >
            <Field label="Full name" required error={errors.name}>
              <input
                className={inputCls}
                autoComplete="name"
                value={customer.name}
                onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Phone / WhatsApp" required error={errors.phone}>
                <input
                  className={inputCls}
                  type="tel"
                  autoComplete="tel"
                  placeholder="+211 …"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                />
              </Field>
              <Field label="Email (optional)" error={errors.email}>
                <input
                  className={inputCls}
                  type="email"
                  autoComplete="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                />
              </Field>
            </div>
            <Field label="Delivery address in Juba" required error={errors.address}>
              <input
                className={inputCls}
                autoComplete="street-address"
                placeholder="Area, street, landmark…"
                value={customer.address}
                onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
              />
            </Field>
            <Field label="Notes for our team (optional)">
              <textarea
                className={cn(inputCls, "h-24 resize-none py-3")}
                value={customer.notes}
                onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
              />
            </Field>
            <button
              type="submit"
              className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-button bg-brand-deep px-8 text-sm font-bold text-white transition-all hover:brightness-110"
            >
              Continue to payment <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        {step === "payment" && (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (!paying) pay();
            }}
            className="space-y-5"
          >
            {provider.notice && (
              <p className="rounded-card border border-brand/40 bg-brand-tint px-4 py-3 text-sm font-medium text-brand-strong">
                {provider.notice}
              </p>
            )}
            <Field label="Name on card" required>
              <input
                className={inputCls}
                autoComplete="cc-name"
                value={card.holder}
                onChange={(e) => setCard({ ...card, holder: e.target.value })}
              />
            </Field>
            <Field label="Card number" required>
              <div className="relative">
                <CreditCard className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                <input
                  className={cn(inputCls, "pl-11")}
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="4242 4242 4242 4242"
                  value={card.number}
                  onChange={(e) => setCard({ ...card, number: e.target.value })}
                />
              </div>
            </Field>
            <div className="grid grid-cols-2 gap-5">
              <Field label="Expiry (MM/YY)" required>
                <input
                  className={inputCls}
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="12/28"
                  value={card.expiry}
                  onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                />
              </Field>
              <Field label="CVC" required>
                <input
                  className={inputCls}
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="123"
                  value={card.cvc}
                  onChange={(e) => setCard({ ...card, cvc: e.target.value })}
                />
              </Field>
            </div>
            {payError && (
              <p role="alert" className="rounded-card border border-danger/30 bg-danger/5 px-4 py-3 text-sm font-medium text-danger">
                {payError}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setStep("details")}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-button border border-line-strong px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface-warm"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="submit"
                disabled={paying}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-button bg-brand-deep px-8 text-sm font-bold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {paying ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                {paying ? "Processing…" : `Pay ${formatMoney(subtotal)}`}
              </button>
            </div>
          </form>
        )}
      </div>

      <aside className="h-fit rounded-card border border-line bg-surface-warm p-6">
        <h2 className="font-display text-lg font-bold text-ink">Your order</h2>
        <ul className="mt-4 space-y-3">
          {items.map((it) => (
            <li key={it.slug} className="flex justify-between gap-3 text-sm">
              <span className="text-ink-soft">
                {it.qty} × <span className="font-medium text-ink">{it.name}</span>
              </span>
              <span className="shrink-0 font-semibold tabular-nums text-ink">
                {formatMoney(it.price * it.qty)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-line pt-3 text-sm">
          <span className="text-ink-soft">Delivery & installation</span>
          <span className="font-semibold text-success">FREE</span>
        </div>
        <div className="mt-2 flex justify-between text-base font-bold text-ink">
          <span>Total</span>
          <span className="tabular-nums">{formatMoney(subtotal)}</span>
        </div>
      </aside>
    </div>
  );
}
