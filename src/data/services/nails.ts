import { ServiceRecord } from "./types";

export const nailsServices: ServiceRecord[] = [
  {
    slug: "manicure-hsr-layout",
    category: "nails",
    name: "Manicure",
    searchIntent: "manicure HSR",
    heroBenefit: "Shaped, cared-for hands with a clean polish or gel finish, done at an unhurried pace.",
    quickFacts: {
      bestFor: "Regular hand and nail maintenance",
      duration: "30–45 minutes",
      startingPrice: "From ₹750",
      frequency: "Every 2–3 weeks",
      consultationRequired: false,
    },
    summary:
      "A Velvet Chair manicure includes nail shaping, cuticle care, a hand massage and polish, offered across four tiers — Basic, Premium, Signature and Luxury — each adding more extensive massage and treatment steps. It's kept unhurried rather than rushed, so hands and cuticles are properly cared for rather than just polished.",
    treatmentOptions: [
      { name: "Basic manicure", price: "₹750" },
      { name: "Premium manicure", price: "₹1,050" },
      { name: "Signature manicure", price: "₹1,500" },
      { name: "Luxury manicure", price: "₹2,000" },
    ],
    whatToExpect: {
      before: "A quick check on nail and cuticle condition.",
      during: "Shaping, cuticle care, hand massage and polish application.",
      after: "Neatly finished nails and softer, more hydrated hands.",
      aftercare: "A cuticle oil recommendation to maintain hydration between visits.",
    },
    suitableFor: ["Regular nail maintenance", "Pre-occasion hand care"],
    faqs: [
      {
        question: "What's the difference between the four manicure tiers?",
        answer: "Each tier from Basic to Luxury adds more extensive exfoliation, massage and treatment time — your technician can recommend the right level for your visit.",
      },
      {
        question: "How long does gel polish last?",
        answer: "Typically 2–3 weeks with proper aftercare, longer than regular polish which usually chips within a week.",
      },
    ],
    relatedSlugs: ["pedicure-hsr-layout", "gel-nail-polish-hsr", "luxury-manicure-pedicure-hsr"],
  },
  {
    slug: "pedicure-hsr-layout",
    category: "nails",
    name: "Pedicure",
    searchIntent: "pedicure HSR",
    heroBenefit: "Foot soak, exfoliation and nail care for softer, well-maintained feet.",
    quickFacts: {
      bestFor: "Regular foot and nail maintenance",
      duration: "40–60 minutes",
      startingPrice: "From ₹850",
      frequency: "Every 3–4 weeks",
      consultationRequired: false,
    },
    summary:
      "A pedicure includes a warm foot soak, nail shaping, cuticle care, callus treatment where needed, and a foot and lower-leg massage before polish, offered across four tiers — Basic, Premium, Signature and Luxury. It's a practical maintenance visit as much as a relaxing one, especially useful given how much walking and closed footwear our feet see through the week.",
    treatmentOptions: [
      { name: "Basic pedicure", price: "₹850" },
      { name: "Premium pedicure", price: "₹1,700" },
      { name: "Signature pedicure", price: "₹2,600" },
      { name: "Luxury pedicure", price: "₹2,900" },
    ],
    whatToExpect: {
      before: "A check on nail, cuticle and heel condition.",
      during: "Soak, exfoliation, nail and cuticle care, massage and polish.",
      after: "Smoother, refreshed feet and neatly finished nails.",
      aftercare: "A foot cream recommendation to maintain softness between visits.",
    },
    suitableFor: ["Regular foot maintenance", "Rough heels or dry skin needing attention"],
    faqs: [
      {
        question: "How often should I get a pedicure?",
        answer: "Every 3–4 weeks is typical, though it can vary with how much walking or closed footwear you wear regularly.",
      },
      {
        question: "What's the difference between the four pedicure tiers?",
        answer: "Higher tiers add more extensive callus treatment, exfoliation and massage time — your technician can recommend the right level for your feet.",
      },
    ],
    relatedSlugs: ["manicure-hsr-layout", "luxury-manicure-pedicure-hsr", "gel-nail-polish-hsr"],
  },
  {
    slug: "luxury-manicure-pedicure-hsr",
    category: "nails",
    name: "Luxury Manicure & Pedicure",
    searchIntent: "luxury pedicure HSR",
    heroBenefit: "An extended hand-and-foot ritual with premium products and a longer massage sequence.",
    quickFacts: {
      bestFor: "A more indulgent, spa-style nail appointment",
      duration: "75–90 minutes",
      startingPrice: "From ₹2,000",
      frequency: "Monthly, or before an occasion",
      consultationRequired: false,
    },
    summary:
      "The luxury tier extends the classic manicure and pedicure with a premium soak, exfoliating scrub, mask and a considerably longer hand-and-foot massage. It's designed for clients who want the full relaxation experience alongside well-maintained nails, and is a popular pre-bridal and pre-occasion booking.",
    treatmentOptions: [
      { name: "Luxury manicure", price: "₹2,000" },
      { name: "Luxury pedicure", price: "₹2,900" },
    ],
    whatToExpect: {
      before: "A consultation on nail shape, polish choice and any areas needing extra attention.",
      during: "Extended soak, scrub, mask, massage, and nail finishing.",
      after: "Deeply relaxed, softened hands and feet with a polished finish.",
      aftercare: "Cuticle oil and foot cream recommendations to extend the result.",
    },
    suitableFor: ["Occasion or bridal preparation", "Anyone wanting a longer, more relaxing nail appointment"],
    faqs: [
      {
        question: "Can this be booked as part of a bridal package?",
        answer: "Yes — luxury manicure and pedicure is included in Velvet Chair's Luxury bridal package tier, and premium versions feature in Premium and Signature tiers.",
      },
    ],
    relatedSlugs: ["manicure-hsr-layout", "pedicure-hsr-layout", "gel-nail-extensions-hsr"],
  },
  {
    slug: "gel-nail-extensions-hsr",
    category: "nails",
    name: "Gel Nail Extensions",
    searchIntent: "gel nail extensions HSR",
    heroBenefit: "Lightweight, natural-flexing nail extensions with a glossy, long-lasting gel finish.",
    quickFacts: {
      bestFor: "Added length with a natural, flexible feel",
      duration: "90–120 minutes",
      startingPrice: "From ₹1,300",
      frequency: "Fill every 2–3 weeks",
      consultationRequired: true,
    },
    summary:
      "Gel extensions build length and shape over your natural nail using a flexible gel system, giving a lighter feel than acrylic with a glossy, chip-resistant finish. A plain set starts at ₹1,300, or choose a combo that bundles the extension with your finish — solid colour, gel polish, monochrome, ombre, French or cat-eye.",
    treatmentOptions: [
      { name: "Gel extensions, full set", price: "₹1,300" },
      { name: "Full tips", price: "₹1,000" },
      { name: "Gel extensions + solid colour", price: "₹2,000" },
      { name: "Gel extensions + gel polish", price: "₹2,500" },
      { name: "Gel extensions + monochrome", price: "₹2,600" },
      { name: "Gel extensions + ombre", price: "₹2,600" },
      { name: "Gel extensions + French", price: "₹2,600" },
      { name: "Gel extensions + cat-eye", price: "₹2,800" },
    ],
    whatToExpect: {
      before: "A consultation on desired length, shape and finish.",
      during: "Nail prep, extension building, shaping and gel top coat.",
      after: "Glossy, evenly shaped extensions ready to wear immediately.",
      aftercare: "Avoid using nails as tools and moisturise cuticles regularly to prevent lifting.",
    },
    suitableFor: ["Clients wanting added length without acrylic's rigidity", "Special occasions and everyday wear"],
    faqs: [
      {
        question: "How long do gel nail extensions last?",
        answer: "With regular fills every 2–3 weeks, a set can be maintained for months, though it's best to let nails rest periodically for natural nail health.",
      },
      {
        question: "Acrylic vs gel — which should I choose?",
        answer: "Gel tends to feel lighter and more flexible with a glossier finish, while acrylic is generally stronger for very long extensions — your technician can advise based on your nail strength and lifestyle.",
      },
    ],
    relatedSlugs: ["acrylic-nail-extensions-hsr", "gel-nail-polish-hsr", "nail-art-hsr-layout"],
  },
  {
    slug: "acrylic-nail-extensions-hsr",
    category: "nails",
    name: "Acrylic Nail Extensions",
    searchIntent: "acrylic nails HSR",
    heroBenefit: "Strong, durable nail extensions well suited to longer lengths and more dramatic shapes.",
    quickFacts: {
      bestFor: "Longer extensions or clients needing extra durability",
      duration: "90–120 minutes",
      startingPrice: "₹1,200",
      frequency: "Fill every 2–3 weeks",
      consultationRequired: true,
    },
    summary:
      "Acrylic extensions use a liquid-and-powder system that hardens into a strong, durable overlay, making it a good option for longer lengths or more dramatic nail shapes. It's a well-established technique your technician can shape precisely, followed by polish or gel colour to finish.",
    treatmentOptions: [{ name: "Acrylic extensions, full set", price: "₹1,200" }],
    whatToExpect: {
      before: "A consultation on length, shape and any nail health considerations.",
      during: "Nail prep, acrylic application and shaping, then colour finish.",
      after: "Strong, precisely shaped extensions ready to wear.",
      aftercare: "Regular fills and gentle handling help avoid lifting or breakage.",
    },
    suitableFor: ["Longer or more dramatic nail shapes", "Clients wanting maximum durability"],
    faqs: [
      {
        question: "Is acrylic bad for natural nails?",
        answer: "Any extension system can weaken natural nails if removed incorrectly or worn without breaks — your technician will guide safe removal and rest periods.",
      },
    ],
    relatedSlugs: ["gel-nail-extensions-hsr", "nail-art-hsr-layout", "french-ombre-chrome-nails-hsr"],
  },
  {
    slug: "gel-nail-polish-hsr",
    category: "nails",
    name: "Gel Polish",
    searchIntent: "gel polish HSR",
    heroBenefit: "A chip-resistant, glossy polish finish that holds colour for weeks, not days.",
    quickFacts: {
      bestFor: "Long-lasting colour on natural nails",
      duration: "30–45 minutes",
      startingPrice: "From ₹900",
      frequency: "Every 2–3 weeks",
      consultationRequired: false,
    },
    summary:
      "Gel polish is cured under UV or LED light for a hard, glossy finish that resists chipping far better than regular polish, typically lasting two to three weeks. A solid colour finish on natural nails starts at ₹900, or book gel polish on hands and toes together for a complete finish.",
    treatmentOptions: [
      { name: "Solid colour, natural nails", price: "₹900" },
      { name: "Gel polish, hands + toes (solid colour)", price: "₹3,200" },
    ],
    whatToExpect: {
      before: "Nail shaping and prep before colour application.",
      during: "Base coat, colour layers and top coat, cured under lamp between steps.",
      after: "A glossy, fully cured finish ready to touch immediately.",
      aftercare: "Have gel polish professionally removed rather than picked off, to protect the natural nail.",
    },
    suitableFor: ["Anyone wanting longer-lasting colour", "Clients not ready for full extensions"],
    faqs: [
      {
        question: "Can I remove gel polish at home?",
        answer: "It's best removed at the salon using proper soak-off technique — peeling gel polish off can damage the natural nail surface.",
      },
    ],
    relatedSlugs: ["manicure-hsr-layout", "gel-nail-extensions-hsr", "nail-art-hsr-layout"],
  },
  {
    slug: "nail-art-hsr-layout",
    category: "nails",
    name: "Nail Art",
    searchIntent: "nail art HSR",
    heroBenefit: "Considered, wearable nail art — from simple accents to detailed hand-painted designs.",
    quickFacts: {
      bestFor: "Adding a personal or occasion-specific detail to your nails",
      duration: "15–60 minutes, added to a manicure or extension service",
      startingPrice: "From ₹50",
      frequency: "As often as you refresh your polish or extensions",
      consultationRequired: false,
    },
    summary:
      "Nail art ranges from simple French, basic, chrome or glitter accents to more detailed marble, 3D and 5D designs, added on top of a manicure, gel polish or extension service. Individual stones, accessories and stamping are priced separately, so you can build a design to your exact budget.",
    treatmentOptions: [
      { name: "French art", price: "₹150" },
      { name: "Basic art", price: "₹150" },
      { name: "Chrome art", price: "₹150" },
      { name: "Glitter", price: "₹150" },
      { name: "Marble art", price: "₹250" },
      { name: "3D art", price: "₹350" },
      { name: "5D art", price: "₹350" },
      { name: "Per stone", price: "₹50" },
      { name: "Accessories", price: "₹100" },
      { name: "Stamping", price: "₹100" },
    ],
    whatToExpect: {
      before: "A quick discussion of design references and complexity.",
      during: "Art applied after your base manicure, gel polish or extension.",
      after: "A sealed, glossy finish to protect the design.",
      aftercare: "Avoid picking at nails and moisturise cuticles to help the design and polish last.",
    },
    suitableFor: ["Occasion nails", "Clients wanting a personal, expressive detail"],
    faqs: [
      {
        question: "Can I bring a reference photo?",
        answer: "Yes, reference photos help your technician plan the design and confirm timing before starting.",
      },
      {
        question: "How is pricing built up for a custom design?",
        answer: "Each element — base art style, stones, accessories or stamping — is priced individually, so more elaborate designs cost more than a single accent nail.",
      },
    ],
    relatedSlugs: ["french-ombre-chrome-nails-hsr", "gel-nail-polish-hsr", "gel-nail-extensions-hsr"],
  },
  {
    slug: "french-ombre-chrome-nails-hsr",
    category: "nails",
    name: "French, Ombre & Chrome Nails",
    searchIntent: "ombre/chrome nails HSR",
    heroBenefit: "Considered finishing techniques — classic French tips, soft ombre fades or a mirror-chrome effect.",
    quickFacts: {
      bestFor: "A polished, on-trend nail finish",
      duration: "45–75 minutes",
      startingPrice: "From ₹1,300",
      frequency: "As part of your regular manicure or extension refresh",
      consultationRequired: false,
    },
    summary:
      "This service covers three popular finishing techniques: classic French tips for a timeless look, ombre for a soft colour fade, and chrome for a reflective, mirror-like finish, plus cat-eye for a shimmering depth effect. Each can be applied on natural nails or bundled with gel extensions at a combined price.",
    treatmentOptions: [
      { name: "French finish, natural nails", price: "₹1,300" },
      { name: "Ombre finish, natural nails", price: "₹1,300" },
      { name: "Chrome finish, natural nails", price: "₹1,300" },
      { name: "Cat-eye finish, natural nails", price: "₹1,500" },
      { name: "Gel extensions + French", price: "₹2,600" },
      { name: "Gel extensions + ombre", price: "₹2,600" },
      { name: "Gel extensions + cat-eye", price: "₹2,800" },
    ],
    whatToExpect: {
      before: "A discussion of your preferred finish and any reference images.",
      during: "Base preparation followed by the chosen technique and a sealing top coat.",
      after: "A polished, camera-ready finish.",
      aftercare: "A glossy top coat refresh every so often helps chrome and ombre stay vibrant.",
    },
    suitableFor: ["Occasion and bridal nails", "Clients wanting a distinctive finish beyond a single block colour"],
    faqs: [
      {
        question: "Can chrome nails be applied over gel extensions?",
        answer: "Yes — see the combined gel-extension-plus-finish pricing above for chrome, French, ombre and cat-eye over extensions.",
      },
    ],
    relatedSlugs: ["nail-art-hsr-layout", "gel-nail-extensions-hsr", "acrylic-nail-extensions-hsr"],
  },
];
