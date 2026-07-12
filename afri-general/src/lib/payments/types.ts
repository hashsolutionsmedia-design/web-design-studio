import type { CartItem } from "@/lib/cart";

export interface OrderDraft {
  items: CartItem[];
  subtotal: number;
  customer: {
    name: string;
    phone: string;
    email?: string;
    address: string;
    notes?: string;
  };
}

export interface PaymentIntentRef {
  /** provider-scoped reference for this payment attempt */
  ref: string;
  provider: string;
}

export interface CardDetails {
  number: string;
  expiry: string; // MM/YY
  cvc: string;
  holder: string;
}

export type PaymentResult =
  | { status: "succeeded"; orderId: string; receiptNote: string }
  | { status: "failed"; message: string };

/**
 * Swappable payment rail. The cart/checkout UI only talks to this interface,
 * so swapping demo → Stripe → a mobile-money rail is a config change, not a
 * rebuild. Select the active provider with NEXT_PUBLIC_PAYMENT_PROVIDER.
 */
export interface PaymentProvider {
  id: string;
  label: string;
  /** Copy shown above the payment form (e.g. demo-mode disclaimer). */
  notice?: string;
  createIntent(order: OrderDraft): Promise<PaymentIntentRef>;
  confirm(intent: PaymentIntentRef, card: CardDetails): Promise<PaymentResult>;
}
