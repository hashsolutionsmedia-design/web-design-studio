import type { Metadata } from "next";
import { Archivo, Archivo_Black } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { ActionBarB, HeaderB } from "@/designs/b/Header";
import { FooterB } from "@/designs/b/Footer";
import { site } from "@/lib/site";

const archivoBlack = Archivo_Black({
  variable: "--font-b-display",
  subsets: ["latin"],
  weight: "400",
});

const archivo = Archivo({
  variable: "--font-b-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
};

export default function DesignBLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`design-b ${archivoBlack.variable} ${archivo.variable} flex min-h-dvh flex-col bg-surface font-body text-ink`}
    >
      <CartProvider>
        <HeaderB />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <FooterB />
        <ActionBarB />
      </CartProvider>
    </div>
  );
}
