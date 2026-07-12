import { site } from "@/lib/site";
import type { Product } from "@/lib/catalog";
import type { CartItem } from "@/lib/cart";
import { formatMoney } from "@/lib/format";

function waLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function waGeneral(): string {
  return waLink("Hello Afri General! I'd like to make an enquiry.");
}

export function waProductEnquiry(p: Product): string {
  const lines = [
    `Hello Afri General! I'm interested in this product:`,
    ``,
    `▪ ${p.name}`,
    p.sku ? `▪ Model: ${p.sku}` : null,
    p.price ? `▪ Listed price: ${formatMoney(p.price)}` : `▪ Price on request`,
    ``,
    `Please share availability and details.`,
  ].filter((l): l is string => l !== null);
  return waLink(lines.join("\n"));
}

export function waOrder(items: CartItem[], subtotal: number): string {
  const lines = [
    `Hello Afri General! I'd like to place this order:`,
    ``,
    ...items.map((it) => `▪ ${it.qty} × ${it.name} — ${formatMoney(it.price * it.qty)}`),
    ``,
    `Subtotal: ${formatMoney(subtotal)}`,
    ``,
    `Please confirm availability, delivery and payment options.`,
  ];
  return waLink(lines.join("\n"));
}

export function waTechnician(service?: string): string {
  return waLink(
    `Hello Afri General! I'd like to request a technician${service ? ` for: ${service}` : ""}. Please let me know the next available slot.`,
  );
}

export function waLaundry(): string {
  return waLink(
    `Hello Afri General Laundry! I'd like to book a laundry pickup. Please share your rates and available pickup times.`,
  );
}
