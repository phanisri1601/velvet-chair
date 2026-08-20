/**
 * Sourced directly from public/Combo_offer_Final copy.pdf and
 * public/Monthly_packages.pdf — the salon's own printed flyers.
 */

export const comboPackages = [
  {
    name: "Grooming",
    audience: "Men",
    price: "₹899",
    includes: ["Hair Cut", "Beard Trim", "Cleanup", "Gold Mask"],
  },
  {
    name: "Relax & Revive",
    audience: "Men",
    price: "₹1,799",
    includes: ["Hair Spa", "Pedicure"],
  },
  {
    name: "Relax & Recharge",
    audience: "Men",
    price: "₹1,199",
    includes: ["Head Massage", "Feet Massage"],
  },
  {
    name: "Signature Colour Service",
    audience: "Men",
    price: "₹2,999",
    includes: ["Hair Colour", "Pedicure", "Colour Look Treatment"],
  },
  {
    name: "Glow & Pamper",
    audience: "Men",
    price: "₹3,999",
    includes: ["Facial", "Classic Pedicure", "D-Tan"],
  },
  {
    name: "Radiant Skin Essentials",
    audience: "Men",
    price: "₹5,999",
    includes: ["Body Polish", "Body D-Tan"],
  },
  {
    name: "Style & Shine",
    audience: "Women",
    price: "₹1,599",
    includes: ["Haircut", "4 Highlights"],
  },
  {
    name: "Complete Waxing Care",
    audience: "Women",
    price: "₹999",
    includes: ["Full Arms", "Full Legs", "Under Arms"],
  },
  {
    name: "Radiance Care Package",
    audience: "Women",
    price: "₹2,499",
    includes: ["Bleach", "Facial", "Hand Wax", "Under Arms", "Eyebrow"],
  },
  {
    name: "Ultimate Salon Experience",
    audience: "Women",
    price: "₹4,299",
    includes: ["Facial", "Threading", "Hair Cut", "Pedicure", "Half Leg / Arms Waxing"],
  },
  {
    name: "Fresh Face Glow",
    audience: "Women",
    price: "₹699",
    includes: ["Eyebrow", "Upper Lip", "Face D-Tan"],
  },
  {
    name: "Radiance Body Rituals",
    audience: "Women",
    price: "₹5,999",
    includes: ["Body Polish", "Body D-Tan"],
  },
  {
    name: "Fresh Cut & Deep Care",
    audience: "Women",
    price: "₹1,999",
    includes: ["Hair Cut", "Deep Conditioning"],
  },
] as const;

export const membershipTiers = [
  { pay: "₹5,000 – ₹6,500", validity: "4 months" },
  { pay: "₹10,000 – ₹13,000", validity: "6 months" },
  { pay: "₹25,000 – ₹34,000", validity: "9 months" },
  { pay: "₹50,000 – ₹70,000", validity: "12 months" },
  { pay: "₹1,00,000 – ₹1,50,000", validity: "12 months" },
] as const;

export const membershipTerms =
  "Prices apply only to services; products are excluded and not combined with services. Taxes will be applicable.";
