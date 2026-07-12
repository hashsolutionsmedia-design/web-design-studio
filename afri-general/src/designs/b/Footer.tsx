import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Marquee } from "@/components/Marquee";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";

export function FooterB() {
  return (
    <footer className="border-t-2 border-line bg-brand pb-16 text-ink md:pb-0">
      <div className="border-b-2 border-line bg-surface-deep py-3 text-cream">
        <Marquee fast>
          {[site.tagline.replace(/\.$/, ""), "100% original", "Authorized agent"].map((t) => (
            <span key={t} className="mx-6 inline-flex items-center gap-6 font-display text-sm uppercase tracking-[0.15em]">
              {t} <span className="text-brand">◆</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="font-display text-[16vw] leading-none tracking-tight text-ink/90 lg:text-[10rem]">
          AFRI
        </p>

        <div className="mt-8 grid gap-10 border-t-2 border-line pt-10 md:grid-cols-3">
          <div>
            <h3 className="font-display text-sm uppercase tracking-widest">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm font-bold">
              {[
                ["Refrigerators", "/b/shop/refrigerators"],
                ["TVs", "/b/shop/tvs"],
                ["Washers & Dryers", "/b/shop/laundry"],
                ["Air Conditioners", "/b/shop/air-conditioners"],
                ["HP Laptops", "/b/shop/hp-laptops"],
                ["Shell Lubricants", "/b/shop/shell-lubricants"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="group inline-flex items-center gap-1 hover:underline">
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-sm uppercase tracking-widest">Company</h3>
            <ul className="mt-4 space-y-2 text-sm font-bold">
              {[
                ["About", "/b/about"],
                ["Technical Services", "/b/services"],
                ["Laundry Shop", "/b/laundry"],
                ["Contact", "/b/contact"],
                ["Cart", "/b/cart"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="group inline-flex items-center gap-1 hover:underline">
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-sm uppercase tracking-widest">Find us</h3>
            <p className="mt-4 flex items-start gap-2 text-sm font-bold">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {site.address}
              </a>
            </p>
            <p className="mt-3 text-sm font-bold">
              <a href={`tel:${site.phoneE164}`} className="hover:underline">{site.phoneDisplay}</a>
            </p>
            <p className="mt-1 text-sm font-bold">
              <a href={`mailto:${site.email}`} className="break-all hover:underline">{site.email}</a>
            </p>
            <div className="mt-5 flex gap-3">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="grid h-11 w-11 place-items-center border-2 border-line bg-cream transition-colors hover:bg-ink hover:text-cream">
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className="grid h-11 w-11 place-items-center border-2 border-line bg-cream transition-colors hover:bg-ink hover:text-cream">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center border-2 border-line bg-cream transition-colors hover:bg-[#25D366] hover:text-white">
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t-2 border-line pt-5 text-xs font-bold uppercase tracking-wider">
          © {new Date().getFullYear()} {site.legalName} — {site.tagline}
        </p>
      </div>
    </footer>
  );
}
