import type { PaymentProvider } from "@/lib/payments/types";
import { demoProvider } from "@/lib/payments/providers/demo";
import { stripeProvider } from "@/lib/payments/providers/stripe";

const providers: Record<string, PaymentProvider> = {
  demo: demoProvider,
  stripe: stripeProvider,
};

export function getPaymentProvider(): PaymentProvider {
  const id = process.env.NEXT_PUBLIC_PAYMENT_PROVIDER ?? "demo";
  return providers[id] ?? demoProvider;
}

export type { PaymentProvider, OrderDraft, CardDetails, PaymentResult } from "@/lib/payments/types";
