"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, BadgeCheck, Droplets, Laptop, ShieldCheck, Sparkles, Truck } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { formatMoney } from "@/lib/format";
import { waGeneral } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const HEADLINE_TOP = ["Original", "quality,"];
const HEADLINE_ACCENT = ["every", "single", "time."];
const ROTATE_MS = 4500;

function HeadlineWord({ word, index, accent }: { word: string; index: number; accent?: boolean }) {
  return (
    <span className="inline-block overflow-hidden pb-1 align-bottom">
      <motion.span
        className={cn("inline-block", accent && "text-brand-deep")}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 + index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      >
        {word}&nbsp;
      </motion.span>
    </span>
  );
}

/**
 * Interactive hero showcase: the product card tilts toward the cursor in 3D,
 * floats gently at idle, and auto-rotates through the featured products with
 * a crossfade. Fully static under prefers-reduced-motion.
 */
function HeroShowcase({ products }: { products: Product[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 });
  const glowX = useTransform(mx, [-0.5, 0.5], ["30%", "70%"]);

  useEffect(() => {
    if (paused || reduce || products.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % products.length), ROTATE_MS);
    return () => clearInterval(t);
  }, [paused, reduce, products.length]);

  const active = products[index];

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
    setPaused(false);
  }

  return (
    <div
      ref={frameRef}
      onMouseMove={onMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={onLeave}
      className="relative mx-auto w-full max-w-md [perspective:1200px]"
    >
      {/* pulsing warm blob behind everything */}
      <motion.div
        aria-hidden
        className="absolute inset-x-6 bottom-0 top-10 rounded-[2.5rem] bg-brand-tint"
        animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative aspect-[4/5]"
      >
        {/* cursor-following sheen */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 rounded-[2.5rem] opacity-60"
          style={{
            background: useTransform(
              glowX,
              (x) => `radial-gradient(420px circle at ${x} 30%, rgb(239 130 54 / 0.10), transparent 65%)`,
            ),
          }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 42, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -42, rotate: -1.5 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 overflow-hidden rounded-[2rem] border border-line bg-white shadow-lift [transform:translateZ(46px)]"
          >
            {active.image && (
              <Image
                src={active.image}
                alt={active.name}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-contain p-8"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* floating info chip — pops deeper than the product */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`chip-${active.slug}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-2 bottom-8 rounded-card border border-line bg-white/95 px-4 py-3 shadow-lift backdrop-blur [transform:translateZ(70px)]"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Featured</p>
            <p className="mt-0.5 max-w-56 text-sm font-bold leading-snug text-ink line-clamp-2">
              {active.name}
            </p>
            <p className="mt-1 text-sm font-bold tabular-nums text-brand-strong">
              {formatMoney(active.price)}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* drifting trust badges */}
        <motion.div
          aria-hidden
          className="absolute -right-3 top-6 flex items-center gap-1.5 rounded-full border border-line bg-white/95 px-3 py-1.5 text-xs font-bold text-ink shadow-lift backdrop-blur [transform:translateZ(60px)]"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        >
          <ShieldCheck className="h-3.5 w-3.5 text-brand-deep" /> Genuine warranty
        </motion.div>
        <motion.div
          aria-hidden
          className="absolute -right-1 bottom-28 flex items-center gap-1.5 rounded-full border border-line bg-white/95 px-3 py-1.5 text-xs font-bold text-ink shadow-lift backdrop-blur [transform:translateZ(55px)]"
          animate={reduce ? undefined : { y: [0, 9, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        >
          <Truck className="h-3.5 w-3.5 text-brand-deep" /> Free installation
        </motion.div>
      </motion.div>

      {/* rotation dots */}
      {products.length > 1 && (
        <div className="absolute -bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
          {products.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={`Show ${p.name}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-2 cursor-pointer rounded-full transition-all duration-300",
                i === index ? "w-6 bg-brand-deep" : "w-2 bg-line-strong hover:bg-brand/60",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function HeroA({ products }: { products: Product[] }) {
  return (
    <section className="relative overflow-hidden bg-cream">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-tint blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:py-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-strong"
          >
            <ShieldCheck className="h-4 w-4" />
            Sole authorized LG agent · South Sudan
          </motion.p>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            {HEADLINE_TOP.map((w, i) => (
              <HeadlineWord key={w} word={w} index={i} />
            ))}
            <br />
            {HEADLINE_ACCENT.map((w, i) => (
              <HeadlineWord key={w} word={w} index={HEADLINE_TOP.length + i} accent />
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft"
          >
            Genuine LG electronics, HP computing and Shell lubricants — imported through official
            channels, backed by real warranties, and installed free in Juba by our own
            technicians.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/shop"
              className="group inline-flex h-12 items-center gap-2 rounded-button bg-brand-deep px-7 text-sm font-bold text-white shadow-punch transition-all hover:brightness-110"
            >
              Shop genuine products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={waGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-button border-2 border-[#25D366] bg-white px-6 text-sm font-bold text-ink transition-colors hover:bg-[#25D366]/10"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp us
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-ink-soft"
          >
            <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-brand-deep" /> LG Electronics</span>
            <span className="flex items-center gap-2"><Laptop className="h-4 w-4 text-brand-deep" /> HP Computing</span>
            <span className="flex items-center gap-2"><Droplets className="h-4 w-4 text-brand-deep" /> Shell Lubricants</span>
            <span className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-brand-deep" /> Laundry & Services</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="pb-8"
        >
          <HeroShowcase products={products} />
        </motion.div>
      </div>
    </section>
  );
}
