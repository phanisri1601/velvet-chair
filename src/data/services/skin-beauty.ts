import { ServiceRecord } from "./types";

export const skinBeautyServices: ServiceRecord[] = [
  {
    slug: "facial-hsr-layout",
    category: "skin-beauty",
    name: "Facials",
    searchIntent: "facial salon HSR",
    heroBenefit: "A skin-specific facial chosen for your concerns, not a single fixed routine for every skin type.",
    quickFacts: {
      bestFor: "Regular skin maintenance and a healthy glow",
      duration: "45–75 minutes",
      startingPrice: "From ₹1,800",
      frequency: "Every 3–4 weeks",
      consultationRequired: true,
    },
    summary:
      "Every facial at Velvet Chair starts with a short skin consultation so your therapist selects the right formula for your skin that day — from the Kanpeki tan-cleanup system to Basic, Premium, Signature and Luxury facial tiers. It's a considered treatment rather than a one-size-fits-all routine, finished with a suitable moisturiser and SPF guidance for after you leave.",
    treatmentOptions: [
      { name: "Kanpeki Facial — Tan Cleanup Kouyou (4 steps)", price: "₹1,800" },
      { name: "Basic Facial — Pro Merge 3 / Pro Matte", price: "₹2,200" },
      { name: "Basic Facial — Pro Hydra", price: "₹2,200" },
      { name: "Premium Facial, from", price: "₹2,300" },
      { name: "Signature Facial, from", price: "₹3,000" },
      { name: "Luxury Facial, from", price: "₹3,500" },
    ],
    whatToExpect: {
      before: "A skin assessment covering type, sensitivity and any recent treatments or sun exposure.",
      during: "Cleanse, exfoliation, extraction if needed, mask and facial massage.",
      after: "Toner, moisturiser and SPF application before you leave.",
      aftercare: "Avoid strong actives or sun exposure for 24 hours; SPF is recommended daily regardless.",
    },
    suitableFor: ["Regular skin maintenance", "Dull, tired or congested skin", "A relaxing, considered self-care routine"],
    limitations: ["Active acne, rashes or skin infections should be assessed before any facial treatment."],
    faqs: [
      {
        question: "How often should I get a facial?",
        answer: "Every 3–4 weeks is typical for maintenance, aligning with your skin's natural renewal cycle.",
      },
      {
        question: "Which facial should I choose?",
        answer: "Your therapist will recommend a Basic, Premium, Signature or Luxury facial based on your skin's current condition and what you want to address that visit — see the hydrating, de-tan, premium and signature facial pages for specific formulas.",
      },
      {
        question: "Is a patch test needed before a facial?",
        answer: "For sensitive skin or first-time products, a small patch test is recommended, and your therapist can arrange this in advance.",
      },
    ],
    relatedSlugs: ["hydrating-facial-hsr", "detan-facial-hsr-layout", "signature-facial-hsr"],
  },
  {
    slug: "hydrating-facial-hsr",
    category: "skin-beauty",
    name: "Hydrating Facial",
    searchIntent: "facial for dry skin HSR",
    heroBenefit: "Intensive moisture replenishment for dry, dehydrated or dull-looking skin.",
    heroImage: "/hydrating-facial.jpg",
    quickFacts: {
      bestFor: "Dry, tight or dehydrated skin",
      duration: "60 minutes",
      startingPrice: "₹2,200",
      frequency: "Every 3–4 weeks",
      consultationRequired: false,
    },
    summary:
      "The Pro Hydra facial focuses on replenishing moisture, balancing and restoring the skin's natural moisturisation factor and maintaining hydration levels. It's especially suited to skin that feels tight after air conditioning, travel or seasonal dryness, leaving a visibly plumper, more comfortable complexion.",
    treatmentOptions: [{ name: "Pro Hydra facial", price: "₹2,200" }],
    whatToExpect: {
      before: "A quick check on current dryness level and any sensitivity.",
      during: "Gentle cleanse, hydrating serum, mask and massage.",
      after: "A visibly plumper, dewier complexion.",
      aftercare: "Follow up with a daily moisturiser and SPF; avoid over-cleansing at home for a day or two.",
    },
    suitableFor: ["Dry or dehydrated skin", "Skin feeling tight after travel or AC exposure"],
    faqs: [
      {
        question: "Is this facial suitable for oily skin too?",
        answer: "It can be, if oily skin is also dehydrated underneath — your therapist will confirm the right formula rather than assuming skin type from appearance alone.",
      },
    ],
    relatedSlugs: ["facial-hsr-layout", "premium-facial-hsr", "signature-facial-hsr"],
  },
  {
    slug: "detan-facial-hsr-layout",
    category: "skin-beauty",
    name: "De-Tan Facial",
    searchIntent: "de-tan facial HSR",
    heroBenefit: "Gently lifts surface tan and dullness from sun exposure, restoring a more even facial tone.",
    heroImage: "/de-tan-facial.webp",
    quickFacts: {
      bestFor: "Sun-exposed, tanned or uneven skin tone",
      duration: "60 minutes",
      startingPrice: "From ₹1,800",
      frequency: "Every 3–4 weeks, or before an occasion",
      consultationRequired: false,
    },
    summary:
      "De-tan facial options range from the Kanpeki Tan Cleanup Kouyou — a simple four-step sun-tan neutraliser for all skin types — to the Pro Merge 3 / Pro Matte system, a potent de-tan formula with high-strength AHAs and BHAs for sun-damaged skin. It's a cosmetic brightening treatment rather than a medical one, and results build gradually with regular visits.",
    treatmentOptions: [
      { name: "Tan Cleanup Kouyou (4 steps)", price: "₹1,800" },
      { name: "Pro Merge 3 / Pro Matte (potent de-tan system)", price: "₹2,200" },
    ],
    whatToExpect: {
      before: "A check on recent sun exposure and skin sensitivity.",
      during: "Cleanse, exfoliation, de-tan mask and massage.",
      after: "Visibly brighter, more even-toned skin.",
      aftercare: "Daily SPF is essential to maintain results and prevent tan returning quickly.",
    },
    suitableFor: ["Visible tan lines or unevenness from sun exposure", "Dull skin wanting a brightness boost"],
    faqs: [
      {
        question: "How many sessions before I see a difference?",
        answer: "Many clients notice brightening after one session, with more even results building over 2–3 regular visits.",
      },
      {
        question: "Does de-tanning replace sunscreen?",
        answer: "No — daily SPF is still essential, both to protect skin and to help de-tan results last.",
      },
    ],
    relatedSlugs: ["facial-hsr-layout", "body-detan-hsr-layout", "face-bleach-hsr-layout"],
  },
  {
    slug: "premium-facial-hsr",
    category: "skin-beauty",
    name: "Premium Facials",
    searchIntent: "premium facial Bangalore",
    heroBenefit: "An elevated facial with advanced serums and extended massage for a deeper, longer-lasting glow.",
    quickFacts: {
      bestFor: "Clients wanting a more intensive, results-led facial",
      duration: "75 minutes",
      startingPrice: "From ₹2,300",
      frequency: "Every 4 weeks",
      consultationRequired: true,
    },
    summary:
      "Premium facials use higher-concentration, ingredient-led formulas — Green Coconut for antioxidant, microbiome-friendly hydration; Pomegranate to strengthen the skin barrier; and Raw Mango, rich in Vitamin A and AHAs — for clients wanting a more visible result than a classic facial. Your therapist will select the formula suited to your primary concern during the pre-treatment consultation.",
    treatmentOptions: [
      { name: "Green Coconut", price: "₹2,300" },
      { name: "Pomegranate", price: "₹2,400" },
      { name: "Raw Mango", price: "₹2,600" },
    ],
    whatToExpect: {
      before: "A detailed skin consultation to select the formula suited to your concern.",
      during: "Extended cleanse, exfoliation, targeted serums, mask and massage.",
      after: "A visibly firmer, brighter and more hydrated complexion.",
      aftercare: "Your therapist will share a short-term skincare plan to extend results.",
    },
    suitableFor: ["Clients wanting a deeper treatment than a classic facial", "Occasion preparation"],
    faqs: [
      {
        question: "How is this different from a signature facial?",
        answer: "Premium facials (Green Coconut, Pomegranate, Raw Mango) emphasise hydration and barrier repair; signature facials (Quinoa, Jamaican Sorell) target ageing, sunspots and deeper hydration at a higher price point.",
      },
    ],
    relatedSlugs: ["signature-facial-hsr", "hydrating-facial-hsr", "facial-hsr-layout"],
  },
  {
    slug: "signature-facial-hsr",
    category: "skin-beauty",
    name: "Signature Facials",
    searchIntent: "luxury facial HSR",
    heroBenefit: "Velvet Chair's most complete facial ritual — a full consultation-led sequence from cleanse to finish.",
    quickFacts: {
      bestFor: "A complete, unhurried facial experience or targeting ageing and sunspots",
      duration: "75–90 minutes",
      startingPrice: "From ₹3,000",
      frequency: "Monthly, or ahead of an occasion",
      consultationRequired: true,
    },
    summary:
      "Signature and Luxury facials are Velvet Chair's most complete facial experiences. Quinoa targets ageing and sunspots with a Tri-White Complex; Jamaican Sorell uses plant-based ingredients for firmer, glowing skin. The Luxury tier adds Papaya & Marshmallow, formulated for fragile and sensitive skin, and Ginger & Walnut, an AHA-based exfoliation for radiance. Each is an unhurried ritual combining double cleansing, exfoliation, extraction where needed, and an extended massage.",
    treatmentOptions: [
      { name: "Quinoa (ageing, sunspots)", price: "₹3,000" },
      { name: "Jamaican Sorell (hydrating, firming)", price: "₹3,100" },
      { name: "Papaya & Marshmallow (luxury, sensitive skin)", price: "₹3,500" },
      { name: "Ginger & Walnut (luxury, exfoliating)", price: "₹3,700" },
    ],
    whatToExpect: {
      before: "A thorough skin consultation covering concerns, sensitivities and goals for the session.",
      during: "Double cleanse, exfoliation, extraction if needed, mask, and extended massage.",
      after: "Skin feels deeply cleansed, calm and visibly glowing.",
      aftercare: "A personalised at-home routine recommendation to maintain results.",
    },
    suitableFor: ["Clients wanting the most complete facial experience", "Pre-occasion skin preparation", "Ageing or sunspot concerns"],
    faqs: [
      {
        question: "How far ahead of an event should I book this?",
        answer: "3–5 days ahead is ideal, giving skin time to settle after any extraction before photos or an occasion.",
      },
      {
        question: "What's the difference between the four signature/luxury formulas?",
        answer: "Quinoa and Jamaican Sorell sit at the signature tier for ageing and hydration concerns; Papaya & Marshmallow and Ginger & Walnut are the luxury tier, formulated for sensitive skin and exfoliating radiance respectively.",
      },
    ],
    relatedSlugs: ["premium-facial-hsr", "hydrating-facial-hsr", "detan-facial-hsr-layout"],
  },
  {
    slug: "threading-hsr-layout",
    category: "skin-beauty",
    name: "Threading",
    searchIntent: "eyebrow threading HSR",
    heroBenefit: "Precise, clean shaping for brows and facial hair using traditional cotton-thread technique.",
    quickFacts: {
      bestFor: "Eyebrow shaping and facial hair removal",
      duration: "10–20 minutes",
      startingPrice: "From ₹50",
      frequency: "Every 2–3 weeks",
      consultationRequired: false,
    },
    summary:
      "Threading removes hair at the follicle using twisted cotton thread, giving a precise, clean line that's especially well suited to eyebrow shaping and finer facial hair. It's gentler on sensitive skin than waxing in the facial area, priced per area, and lets your stylist shape brows with fine control, row by row.",
    treatmentOptions: [
      { name: "Eyebrows", price: "₹50" },
      { name: "Upper lip", price: "₹50" },
      { name: "Chin", price: "₹50" },
      { name: "Forehead", price: "₹60" },
      { name: "Cheek", price: "₹60" },
      { name: "Sides", price: "₹80" },
      { name: "Full face", price: "₹300" },
    ],
    whatToExpect: {
      before: "A quick discussion of your preferred brow shape or areas to be threaded.",
      during: "Precise, section-by-section hair removal using thread.",
      after: "A soothing gel to calm the skin.",
      aftercare: "Avoid direct sun and heavy makeup on the area for a few hours.",
    },
    suitableFor: ["Eyebrow shaping and maintenance", "Sensitive skin needing a gentler alternative to waxing"],
    faqs: [
      {
        question: "Does threading hurt more than waxing?",
        answer: "Sensation varies by person, but many find threading similarly quick with less skin irritation, especially around the eyebrows.",
      },
      {
        question: "Is full-face threading better value than individual areas?",
        answer: "If you need eyebrows, upper lip and more done together, full face at ₹300 can work out more convenient than booking several areas separately — ask your therapist to confirm for your needs.",
      },
    ],
    relatedSlugs: ["waxing-hsr-layout", "face-bleach-hsr-layout", "facial-hsr-layout"],
  },
  {
    slug: "waxing-hsr-layout",
    category: "skin-beauty",
    name: "Waxing",
    searchIntent: "waxing salon HSR",
    heroBenefit: "Smooth, hygienic hair removal for arms, legs, underarms and more, in Basic or Premium wax formulas.",
    quickFacts: {
      bestFor: "Regular hair removal maintenance",
      duration: "20–60 minutes depending on area",
      startingPrice: "From ₹300",
      frequency: "Every 3–4 weeks",
      consultationRequired: false,
    },
    summary:
      "Waxing at Velvet Chair is available in two tiers — Basic and Premium wax — across arms, legs, underarms and other areas, applied with attention to hygiene and hair growth direction for a cleaner, longer-lasting result than shaving. Premium waxing uses a gentler, skin-friendlier formula at a modest premium over Basic.",
    treatmentOptions: [
      { name: "Under arms (Basic / Premium)", price: "₹300 / ₹400" },
      { name: "Half arms (Basic / Premium)", price: "₹450 / ₹650" },
      { name: "Full arms (Basic / Premium)", price: "₹650 / ₹800" },
      { name: "Half legs (Basic / Premium)", price: "₹500 / ₹800" },
      { name: "Full legs (Basic / Premium)", price: "₹750 / ₹1,000" },
      { name: "Full back / front (Basic / Premium)", price: "₹650 / ₹800" },
      { name: "Bikini wax (Basic / Premium)", price: "₹2,000 / ₹2,500" },
      { name: "Full body (Basic / Premium)", price: "₹3,500 / ₹4,000" },
    ],
    whatToExpect: {
      before: "A check on skin sensitivity and any recent sun exposure or treatments to the area.",
      during: "Section-by-section wax application and removal, following hair growth direction.",
      after: "A soothing gel or lotion to calm the skin.",
      aftercare: "Avoid direct sun, hot showers and tight clothing on the area for 24 hours.",
    },
    suitableFor: ["Regular hair removal maintenance", "Occasion preparation"],
    limitations: ["Not recommended on sunburnt, broken or recently treated (e.g. peeled) skin."],
    faqs: [
      {
        question: "How long does waxing last compared to shaving?",
        answer: "Waxing typically lasts 3–4 weeks as it removes hair from the root, compared to a few days with shaving.",
      },
      {
        question: "What's the difference between Basic and Premium waxing?",
        answer: "Premium wax uses a gentler formula that's kinder to sensitive skin, at a modest price increase over Basic — your therapist can advise which suits you.",
      },
      {
        question: "Is Brazilian waxing available?",
        answer: "Yes — see our dedicated Brazilian wax page for details on that specific service.",
      },
    ],
    relatedSlugs: ["brazilian-wax-hsr-layout", "full-body-waxing-hsr", "body-detan-hsr-layout"],
  },
  {
    slug: "brazilian-wax-hsr-layout",
    category: "skin-beauty",
    name: "Brazilian Wax",
    searchIntent: "Brazilian wax HSR",
    heroBenefit: "Full intimate-area hair removal performed with strict hygiene protocol and an experienced therapist.",
    quickFacts: {
      bestFor: "Complete intimate-area hair removal",
      duration: "30–45 minutes",
      startingPrice: "From ₹150",
      frequency: "Every 3–4 weeks",
      consultationRequired: true,
    },
    summary:
      "Brazilian waxing is performed by an experienced therapist using single-use applicators and a strict hygiene protocol, priced per area from a full-face option down to individual areas like the chin, side, upper lip or nose. First-time clients are welcome to ask questions in advance — your comfort and privacy are treated as a priority throughout.",
    treatmentOptions: [
      { name: "Full face", price: "₹650" },
      { name: "Under arms", price: "₹400" },
      { name: "Chin", price: "₹200" },
      { name: "Side", price: "₹150" },
      { name: "Upper lip", price: "₹150" },
      { name: "Nose", price: "₹150" },
    ],
    whatToExpect: {
      before: "A private, judgement-free consultation on coverage and any sensitivity.",
      during: "Wax applied and removed in sections, with breaks as needed.",
      after: "A soothing, skin-calming product is applied.",
      aftercare: "Avoid tight clothing, hot showers and exfoliation for 24–48 hours.",
    },
    suitableFor: ["Clients wanting complete intimate-area hair removal", "First-time clients — ask your therapist any questions beforehand"],
    limitations: ["Not performed during certain skin conditions or very late pregnancy without prior discussion."],
    faqs: [
      {
        question: "Is this my first Brazilian wax — what should I know?",
        answer: "Let your therapist know it's your first time; they'll walk you through the process and pacing so you feel comfortable throughout.",
      },
      {
        question: "How should I prepare beforehand?",
        answer: "Hair should be at least a few millimetres long, and avoiding sun exposure or exfoliation on the area for a day prior helps comfort.",
      },
    ],
    relatedSlugs: ["waxing-hsr-layout", "full-body-waxing-hsr"],
  },
  {
    slug: "full-body-waxing-hsr",
    category: "skin-beauty",
    name: "Full-Body Waxing",
    searchIntent: "full-body waxing HSR",
    heroBenefit: "A complete hair-removal session covering arms, legs, underarms and back in one considered appointment.",
    quickFacts: {
      bestFor: "Comprehensive hair removal in a single visit",
      duration: "75–90 minutes",
      startingPrice: "From ₹3,500",
      frequency: "Every 3–4 weeks",
      consultationRequired: false,
    },
    summary:
      "Full-body waxing combines arms, legs, underarms and back into one appointment, in a choice of Basic or Premium wax, saving repeat visits for clients who prefer to handle all their hair removal at once. Your therapist paces the session with breaks between areas.",
    treatmentOptions: [
      { name: "Full body — Basic wax", price: "₹3,500" },
      { name: "Full body — Premium wax", price: "₹4,000" },
    ],
    whatToExpect: {
      before: "A discussion of which areas to include and any sensitivity concerns.",
      during: "Section-by-section waxing across all agreed areas.",
      after: "A full-body soothing lotion application.",
      aftercare: "Avoid sun, hot showers and tight clothing for 24 hours after the session.",
    },
    suitableFor: ["Clients wanting all areas done in one visit", "Occasion or travel preparation"],
    faqs: [
      {
        question: "How long does a full-body waxing session take?",
        answer: "Typically 75–90 minutes depending on the areas included and hair growth.",
      },
    ],
    relatedSlugs: ["waxing-hsr-layout", "brazilian-wax-hsr-layout", "body-polishing-hsr-layout"],
  },
  {
    slug: "body-detan-hsr-layout",
    category: "skin-beauty",
    name: "De-Tan Treatments",
    searchIntent: "body de-tan HSR",
    heroBenefit: "Lifts surface tan from arms, legs and back for a more even, brighter skin tone.",
    quickFacts: {
      bestFor: "Sun-exposed skin on arms, legs or back",
      duration: "45–60 minutes",
      startingPrice: "From ₹350",
      frequency: "Every 3–4 weeks through sunnier months",
      consultationRequired: false,
    },
    summary:
      "Premium Face De-Tan treatments use gentle scrubs and brightening packs to lift surface tan and even out skin tone, priced per area from underarms to full body. It's a cosmetic treatment best maintained with regular sessions and daily SPF, rather than a one-time permanent fix, especially for skin regularly exposed to sun during commutes or outdoor activity.",
    treatmentOptions: [
      { name: "Under arms", price: "₹350" },
      { name: "Face and neck / half arms", price: "₹700 / ₹500" },
      { name: "Feet", price: "₹500" },
      { name: "Full arms", price: "₹700" },
      { name: "Half legs", price: "₹700" },
      { name: "Full legs", price: "₹900" },
      { name: "Back / front", price: "₹850" },
      { name: "Full body", price: "₹3,000" },
    ],
    whatToExpect: {
      before: "A check on tan level and any skin sensitivity.",
      during: "Exfoliating scrub, de-tan pack, and rinse.",
      after: "Visibly brighter, more even-toned skin.",
      aftercare: "Daily SPF is important to protect results.",
    },
    suitableFor: ["Visible tan on arms, legs or back", "Pre-occasion brightening"],
    faqs: [
      {
        question: "How is this different from a de-tan facial?",
        answer: "This treats the body — arms, legs, back and feet — rather than the face, using formulas suited to thicker body skin.",
      },
    ],
    relatedSlugs: ["detan-facial-hsr-layout", "body-polishing-hsr-layout", "full-body-waxing-hsr"],
  },
  {
    slug: "face-bleach-hsr-layout",
    category: "skin-beauty",
    name: "Bleach Services",
    searchIntent: "face bleach HSR",
    heroBenefit: "Lightens visible facial hair and brightens the skin's surface tone for a smoother, even complexion.",
    quickFacts: {
      bestFor: "Softening the appearance of facial hair and dullness",
      duration: "20–30 minutes",
      startingPrice: "From ₹500",
      frequency: "Every 3–4 weeks",
      consultationRequired: true,
    },
    summary:
      "Facial bleach lightens the visible appearance of facial hair and brightens the skin's surface tone, available as a Creme Bleach or a Premium Oxyderm formula (with a Gold upgrade), giving a smoother, more even look without removing hair. A patch test is recommended before your first session, particularly for sensitive skin.",
    treatmentOptions: [
      { name: "Creme bleach — face and neck", price: "₹500" },
      { name: "Creme bleach — feet", price: "₹600" },
      { name: "Premium Oxyderm bleach — face and neck", price: "₹550" },
      { name: "Premium Oxyderm Gold bleach — face and neck", price: "₹700" },
    ],
    whatToExpect: {
      before: "A patch test if this is your first visit, plus a check on any recent sun exposure or treatments.",
      during: "Bleach cream applied and timed carefully, then removed.",
      after: "A cooling gel to soothe the skin.",
      aftercare: "Avoid direct sun for a few hours and skip other active treatments on the same day.",
    },
    suitableFor: ["Softening visible facial hair", "Brightening dull-looking skin"],
    limitations: ["Not recommended on broken, irritated or recently waxed/threaded skin."],
    faqs: [
      {
        question: "Is a patch test required?",
        answer: "Yes, especially for first-time clients or sensitive skin, to check for any reaction before full application.",
      },
      {
        question: "What's the difference between Creme and Premium Oxyderm bleach?",
        answer: "Oxyderm formulas are a step up in formulation, with the Gold variant offering the most refined finish — your therapist can advise which suits your skin.",
      },
    ],
    relatedSlugs: ["threading-hsr-layout", "detan-facial-hsr-layout", "facial-hsr-layout"],
  },
  {
    slug: "body-polishing-hsr-layout",
    category: "skin-beauty",
    name: "Body Polishing",
    searchIntent: "body polishing HSR",
    heroBenefit: "An exfoliating, moisturising full-body ritual for visibly smoother, softer skin.",
    quickFacts: {
      bestFor: "Rough, dull or uneven-textured skin",
      duration: "60–75 minutes",
      startingPrice: "From ₹2,400",
      frequency: "Every 4–6 weeks",
      consultationRequired: false,
    },
    summary:
      "Body polishing combines full-body exfoliation with a nourishing mask or lotion to leave skin visibly smoother and more even in texture, offered across four tiers from Basic to Luxury. It's a popular pre-occasion treatment, often paired with de-tan or waxing, finishing with a hydrating moisturiser so skin feels soft rather than stripped.",
    treatmentOptions: [
      { name: "Basic polishing", price: "₹2,400" },
      { name: "Premium polishing", price: "₹2,900" },
      { name: "Signature polishing", price: "₹4,100" },
      { name: "Luxury polishing", price: "₹5,200" },
    ],
    whatToExpect: {
      before: "A skin check for sensitivity or recent sun exposure.",
      during: "Full-body scrub, mask or wrap, and rinse.",
      after: "A generous moisturiser application to lock in hydration.",
      aftercare: "Avoid vigorous exfoliation for a week and keep skin moisturised daily.",
    },
    suitableFor: ["Rough or uneven skin texture", "Pre-occasion or bridal preparation"],
    faqs: [
      {
        question: "How is body polishing different from de-tan?",
        answer: "Polishing focuses on texture and softness through exfoliation and moisture, while de-tan specifically targets surface tan and tone — they're often combined.",
      },
      {
        question: "What's the difference between the four tiers?",
        answer: "Each tier increases in the ingredients and duration used, from Basic through to Luxury, giving a progressively more indulgent, longer-lasting result.",
      },
    ],
    relatedSlugs: ["body-detan-hsr-layout", "full-body-waxing-hsr", "detan-facial-hsr-layout"],
  },
];
