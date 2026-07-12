import type { CardDetails, OrderDraft, PaymentIntentRef, PaymentProvider, PaymentResult } from "@/lib/payments/types";

/**
 * Stripe rail, scaffolded behind the same PaymentProvider interface.
 *
 * To go live:
 *  1. `npm install stripe @stripe/stripe-js @stripe/react-stripe-js`
 *  2. Set STRIPE_SECRET_KEY (server) and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.
 *  3. Add `src/app/api/payments/stripe/route.ts` that creates a PaymentIntent
 *     from the OrderDraft (amount = subtotal * 100, currency "usd") and
 *     returns its client_secret — that becomes PaymentIntentRef.ref.
 *  4. Replace the checkout card fields with Stripe's <PaymentElement> and call
 *     stripe.confirmPayment in `confirm`.
 *  5. Set NEXT_PUBLIC_PAYMENT_PROVIDER=stripe.
 *
 * The cart, checkout flow and order-confirmation pages need no changes.
 */
export const stripeProvider: PaymentProvider = {
  id: "stripe",
  label: "Card payment (Stripe)",

  async createIntent(_order: OrderDraft): Promise<PaymentIntentRef> {
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      throw new Error(
        "Stripe is not configured: set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY and STRIPE_SECRET_KEY, or switch NEXT_PUBLIC_PAYMENT_PROVIDER back to 'demo'.",
      );
    }
    throw new Error("Stripe provider scaffold: implement the PaymentIntent API route (see file header).");
  },

  async confirm(_intent: PaymentIntentRef, _card: CardDetails): Promise<PaymentResult> {
    throw new Error("Stripe provider scaffold: implement confirmPayment (see file header).");
  },
};
