/**
 * Canonical business facts.
 *
 * Phone, address, PIN and Instagram handle below are taken directly from
 * the salon's own printed materials (public/Bridal_package.pdf,
 * Combo_offer_Final copy.pdf, Monthly_packages.pdf — all three agree).
 * Domain is the one real inconsistency the strategy doc specifically
 * warned about: three of the four source PDFs print "thevelvetchair.in",
 * one (the women's menu) prints "velvetchair.in". `thevelvetchair.in` is
 * used here as the majority/canonical pick — confirm with the salon
 * before launch and set up a redirect from the other. Anything still
 * marked VERIFY has no source document backing it yet.
 */

export const site = {
  name: "The Velvet Chair Salon",
  shortName: "Velvet Chair",
  tagline: "Considered beauty and grooming, tailored to you.",
  domain: "thevelvetchair.in", // 3 of 4 source PDFs agree; one prints "velvetchair.in" — confirm & redirect before launch.
  url: "https://www.thevelvetchair.in",

  phoneDisplay: "+91 80505 46503",
  phoneHref: "tel:+918050546503",
  whatsappNumber: "918050546503",

  address: {
    line1: "No. 13/A, First Floor",
    line2: "19th Main Road, HSR Layout, 3rd Sector",
    city: "Bengaluru",
    state: "Karnataka",
    pin: "560102",
    country: "India",
  },

  hours: [
    { days: "Monday – Saturday", time: "10:00 AM – 8:30 PM" }, // VERIFY: not printed on any source material.
    { days: "Sunday", time: "10:00 AM – 8:00 PM" }, // VERIFY
  ],

  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=No.+13%2FA%2C+19th+Main+Road%2C+HSR+Layout+3rd+Sector%2C+Bengaluru",
  mapsEmbedQuery: "19th Main Road, HSR Layout 3rd Sector, Bengaluru",

  social: {
    instagram: "https://instagram.com/the_velvet_chair_26",
  },

  nearbyAreas: [
    "HSR Layout Sectors 1–7",
    "Haralur Road",
    "Somasundarapalya",
    "Agara",
    "Bellandur",
    "Koramangala",
    "Sarjapur Road",
    "Bommanahalli",
  ],
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
