/** Central place for brand + contact facts. Confirmed by client 2026-07-12. */
export const site = {
  name: "Afri General",
  legalName: "Afri General Company Ltd",
  tagline: "Experience, Original Quality, Every Time.",
  description:
    "Sole authorized LG Electronics agent in South Sudan — also authorized HP agent and Shell lubricants supplier, with technical services and a professional laundry shop in Juba.",
  domain: "afrigeneral.com",
  phoneDisplay: "+211 926 605 084",
  phoneE164: "+211926605084",
  whatsappNumber: "211926605084",
  email: "zheel.amenkuh@afrigeneral.com",
  address: "LG Building, Hai Tijariya Road, Womba Street, Juba, South Sudan",
  addressShort: "LG Building, Hai Tijariya Rd, Juba",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("LG Building, Hai Tijariya Road, Womba Street, Juba, South Sudan"),
  instagram: "https://www.instagram.com/afri_lg_ssd",
  instagramHandle: "@afri_lg_ssd",
  facebook: "https://www.facebook.com/profile.php?id=61572436259793",
  freeDelivery: "FREE delivery and FREE installation in Juba",
} as const;

export const trustPoints = [
  {
    title: "Sole authorized LG agent",
    body: "The only officially appointed LG Electronics agent in South Sudan — every unit is genuine, sealed and traceable.",
  },
  {
    title: "Authorized HP agent",
    body: "Genuine HP laptops, printers and original consumables with manufacturer-backed warranty.",
  },
  {
    title: "Original — never grey market",
    body: "Grey-market imports carry no valid warranty and often fail early. We import directly through official channels.",
  },
  {
    title: "Free delivery & installation",
    body: "Professional delivery and installation in Juba at no extra cost, done by our own trained technicians.",
  },
] as const;
