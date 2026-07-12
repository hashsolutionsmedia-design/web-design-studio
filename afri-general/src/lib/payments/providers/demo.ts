import type { CardDetails, OrderDraft, PaymentIntentRef, PaymentProvider, PaymentResult } from "@/lib/payments/types";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function luhnOk(num: string): boolean {
  const digits = num.replace(/\D/g, "");
  if (digits.length < 12) return false;
  let sum = 0;
  let dbl = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i]);
    if (dbl) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}

/**
 * Fully clickable simulated payment rail: validates the card shape (Luhn,
 * expiry, CVC), waits like a real gateway, then approves. No money moves and
 * no card data leaves the browser. 4242 4242 4242 4242 works as a test card.
 */
export const demoProvider: PaymentProvider = {
  id: "demo",
  label: "Card payment (demo mode)",
  notice:
    "Demo checkout — no real charge is made. Use test card 4242 4242 4242 4242, any future expiry, any CVC.",

  async createIntent(order: OrderDraft): Promise<PaymentIntentRef> {
    await wait(400);
    return { ref: `demo_${Date.now()}_${Math.round(order.subtotal * 100)}`, provider: "demo" };
  },

  async confirm(intent: PaymentIntentRef, card: CardDetails): Promise<PaymentResult> {
    await wait(900);
    if (!luhnOk(card.number)) {
      return { status: "failed", message: "Card number looks invalid — try the demo card 4242 4242 4242 4242." };
    }
    const m = card.expiry.match(/^(0[1-9]|1[0-2])\s*\/\s*(\d{2})$/);
    if (!m) return { status: "failed", message: "Expiry must be in MM/YY format." };
    const [, mm, yy] = m;
    const exp = new Date(2000 + Number(yy), Number(mm), 1);
    if (exp <= new Date()) return { status: "failed", message: "This card has expired — use any future date." };
    if (!/^\d{3,4}$/.test(card.cvc.trim())) {
      return { status: "failed", message: "CVC must be 3 or 4 digits." };
    }
    const orderId = `AG-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    return {
      status: "succeeded",
      orderId,
      receiptNote: "Demo payment approved. Our team will confirm your order by phone or WhatsApp.",
    };
  },
};
