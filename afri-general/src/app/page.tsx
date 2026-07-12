import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

/**
 * Temporary design-chooser for the preview phase. Once the client picks a
 * direction, that design is promoted to `/` and this page is removed.
 */
export default function DesignChooser() {
  return (
    <div className="design-a flex min-h-dvh flex-col items-center justify-center bg-[#211a14] px-4 py-16 text-white">
      <Image
        src="/brand/afri-logo.png"
        alt="Afri General"
        width={140}
        height={110}
        className="h-24 w-auto rounded-xl bg-white/95 p-3"
        priority
      />
      <h1 className="mt-8 text-center text-3xl font-bold sm:text-4xl">
        Afri General — website preview
      </h1>
      <p className="mt-3 max-w-xl text-center text-white/70">
        {site.tagline} Two design directions, same content and features — explore both and pick
        your favourite.
      </p>

      <div className="mt-12 grid w-full max-w-3xl gap-6 sm:grid-cols-2">
        <Link
          href="/a"
          className="group rounded-2xl border border-white/15 bg-white p-8 text-[#1c1917] transition-transform hover:-translate-y-1"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#c2410c]">Design A</p>
          <h2 className="mt-2 font-serif text-2xl font-bold">Heritage Editorial</h2>
          <p className="mt-2 text-sm text-[#57534e]">
            White-dominant and premium. Serif headlines, calm motion, orange used as a precise
            accent.
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#c2410c]">
            Open Design A <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          href="/b"
          className="group rounded-lg border-2 border-[#23150c] bg-[#ef8236] p-8 text-[#23150c] shadow-[6px_6px_0_0_#000] transition-transform hover:-translate-y-1"
        >
          <p className="text-xs font-bold uppercase tracking-widest">Design B</p>
          <h2 className="mt-2 text-2xl font-black uppercase">Showroom Bold</h2>
          <p className="mt-2 text-sm font-medium">
            Orange-dominant and kinetic. Oversized type, marquee energy, hard edges and high
            contrast.
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold">
            Open Design B <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>

      <p className="mt-10 text-center text-xs text-white/40">
        Preview build · catalogue crawled from afrigeneral.com · payments run in demo mode
      </p>
    </div>
  );
}
