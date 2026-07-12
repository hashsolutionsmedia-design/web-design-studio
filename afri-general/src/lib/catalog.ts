import catalogJson from "@/content/catalog.json";

export interface CatalogCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  count: number;
  image: string | null;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  sku: string | null;
  price: number | null;
  regularPrice: number | null;
  currency: string;
  shortDescription: string;
  description: string;
  categories: { id: number; name: string; slug: string }[];
  image: string | null;
  gallery: string[];
  inStock: boolean;
  /** true = seeded sample (HP) awaiting the client's real catalog */
  placeholder: boolean;
}

const raw = catalogJson as unknown as {
  categories: CatalogCategory[];
  products: Product[];
};

// The source shop stores some prices as 0 — treat those as "price on request"
// so they can't be added to the cart at $0.
const catalog = {
  categories: raw.categories,
  products: raw.products.map((p) => ({
    ...p,
    price: p.price && p.price > 0 ? p.price : null,
    regularPrice: p.regularPrice && p.regularPrice > 0 ? p.regularPrice : null,
  })),
};

export type DivisionId = "lg" | "hp" | "lubricants";

export interface DisplayGroup {
  id: string;
  name: string;
  /** category slugs that map into this group */
  slugs: string[];
  blurb: string;
}

export interface Division {
  id: DivisionId;
  name: string;
  shortName: string;
  blurb: string;
  groups: DisplayGroup[];
}

/**
 * The source taxonomy has two overlapping trees; we present a curated set of
 * display groups instead. A product lands in the first group (in division
 * order below) whose slug set intersects its category slugs.
 */
export const divisions: Division[] = [
  {
    id: "lubricants",
    name: "Lubricants & Energy",
    shortName: "Lubricants",
    blurb: "Genuine Shell engine oils, gear oils and hydraulic fluids.",
    groups: [
      {
        id: "shell-lubricants",
        name: "Shell Oils & Lubricants",
        slugs: ["shell-engine-oil-and-lubricant", "engine-oil-lubricants", "energy"],
        blurb: "Rimula, Spirax, Tellus and more — sealed and original.",
      },
    ],
  },
  {
    id: "hp",
    name: "HP & IT",
    shortName: "HP & IT",
    blurb: "Genuine HP laptops, printers, monitors and original consumables.",
    groups: [
      { id: "hp-laptops", name: "Laptops", slugs: ["hp-laptops"], blurb: "Pavilion, ProBook, EliteBook and Victus." },
      { id: "hp-printers", name: "Printers", slugs: ["hp-printers"], blurb: "LaserJet, Smart Tank and multifunction printers." },
      { id: "hp-monitors", name: "Monitors", slugs: ["hp-monitors"], blurb: "FHD IPS displays for office and home." },
      { id: "hp-accessories", name: "Accessories & Consumables", slugs: ["hp-accessories", "hp-it"], blurb: "Original toner, ink and accessories." },
    ],
  },
  {
    id: "lg",
    name: "LG Electronics & Appliances",
    shortName: "LG Electronics",
    blurb: "The full genuine LG range — sole authorized agent in South Sudan.",
    groups: [
      {
        id: "refrigerators",
        name: "Refrigerators & Freezers",
        slugs: [
          "fridge-freezer", "refrigerators", "top-freezer-refrigerators", "double-door",
          "single-door-refrigerators", "bottom-freezer-refrigerators", "instaview-door-in-door",
          "side-by-side-refrigerators",
        ],
        blurb: "InstaView, side-by-side, top and bottom freezer — inverter compressors throughout.",
      },
      {
        id: "laundry",
        name: "Washing Machines & Dryers",
        slugs: [
          "washing-machine", "domestic-laundry", "front-load-washers", "front-load-washer-dryers",
          "top-load-washers", "twin-tubs", "commercial-laundry", "commercial-washers",
          "commercial-dryers", "domestic-dryers",
        ],
        blurb: "Domestic and commercial laundry — AI DD, steam and stackable units.",
      },
      {
        id: "tvs",
        name: "TVs",
        slugs: [
          "tvs-tv-audio", "smart-tvs", "led-tvs", "4k-ultra-hd-tvs", "nanocell-tv-tvs-tv-audio",
          "oled-tvs-tvs-tv-audio", "large-screen-tv", "32-inches-tv",
        ],
        blurb: "OLED, NanoCell, 4K UHD and Smart TVs in every size.",
      },
      {
        id: "audio",
        name: "Audio & Home Theatre",
        slugs: [
          "home-theatres", "audio-speakers", "portable-audio", "speakers", "blue-ray-players",
          "dvd-players", "audio-video", "hi-fi-systems", "soundbars", "home-theatre-systems",
          "tv-audio", "tv-home-entertainment",
        ],
        blurb: "XBOOM party speakers, soundbars, hi-fi and home theatre systems.",
      },
      {
        id: "air-conditioners",
        name: "Air Conditioners",
        slugs: ["air-conditioner", "air-conditioners", "high-wall-split", "single-cassette", "single-ductable"],
        blurb: "Dual-inverter split units built for the Juba climate.",
      },
      {
        id: "kitchen",
        name: "Microwaves & Kitchen",
        slugs: [
          "microwaves-toasters", "microwaves", "grill-microwaves", "solo-microwaves",
          "built-in-microwaves", "dishwashers", "quadwash-dishwashers",
        ],
        blurb: "NeoChef microwaves, convection ovens and QuadWash dishwashers.",
      },
      {
        id: "accessories",
        name: "Accessories & Tools",
        slugs: ["accessories", "tools", "uncategorized", "home-appliances", "lg-electronics-appliances"],
        blurb: "Remotes, mounts, stabilizers and workshop tools.",
      },
    ],
  },
];

const groupIndex = new Map<string, { division: Division; group: DisplayGroup }>();
for (const d of divisions) for (const g of d.groups) groupIndex.set(g.id, { division: d, group: g });

export function allProducts(): Product[] {
  return catalog.products;
}

export function productBySlug(slug: string): Product | undefined {
  return catalog.products.find((p) => p.slug === slug);
}

export function groupForProduct(p: Product): { division: Division; group: DisplayGroup } | undefined {
  const slugs = new Set(p.categories.map((c) => c.slug));
  for (const d of divisions) {
    for (const g of d.groups) {
      if (g.slugs.some((s) => slugs.has(s))) return { division: d, group: g };
    }
  }
  return undefined;
}

export function divisionForProduct(p: Product): Division | undefined {
  return groupForProduct(p)?.division;
}

export function getDivision(id: string): Division | undefined {
  return divisions.find((d) => d.id === id);
}

export function getGroup(id: string): { division: Division; group: DisplayGroup } | undefined {
  return groupIndex.get(id);
}

export function productsForDivision(id: DivisionId): Product[] {
  return catalog.products.filter((p) => divisionForProduct(p)?.id === id);
}

export function productsForGroup(groupId: string): Product[] {
  return catalog.products.filter((p) => groupForProduct(p)?.group.id === groupId);
}

/** Curated hero picks: iconic, photogenic, priced items across divisions. */
const FEATURED_SLUGS = [
  "649l-side-by-side-refrigerator-smart-inverter-compressor",
  "410l-top-freezer-refrigerator-inverter-linear-compressor",
  "lg-xboom-xl5s-200w-portable-party-bluetooth-speaker-ipx4-water-resistant-12-hours-of-battery-life",
  "shell-gear-oil-spirax-s2g-90-4l",
];

export function featuredProducts(count = 8): Product[] {
  const picked: Product[] = [];
  const seen = new Set<string>();
  for (const slug of FEATURED_SLUGS) {
    const p = productBySlug(slug);
    if (p && p.image) {
      picked.push(p);
      seen.add(p.slug);
    }
  }
  // fill with priced, imaged products spread across LG groups
  for (const d of divisions) {
    for (const g of d.groups) {
      if (picked.length >= count) break;
      const candidate = productsForGroup(g.id).find(
        (p) => !seen.has(p.slug) && p.image && p.price && !p.placeholder,
      );
      if (candidate) {
        picked.push(candidate);
        seen.add(candidate.slug);
      }
    }
  }
  return picked.slice(0, count);
}

export function relatedProducts(p: Product, count = 4): Product[] {
  const hit = groupForProduct(p);
  if (!hit) return [];
  return productsForGroup(hit.group.id)
    .filter((x) => x.slug !== p.slug && x.image)
    .slice(0, count);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return catalog.products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      (p.sku ?? "").toLowerCase().includes(q) ||
      p.categories.some((c) => c.name.toLowerCase().includes(q)),
  );
}
