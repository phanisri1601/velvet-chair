/**
 * Sourced directly from public/Bridal_package.pdf (the salon's own printed
 * flyer) — each tier's inclusions are listed exactly as printed, in order.
 */

export type BridalTierDetail = {
  slug: string;
  name: string;
  price: string;
  summary: string;
  bestFor: string;
  inclusions: string[];
};

export const bridalTierDetails: BridalTierDetail[] = [
  {
    slug: "premium-bridal-package",
    name: "Premium",
    price: "₹10,000",
    bestFor: "Brides wanting core hair, skin and nail preparation without a longer multi-session plan",
    summary:
      "The Premium bridal package covers wedding-day essentials — hair, waxing, threading, nails and a basic facial — for brides who want considered, unhurried preparation. Well suited to smaller or more intimate ceremonies.",
    inclusions: [
      "Advance Hair Cut",
      "Nourish Hair Spa",
      "Premium Manicure",
      "Premium Pedicure",
      "Premium Full Body Waxing",
      "Threading (Eyebrows, Upper Lip & Forehead)",
      "Premium Face De-Tan",
      "Basic Facial",
    ],
  },
  {
    slug: "signature-bridal-package",
    name: "Signature",
    price: "₹15,000",
    bestFor: "Brides wanting a fuller pre-wedding preparation timeline",
    summary:
      "The Signature package upgrades the facial to a Pro Hydra treatment and adds full-body polishing to the Premium tier's hair, nail and waxing preparation — Velvet Chair's most-chosen bridal tier for full-day wedding functions.",
    inclusions: [
      "Advance Hair Cut",
      "Nourish Hair Spa",
      "Premium Manicure",
      "Premium Pedicure",
      "Premium Full Body Waxing",
      "Threading (Eyebrows, Upper Lip & Forehead)",
      "Full Body Polishing",
      "Pro Hydra Facial",
    ],
  },
  {
    slug: "luxury-bridal-package",
    name: "Luxury",
    price: "₹20,000",
    bestFor: "Brides wanting the most comprehensive, top-tier preparation across every service",
    summary:
      "The Luxury package upgrades hair spa, manicure and pedicure to their luxury formulations and finishes with a de-tan and luxury facial sitting — the most complete bridal preparation Velvet Chair offers.",
    inclusions: [
      "Advance Hair Cut",
      "Luxury Hair Spa / Hair Ritual",
      "Luxury Manicure",
      "Luxury Pedicure",
      "Premium Full Body Waxing",
      "Threading (Eyebrows, Upper Lip & Forehead)",
      "Full Body Polishing",
      "Detan With Luxury Facial (Sitting)",
    ],
  },
];

export const bridalConsultation =
  "Every package includes a complimentary consultation with a personalised bridal skin and hair analysis, covering hair, skin, waxing, nails, pedicure and spa.";

export const groomPackage = {
  name: "Groom & Couple Grooming",
  summary:
    "Groom packages combine a haircut, beard styling and shaping, a facial and de-tan, and manicure/pedicure into one considered pre-wedding grooming plan. Couples can also book joint consultation sessions to plan hair and grooming around the same event timeline.",
  highlights: [
    "Haircut and beard styling",
    "Facial and de-tan",
    "Manicure and pedicure",
    "Optional joint consultation for couples",
  ],
};
