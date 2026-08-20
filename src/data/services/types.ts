export type ServiceCategory = "hair" | "skin-beauty" | "nails" | "men";

export type QuickFacts = {
  bestFor: string;
  duration: string;
  /** Deliberately non-numeric unless the doc's source material verified a
   * figure (only the bridal tiers did) — see README "Verify before launch". */
  startingPrice: string;
  frequency: string;
  consultationRequired: boolean;
};

export type TreatmentOption = {
  name: string;
  duration?: string;
  price: string;
};

export type FAQ = { question: string; answer: string };

export type ServiceRecord = {
  slug: string;
  category: ServiceCategory;
  name: string;
  searchIntent: string;
  heroBenefit: string;
  /** Path under /public to a real photo for this service, where available. */
  heroImage?: string;
  quickFacts: QuickFacts;
  summary: string;
  treatmentOptions: TreatmentOption[];
  whatToExpect: { before: string; during: string; after: string; aftercare: string };
  suitableFor: string[];
  limitations?: string[];
  faqs: FAQ[];
  relatedSlugs: string[];
};

export const categoryMeta: Record<
  ServiceCategory,
  { label: string; href: string; description: string }
> = {
  hair: {
    label: "Hair",
    href: "/hair",
    description: "Precision cuts, dimensional colour, texture treatments and scalp rituals.",
  },
  "skin-beauty": {
    label: "Skin & Beauty",
    href: "/skin-beauty",
    description: "Facials, threading, waxing and de-tan treatments for every skin type.",
  },
  nails: {
    label: "Nails",
    href: "/nails",
    description: "Manicures, pedicures, extensions and considered nail artistry.",
  },
  men: {
    label: "Men",
    href: "/men",
    description: "Grooming built for professionals who expect more than a barbershop.",
  },
};
