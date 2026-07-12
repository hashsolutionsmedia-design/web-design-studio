import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { HeaderA } from "@/designs/a/Header";
import { FooterA } from "@/designs/a/Footer";
import { WhatsAppRail } from "@/designs/a/WhatsAppRail";
import { site } from "@/lib/site";

const playfair = Playfair_Display({
  variable: "--font-a-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-a-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
};

export default function DesignALayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`design-a ${playfair.variable} ${inter.variable} flex min-h-dvh flex-col bg-surface font-body text-ink`}
    >
      <CartProvider>
        <HeaderA />
        <main className="flex-1">{children}</main>
        <FooterA />
        <WhatsAppRail />
      </CartProvider>
    </div>
  );
}
