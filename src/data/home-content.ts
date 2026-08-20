import {
  Scissors,
  Sparkles,
  Gem,
  Brush,
  Palette,
  Droplet,
  Crown,
  MessagesSquare,
  Leaf,
  HeartHandshake,
  Award,
  BadgeCheck,
} from "lucide-react";

export const primaryJourneys = [
  {
    label: "Hair",
    href: "/hair",
    icon: Scissors,
    description: "Precision cuts, dimensional colour, smoothening and scalp rituals.",
  },
  {
    label: "Skin & Beauty",
    href: "/skin-beauty",
    icon: Sparkles,
    description: "Facials, threading, waxing and de-tan treatments.",
  },
  {
    label: "Nails",
    href: "/nails",
    icon: Gem,
    description: "Manicures, pedicures, extensions and nail artistry.",
  },
  {
    label: "Men's Grooming",
    href: "/men",
    icon: Brush,
    description: "Haircuts, beard styling, shaving and grooming packages.",
  },
] as const;

export const signatureTreatments = [
  {
    name: "Precision Haircuts",
    href: "/services/womens-haircut-hsr-layout",
    icon: Scissors,
    description: "A consultation-led cut shaped to your face, texture and routine.",
  },
  {
    name: "Dimensional Hair Colour",
    href: "/services/hair-colour-hsr-layout",
    icon: Palette,
    description: "Global colour, highlights and ammonia-free formulas.",
  },
  {
    name: "Hair Spa & Rituals",
    href: "/services/hair-spa-hsr-layout",
    icon: Droplet,
    description: "Restorative rituals for dry, damaged or stressed hair and scalp.",
  },
  {
    name: "Signature Facials",
    href: "/services/signature-facial-hsr",
    icon: Sparkles,
    description: "Skin-specific facials for hydration, brightening and de-tan.",
  },
  {
    name: "Nail Extensions & Art",
    href: "/services/gel-nail-extensions-hsr",
    icon: Gem,
    description: "Gel and acrylic extensions with considered, wearable nail art.",
  },
  {
    name: "Bridal Preparation",
    href: "/bridal-salon-packages-bangalore",
    icon: Crown,
    description: "Consultation-led planning across hair, skin, nails and glow.",
  },
] as const;

export const experiencePillars = [
  {
    title: "Considered consultations",
    icon: MessagesSquare,
    description: "Every visit begins with a conversation, not a fixed menu.",
  },
  {
    title: "Calm, refined surroundings",
    icon: Leaf,
    description: "An unhurried, elegant space designed around quiet luxury.",
  },
  {
    title: "Attentive hospitality",
    icon: HeartHandshake,
    description: "Personal attention from arrival to your finished look.",
  },
  {
    title: "Premium professional products",
    icon: Award,
    description: "Only trusted, professional-grade brands are used on you.",
  },
  {
    title: "Personalised finishing & aftercare",
    icon: BadgeCheck,
    description: "Clear aftercare guidance so results last well after you leave.",
  },
] as const;

export const offers = [
  {
    title: "New Client Consultation",
    description: "A complimentary consultation with your stylist before any hair or skin service.",
    href: "/offers",
  },
  {
    title: "Weekday Colour & Care",
    description: "Considered savings on colour and hair-spa combinations, Monday to Thursday.",
    href: "/offers",
  },
  {
    title: "Bridal Party Privilege",
    description: "A shared benefit when three or more from the bridal party book together.",
    href: "/offers",
  },
] as const;

export const testimonials = [
  {
    quote:
      "The consultation before my colour appointment made all the difference — nothing felt rushed, and the result was exactly what we discussed.",
    name: "Ananya",
    context: "Hair Colour, HSR Sector 4",
  },
  {
    quote:
      "A genuinely calm space. My pre-wedding facials and waxing were planned out months in advance and every appointment ran on time.",
    name: "Rohit",
    context: "Bridal Preparation",
  },
  {
    quote:
      "Finally a salon near HSR that treats men's grooming seriously — the beard styling and scalp treatment are now a monthly habit.",
    name: "Karthik",
    context: "Men's Grooming",
  },
] as const;

export const journalPreview = [
  {
    title: "Hair Smoothening vs Hair Botox vs Nanoplastia: Which Is Right for You?",
    cluster: "Hair",
    href: "/journal/hair-smoothening-vs-hair-botox-vs-nanoplastia",
  },
  {
    title: "Which Facial Should You Choose for Dry, Dull or Tanned Skin?",
    cluster: "Skin",
    href: "/journal/which-facial-for-dry-dull-tanned-skin",
  },
  {
    title: "A Six-Month Pre-Bridal Beauty Timeline",
    cluster: "Bridal & Occasion",
    href: "/journal/six-month-pre-bridal-beauty-timeline",
  },
] as const;
