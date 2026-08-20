export type SimpleLink = { label: string; href: string };

export type MegaMenuColumn = {
  label: string;
  href: string;
  items: SimpleLink[];
};

/** "Services" mega-menu — a curated subset per category (not the full ~45
 * service catalogue), each column ending at its category hub. Mirrors
 * Bodycraft's "Our Services" mega-menu pattern. */
export const servicesMegaMenu: MegaMenuColumn[] = [
  {
    label: "Hair",
    href: "/hair",
    items: [
      { label: "Women's Haircuts", href: "/services/womens-haircut-hsr-layout" },
      { label: "Blow-Dry & Styling", href: "/services/blow-dry-hair-styling-hsr" },
      { label: "Hair Colour", href: "/services/hair-colour-hsr-layout" },
      { label: "Highlights", href: "/services/hair-highlights-hsr-layout" },
      { label: "Smoothening", href: "/services/hair-smoothening-hsr-layout" },
      { label: "Hair Botox", href: "/services/hair-botox-hsr-layout" },
      { label: "Nanoplastia", href: "/services/nanoplastia-hair-treatment-hsr" },
      { label: "Hair Spa", href: "/services/hair-spa-hsr-layout" },
    ],
  },
  {
    label: "Skin & Beauty",
    href: "/skin-beauty",
    items: [
      { label: "Facials", href: "/services/facial-hsr-layout" },
      { label: "Hydrating Facial", href: "/services/hydrating-facial-hsr" },
      { label: "De-Tan", href: "/services/detan-facial-hsr-layout" },
      { label: "Threading", href: "/services/threading-hsr-layout" },
      { label: "Waxing", href: "/services/waxing-hsr-layout" },
      { label: "Body Polishing", href: "/services/body-polishing-hsr-layout" },
    ],
  },
  {
    label: "Nails",
    href: "/nails",
    items: [
      { label: "Manicure", href: "/services/manicure-hsr-layout" },
      { label: "Pedicure", href: "/services/pedicure-hsr-layout" },
      { label: "Gel Extensions", href: "/services/gel-nail-extensions-hsr" },
      { label: "Acrylic Extensions", href: "/services/acrylic-nail-extensions-hsr" },
      { label: "Nail Art", href: "/services/nail-art-hsr-layout" },
    ],
  },
  {
    label: "Men",
    href: "/men",
    items: [
      { label: "Men's Haircut", href: "/services/mens-haircut-hsr-layout" },
      { label: "Beard Styling", href: "/services/beard-trim-hsr-layout" },
      { label: "Shaving", href: "/services/premium-shave-hsr" },
      { label: "Men's Hair Colour", href: "/services/mens-hair-colour-hsr" },
      { label: "Men's Hair Spa", href: "/services/mens-hair-spa-hsr" },
      { label: "Men's Grooming Packages", href: "/packages/mens-grooming-packages-hsr" },
    ],
  },
];

export const bridalMenu: SimpleLink[] = [
  { label: "Compare All Packages", href: "/bridal-salon-packages-bangalore" },
  { label: "Premium Package", href: "/bridal/premium-bridal-package" },
  { label: "Signature Package", href: "/bridal/signature-bridal-package" },
  { label: "Luxury Package", href: "/bridal/luxury-bridal-package" },
  { label: "Groom Packages", href: "/bridal/groom-grooming-packages" },
];

export const packagesMenu: SimpleLink[] = [
  { label: "Current Offers", href: "/offers" },
  { label: "Combo Packages", href: "/offers/salon-combo-packages-hsr" },
  { label: "Monthly Memberships", href: "/memberships/monthly-salon-packages-hsr" },
];

/** Primary nav: Services / Bridal / Packages carry dropdowns; Journal is a
 * plain link — this is the "SERVICES BRIDAL PACKAGES JOURNAL" row. */
export const mainNav: { label: string; href: string; menu?: SimpleLink[] | "mega" }[] = [
  { label: "Services", href: "/hair", menu: "mega" },
  { label: "Bridal", href: "/bridal-salon-packages-bangalore", menu: bridalMenu },
  { label: "Packages", href: "/offers", menu: packagesMenu },
  { label: "Journal", href: "/journal" },
];

/** Secondary links shown beside the Book Appointment button. */
export const secondaryNav: SimpleLink[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const bookHref = "/book";
