import { ServiceCategory } from "./services";

export const categoryGroups: Record<ServiceCategory, { heading: string; slugs: string[] }[]> = {
  hair: [
    { heading: "Haircuts & Styling", slugs: ["womens-haircut-hsr-layout", "blow-dry-hair-styling-hsr"] },
    {
      heading: "Colour",
      slugs: [
        "hair-colour-hsr-layout",
        "root-touch-up-hsr",
        "ammonia-free-hair-colour-hsr",
        "hair-highlights-hsr-layout",
        "creative-hair-colour-bangalore",
      ],
    },
    {
      heading: "Smoothening, Botox & Nanoplastia",
      slugs: ["hair-smoothening-hsr-layout", "hair-straightening-hsr", "hair-botox-hsr-layout", "nanoplastia-hair-treatment-hsr"],
    },
    {
      heading: "Hair Spa & Scalp Rituals",
      slugs: [
        "hair-spa-hsr-layout",
        "deep-conditioning-hair-treatment-hsr",
        "hair-fall-scalp-treatment-hsr",
        "dandruff-scalp-treatment-hsr",
        "luxury-hair-rituals-hsr",
        "head-massage-hsr-layout",
      ],
    },
  ],
  "skin-beauty": [
    {
      heading: "Facials",
      slugs: ["facial-hsr-layout", "hydrating-facial-hsr", "detan-facial-hsr-layout", "premium-facial-hsr", "signature-facial-hsr"],
    },
    {
      heading: "Threading & Waxing",
      slugs: ["threading-hsr-layout", "waxing-hsr-layout", "brazilian-wax-hsr-layout", "full-body-waxing-hsr"],
    },
    {
      heading: "De-Tan & Body Polishing",
      slugs: ["body-detan-hsr-layout", "face-bleach-hsr-layout", "body-polishing-hsr-layout"],
    },
  ],
  nails: [
    { heading: "Manicure & Pedicure", slugs: ["manicure-hsr-layout", "pedicure-hsr-layout", "luxury-manicure-pedicure-hsr"] },
    { heading: "Extensions", slugs: ["gel-nail-extensions-hsr", "acrylic-nail-extensions-hsr"] },
    { heading: "Nail Art & Finishes", slugs: ["gel-nail-polish-hsr", "nail-art-hsr-layout", "french-ombre-chrome-nails-hsr"] },
  ],
  men: [
    { heading: "Haircut & Beard", slugs: ["mens-haircut-hsr-layout", "beard-trim-hsr-layout"] },
    { heading: "Shaving & Colour", slugs: ["premium-shave-hsr", "mens-hair-colour-hsr"] },
    { heading: "Hair Spa & Scalp", slugs: ["mens-hair-spa-hsr", "mens-scalp-treatment-hsr"] },
    { heading: "Facial & Nails", slugs: ["mens-facial-detan-hsr", "mens-manicure-pedicure-hsr"] },
  ],
};
