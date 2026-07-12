"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/a/shop", label: "Shop" },
  { href: "/a/services", label: "Technical Services" },
  { href: "/a/laundry", label: "Laundry" },
  { href: "/a/about", label: "About" },
  { href: "/a/contact", label: "Contact" },
];

export function HeaderA() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <p className="bg-ink px-4 py-2 text-center text-xs font-medium tracking-wide text-white/90">
        Sole authorized <span className="font-bold text-brand">LG</span> agent in South Sudan
        <span className="mx-2 text-white/40">•</span>
        {site.freeDelivery}
      </p>
      <div className="border-b border-line bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
          <Link href="/a" className="flex items-center gap-2.5" aria-label="Afri General home">
            <Image src="/brand/afri-logo.png" alt="" width={44} height={35} className="h-9 w-auto" />
            <span className="font-display text-xl font-bold tracking-tight text-ink">
              Afri<span className="text-brand-deep"> General</span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative py-1 text-sm font-medium transition-colors",
                    active ? "text-ink" : "text-ink-soft hover:text-ink",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-0.5 bg-brand transition-all duration-300",
                      active ? "w-full" : "w-0 group-hover:w-full",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-6">
            <a
              href={`tel:${site.phoneE164}`}
              className="hidden items-center gap-2 rounded-button border border-line-strong px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand-deep hover:text-brand-strong md:inline-flex"
            >
              <Phone className="h-4 w-4 text-brand-deep" />
              {site.phoneDisplay}
            </a>
            <Link
              href="/a/cart"
              aria-label={`Cart, ${count} items`}
              className="relative grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-brand-tint"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-0 -top-0 grid h-5 min-w-5 place-items-center rounded-full bg-brand-deep px-1 text-[11px] font-bold text-white">
                  {count}
                </span>
              )}
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full text-ink hover:bg-brand-tint lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden border-t border-line bg-white lg:hidden"
            >
              <ul className="space-y-1 px-4 py-4">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-brand-tint"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={`tel:${site.phoneE164}`}
                    className="mt-2 flex items-center gap-2 rounded-xl bg-brand-tint px-3 py-3 text-base font-semibold text-brand-strong"
                  >
                    <Phone className="h-4 w-4" /> {site.phoneDisplay}
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
