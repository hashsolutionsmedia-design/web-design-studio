import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";

export function FooterA() {
  return (
    <footer className="bg-surface-deep text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/brand/afri-logo.png" alt="" width={44} height={35} className="h-9 w-auto rounded bg-white/95 p-1" />
            <span className="font-display text-lg font-bold text-white">Afri General</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            {site.tagline} Sole authorized LG Electronics agent, authorized HP agent and Shell
            lubricants supplier in South Sudan.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-brand hover:text-white">
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-brand hover:text-white">
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-[#25D366] hover:text-white">
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav aria-label="Shop">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/a/shop/refrigerators" className="hover:text-brand">Refrigerators</Link></li>
            <li><Link href="/a/shop/tvs" className="hover:text-brand">TVs</Link></li>
            <li><Link href="/a/shop/laundry" className="hover:text-brand">Washers & Dryers</Link></li>
            <li><Link href="/a/shop/air-conditioners" className="hover:text-brand">Air Conditioners</Link></li>
            <li><Link href="/a/shop/hp-laptops" className="hover:text-brand">HP Laptops</Link></li>
            <li><Link href="/a/shop/shell-lubricants" className="hover:text-brand">Shell Lubricants</Link></li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/a/about" className="hover:text-brand">About Afri General</Link></li>
            <li><Link href="/a/services" className="hover:text-brand">Technical Services</Link></li>
            <li><Link href="/a/laundry" className="hover:text-brand">Laundry Shop</Link></li>
            <li><Link href="/a/contact" className="hover:text-brand">Contact</Link></li>
            <li><Link href="/a/cart" className="hover:text-brand">Cart</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Visit us</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                {site.address}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={`tel:${site.phoneE164}`} className="hover:text-brand">{site.phoneDisplay}</a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-brand">{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-white/50 sm:px-6">
          © {new Date().getFullYear()} {site.legalName}. {site.tagline}
        </p>
      </div>
    </footer>
  );
}
