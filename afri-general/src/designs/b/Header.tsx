"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, ShoppingCart, X } from "lucide-react";
import { Marquee } from "@/components/Marquee";
import { useCart } from "@/lib/cart";
import { site } from "@/lib/site";
import { waGeneral } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/b/shop", label: "Shop" },
  { href: "/b/services", label: "Services" },
  { href: "/b/laundry", label: "Laundry" },
  { href: "/b/about", label: "About" },
  { href: "/b/contact", label: "Contact" },
];

function MarqueeText() {
  return (
    <>
      {[
        "Sole authorized LG agent",
        site.tagline.replace(/\.$/, ""),
        "Free delivery & installation in Juba",
        "Genuine HP & Shell products",
      ].map((t) => (
        <span key={t} className="mx-5 inline-flex items-center gap-5 text-xs font-bold uppercase tracking-[0.2em]">
          {t} <span className="text-brand">★</span>
        </span>
      ))}
    </>
  );
}

export function HeaderB() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="bg-surface-deep py-2 text-cream">
          <Marquee>
            <MarqueeText />
          </Marquee>
        </div>
        <div className="border-b-2 border-line bg-surface">
          <div className="mx-auto flex h-16 max-w-7xl items-stretch justify-between px-4 sm:px-6">
            <Link href="/b" className="flex items-center gap-3" aria-label="Afri General home">
              <span className="grid h-10 w-10 place-items-center border-2 border-line bg-brand">
                <Image src="/brand/afri-logo.png" alt="" width={32} height={26} className="h-7 w-auto brightness-0 invert" />
              </span>
              <span className="font-display text-lg uppercase leading-none text-ink">
                Afri
                <br />
                General
              </span>
            </Link>

            <nav className="hidden items-stretch lg:flex" aria-label="Main">
              {NAV.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center border-l-2 border-line px-6 text-sm font-bold uppercase tracking-wide transition-colors duration-100",
                      active ? "bg-ink text-cream" : "text-ink hover:bg-brand hover:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-stretch">
              <a
                href={`tel:${site.phoneE164}`}
                className="hidden items-center gap-2 border-l-2 border-line px-5 text-sm font-bold text-ink transition-colors duration-100 hover:bg-brand md:flex"
              >
                <Phone className="h-4 w-4" /> {site.phoneDisplay}
              </a>
              <Link
                href="/b/cart"
                aria-label={`Cart, ${count} items`}
                className="relative flex items-center gap-2 border-l-2 border-line bg-ink px-5 text-cream transition-colors duration-100 hover:bg-brand-deep"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="hidden text-sm font-bold sm:inline">Cart</span>
                {count > 0 && (
                  <span className="grid h-6 min-w-6 place-items-center bg-brand px-1 text-xs font-black text-ink">
                    {count}
                  </span>
                )}
              </Link>
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
                className="flex cursor-pointer items-center border-l-2 border-line px-4 text-ink hover:bg-brand lg:hidden"
              >
                {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile"
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="absolute inset-x-0 top-full h-[calc(100dvh-6rem)] overflow-auto border-b-2 border-line bg-brand lg:hidden"
            >
              <ul>
                {NAV.map((item, i) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b-2 border-line px-6 py-5 font-display text-2xl uppercase text-ink transition-colors hover:bg-ink hover:text-cream"
                    >
                      <span>
                        <span className="mr-3 text-sm">0{i + 1}</span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-6 w-6" />
                    </Link>
                  </li>
                ))}
                <li className="p-6">
                  <a
                    href={waGeneral()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border-2 border-line bg-cream px-6 py-4 font-display text-lg uppercase text-ink shadow-punch"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> WhatsApp us
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

/** Mobile-only sticky bottom action bar — Design B's persistent order rail. */
export function ActionBarB() {
  const { count } = useCart();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t-2 border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
      <a
        href={waGeneral()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-[#25D366] py-3.5 text-sm font-black uppercase text-white"
      >
        <WhatsAppIcon className="h-5 w-5" /> Chat
      </a>
      <a
        href={`tel:${site.phoneE164}`}
        className="flex items-center justify-center gap-2 border-x-2 border-line bg-cream py-3.5 text-sm font-black uppercase text-ink"
      >
        <Phone className="h-4 w-4" /> Call
      </a>
      <Link
        href="/b/cart"
        className="relative flex items-center justify-center gap-2 bg-ink py-3.5 text-sm font-black uppercase text-cream"
      >
        <ShoppingCart className="h-4 w-4" /> Cart
        {count > 0 && (
          <span className="grid h-5 min-w-5 place-items-center bg-brand px-1 text-[11px] font-black text-ink">
            {count}
          </span>
        )}
      </Link>
    </div>
  );
}
