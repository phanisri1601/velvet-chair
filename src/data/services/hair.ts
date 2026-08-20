import { ServiceRecord } from "./types";

export const hairServices: ServiceRecord[] = [
  {
    slug: "womens-haircut-hsr-layout",
    category: "hair",
    name: "Women's Haircuts",
    searchIntent: "women's haircut in HSR Layout",
    heroBenefit: "A precision cut shaped around your face, texture and how you actually style your hair.",
    quickFacts: {
      bestFor: "Anyone due a fresh shape, length change or first visit",
      duration: "45–75 minutes",
      startingPrice: "From ₹750",
      frequency: "Every 6–10 weeks",
      consultationRequired: true,
    },
    summary:
      "A Velvet Chair haircut starts with a short consultation, not a fixed style card. Your stylist looks at your face shape, hair texture, growth pattern and daily routine before cutting, so the result is wearable well beyond your appointment. Whether you want a bold change or a considered trim to maintain shape, the same precision-cutting approach applies. Blow-dry styling is included so you leave with a finished look, not just a cut.",
    treatmentOptions: [
      { name: "Basic haircut", price: "₹750" },
      { name: "Stylist cut", price: "₹900" },
      { name: "Senior stylist", price: "₹1,300" },
      { name: "Change of style", price: "₹1,500" },
      { name: "Kids haircut", price: "₹500" },
    ],
    whatToExpect: {
      before: "A brief consultation covering face shape, texture, past colour history and how much time you spend styling at home.",
      during: "Hair is cut dry or wet depending on texture, with regular check-ins on length and shape.",
      after: "A wash and blow-dry finish so you can see the cut fall as it will day to day.",
      aftercare: "Guidance on the right brush, heat tools and home products for your specific texture.",
    },
    suitableFor: ["First-time visitors wanting a considered opinion", "Regular trims to maintain a set shape", "Growing out or transitioning a style"],
    faqs: [
      {
        question: "Do I need to bring reference photos?",
        answer: "They help, but aren't required. Your stylist will discuss what's realistic for your hair's texture and density before cutting.",
      },
      {
        question: "How is pricing decided for a haircut?",
        answer: "Basic, stylist and senior-stylist cuts are priced by experience level and complexity; your stylist will confirm which is right for you at consultation.",
      },
      {
        question: "Can I get a cut and colour in the same visit?",
        answer: "Yes — colour is usually done first, and your stylist can plan a combined appointment when you book.",
      },
      {
        question: "How often should I get a trim?",
        answer: "Most clients return every 6–10 weeks to maintain shape, though this varies with hair growth rate and style.",
      },
    ],
    relatedSlugs: ["blow-dry-hair-styling-hsr", "hair-colour-hsr-layout", "hair-spa-hsr-layout"],
  },
  {
    slug: "blow-dry-hair-styling-hsr",
    category: "hair",
    name: "Blow-Dry & Styling",
    searchIntent: "blow dry salon HSR",
    heroBenefit: "Salon-finished volume, smoothness or curl for a day out, an occasion, or simply because you want it.",
    heroImage: "/blow-dry.webp",
    quickFacts: {
      bestFor: "Events, workdays or a mid-week refresh",
      duration: "30–60 minutes",
      startingPrice: "From ₹550",
      frequency: "As needed",
      consultationRequired: false,
    },
    summary:
      "A blow-dry at Velvet Chair is shaped to how you want to wear your hair that day — sleek and smooth, voluminous at the root, or softly curled. Pricing is set by length (Small/Medium/Large) and finish, from a quick blast-dry to full ironing or tong-set curls. Stylists use heat-protecting products and a finishing serum so hair looks polished without feeling coated.",
    treatmentOptions: [
      { name: "Hair wash & blast dry", duration: "S / M / L", price: "₹550 / ₹650 / ₹750" },
      { name: "Hair wash & blow dry", duration: "S / M / L", price: "₹750 / ₹850 / ₹950" },
      { name: "Ironing", duration: "S / M / L", price: "₹900 / ₹1,000 / ₹1,100" },
      { name: "Tongs setting", duration: "S / M / L", price: "₹1,000 / ₹1,200 / ₹1,400" },
    ],
    whatToExpect: {
      before: "A quick chat about the finish you want and how long it needs to last.",
      during: "Wash, heat-protectant application, and blow-dry styling with a round brush or diffuser.",
      after: "A finishing serum or light hold spray depending on the look.",
      aftercare: "Use a silk or satin pillowcase and a light dry shampoo to extend the style overnight.",
    },
    suitableFor: ["Special occasions and events", "Client meetings or interviews", "A styling refresh between cuts"],
    faqs: [
      {
        question: "How long does a blow-dry last?",
        answer: "Typically 2–4 days depending on hair type, humidity and how often you wash your hair.",
      },
      {
        question: "Can you style curly hair straight and back again later?",
        answer: "Yes, though very tightly curled or previously chemically treated hair is assessed first to protect its condition.",
      },
      {
        question: "Why does pricing vary by S/M/L?",
        answer: "Longer, denser hair takes more product and time to style, so pricing is set by length rather than a single flat rate.",
      },
    ],
    relatedSlugs: ["womens-haircut-hsr-layout", "hair-spa-hsr-layout", "luxury-hair-rituals-hsr"],
  },
  {
    slug: "hair-colour-hsr-layout",
    category: "hair",
    name: "Hair Colour",
    searchIntent: "hair colour salon HSR",
    heroBenefit: "Personalised global colour, highlights and root touch-ups formulated for your hair's condition.",
    heroImage: "/ammonia-free-hair-colour.jpeg",
    quickFacts: {
      bestFor: "Full colour change, grey coverage or brightening",
      duration: "90–180 minutes",
      startingPrice: "From ₹1,600",
      frequency: "Every 4–8 weeks for roots; 3–4 months for full colour",
      consultationRequired: true,
    },
    summary:
      "Hair colour at Velvet Chair begins with an honest look at your current colour history, hair condition and the upkeep you're realistically willing to do. From there your stylist recommends global colour, highlights or a root touch-up — including ammonia-free formulas for sensitive scalps. Global services are priced by length (Small/Medium/Large) since longer, denser hair needs more product and time.",
    treatmentOptions: [
      { name: "Root touch", price: "₹1,600" },
      { name: "Ammonia-free root touch", price: "₹1,800" },
      { name: "Global colour", duration: "S / M / L", price: "₹5,499 / ₹6,499 / ₹7,499" },
      { name: "Global highlights", duration: "S / M / L", price: "₹4,699 / ₹5,699 / ₹6,599" },
      { name: "Global ammonia-free colour", duration: "S / M / L", price: "₹5,999 / ₹6,999 / ₹7,999" },
    ],
    whatToExpect: {
      before: "Consultation on your colour history, grey percentage, and a patch test where required.",
      during: "Sectioned application, processing time, and a toning step if needed for the right finish.",
      after: "A colour-safe wash and blow-dry so you see the true finished tone.",
      aftercare: "Sulphate-free shampoo recommendations and a suggested touch-up schedule.",
    },
    suitableFor: ["First-time colour clients", "Grey coverage", "Clients wanting a lower-maintenance grow-out"],
    limitations: ["Chemically treated or previously bleached hair may need a condition assessment before colour."],
    faqs: [
      {
        question: "How long does global hair colour take?",
        answer: "Typically 2–2.5 hours including application, processing and a finishing blow-dry, depending on hair length and density.",
      },
      {
        question: "Is ammonia-free hair colour better for sensitive scalps?",
        answer: "It's generally gentler and lower-odour, which suits sensitive scalps well, though your stylist will confirm the right formula for your hair and any past reactions.",
      },
      {
        question: "Will colour damage my hair?",
        answer: "Any chemical colour changes hair structure to some degree; your stylist will recommend bonding treatments or hair spa alongside colour to manage condition.",
      },
      {
        question: "How much does hair colour cost in HSR Layout?",
        answer: "Global colour starts at ₹5,499 for short hair and increases with length and density; root touch-ups start at ₹1,600. Your stylist confirms the exact price at consultation.",
      },
    ],
    relatedSlugs: ["root-touch-up-hsr", "hair-highlights-hsr-layout", "ammonia-free-hair-colour-hsr"],
  },
  {
    slug: "root-touch-up-hsr",
    category: "hair",
    name: "Root Touch-Up",
    searchIntent: "root touch-up near me",
    heroBenefit: "A fast, seamless colour match at the root so regrowth stays invisible between full colour sessions.",
    heroImage: "/root-touch-up.jpg",
    quickFacts: {
      bestFor: "Maintaining an existing colour between full sessions",
      duration: "60–90 minutes",
      startingPrice: "From ₹1,600",
      frequency: "Every 4–6 weeks",
      consultationRequired: false,
    },
    summary:
      "A root touch-up targets only new growth, matching your existing colour so there's no visible line where old and new colour meet. It's the most efficient way to keep grey coverage or a colour change looking fresh without redoing your full length. Most clients book this on a recurring 4–6 week schedule alongside their usual haircut or blow-dry.",
    treatmentOptions: [
      { name: "Root touch", price: "₹1,600" },
      { name: "Ammonia-free root touch", price: "₹1,800" },
    ],
    whatToExpect: {
      before: "A quick colour match against your current length to confirm formula.",
      during: "Precise root application, avoiding overlap onto previously coloured lengths.",
      after: "Rinse, tone if required, and blow-dry finish.",
      aftercare: "Colour-safe shampoo and spacing washes out a little to help the colour settle.",
    },
    suitableFor: ["Clients with an established colour on file", "Grey coverage maintenance"],
    faqs: [
      {
        question: "How is a root touch-up different from full colour?",
        answer: "It only treats new regrowth at the root rather than reapplying colour along the full length, which is faster and gentler on already-coloured hair.",
      },
      {
        question: "Can I combine this with a haircut?",
        answer: "Yes, this is one of the most common combined appointments — colour is typically done before the cut.",
      },
    ],
    relatedSlugs: ["hair-colour-hsr-layout", "hair-highlights-hsr-layout", "ammonia-free-hair-colour-hsr"],
  },
  {
    slug: "ammonia-free-hair-colour-hsr",
    category: "hair",
    name: "Ammonia-Free Hair Colour",
    searchIntent: "ammonia-free colour Bangalore",
    heroBenefit: "A gentler colour formula for sensitive scalps, with less odour and a softer processing experience.",
    heroImage: "/ammonia-free-hair-colour.jpeg",
    quickFacts: {
      bestFor: "Sensitive scalps or clients who dislike traditional colour odour",
      duration: "90–150 minutes",
      startingPrice: "From ₹1,800",
      frequency: "Every 4–8 weeks for roots",
      consultationRequired: true,
    },
    summary:
      "Ammonia-free colour uses a gentler alkalising agent in place of traditional ammonia, resulting in a milder scent and a more comfortable process for sensitive scalps. It's available as a root touch-up or full global colour, priced by length for global services, and your stylist will confirm expected grey-coverage and longevity for your specific hair before starting.",
    treatmentOptions: [
      { name: "Ammonia-free root touch", price: "₹1,800" },
      { name: "Global ammonia-free colour", duration: "S / M / L", price: "₹5,999 / ₹6,999 / ₹7,999" },
    ],
    whatToExpect: {
      before: "A patch test and discussion of any past scalp sensitivity or reactions.",
      during: "Application using a lower-odour, gentler formula, with standard processing time.",
      after: "Rinse and colour-safe wash, followed by a blow-dry finish.",
      aftercare: "Sulphate-free aftercare to support colour longevity.",
    },
    suitableFor: ["Sensitive or reactive scalps", "Clients sensitive to strong chemical odours", "Pregnant or breastfeeding clients seeking a gentler option, with medical guidance"],
    faqs: [
      {
        question: "Is ammonia-free colour as long-lasting as regular colour?",
        answer: "It generally performs well for tone and shine, though very stubborn grey coverage may need more frequent touch-ups — your stylist will set expectations up front.",
      },
      {
        question: "Does ammonia-free mean completely chemical-free?",
        answer: "No — it still contains colour pigments and a gentler alkalising agent, but omits ammonia specifically, which reduces odour and scalp irritation for many clients.",
      },
    ],
    relatedSlugs: ["hair-colour-hsr-layout", "root-touch-up-hsr", "hair-fall-scalp-treatment-hsr"],
  },
  {
    slug: "hair-highlights-hsr-layout",
    category: "hair",
    name: "Hair Highlights",
    searchIntent: "hair highlights HSR",
    heroBenefit: "Dimensional, face-framing highlights that add depth without committing to a full colour change.",
    quickFacts: {
      bestFor: "Adding dimension or brightening natural colour",
      duration: "120–180 minutes",
      startingPrice: "From ₹600",
      frequency: "Every 3–4 months, with toner refreshes in between",
      consultationRequired: true,
    },
    summary:
      "Highlights add lightness and movement to your natural or coloured base using foils, priced either per highlight for a few face-framing pieces or as a full-head global service by length. It's a lower-commitment way to brighten your look than a full colour change, and grows out more softly. Your stylist will map placement around your face shape and part before applying any lightener.",
    treatmentOptions: [
      { name: "Per highlight", price: "₹600" },
      { name: "Global highlights", duration: "S / M / L", price: "₹4,699 / ₹5,699 / ₹6,599" },
    ],
    whatToExpect: {
      before: "Discussion of desired brightness, placement and how low-maintenance you want the grow-out to be.",
      during: "Sectioning, foil application, processing, and toning.",
      after: "Rinse, toner if needed, and blow-dry to reveal the finished dimension.",
      aftercare: "Purple or toning shampoo where relevant, and a suggested refresh interval.",
    },
    suitableFor: ["Clients wanting dimension without a full colour change", "Softening a grow-out line", "Brightening naturally dark hair"],
    faqs: [
      {
        question: "What's the difference between per-highlight and global highlights pricing?",
        answer: "Per-highlight pricing suits a few face-framing pieces, while global highlights cover the full head and are priced by hair length instead.",
      },
      {
        question: "Will highlights damage my hair?",
        answer: "Lightening does affect hair structure; your stylist will assess your hair's condition and may recommend a bonding treatment alongside the service.",
      },
    ],
    relatedSlugs: ["hair-colour-hsr-layout", "creative-hair-colour-bangalore", "deep-conditioning-hair-treatment-hsr"],
  },
  {
    slug: "creative-hair-colour-bangalore",
    category: "hair",
    name: "Creative / Fashion Colour",
    searchIntent: "fashion hair colour Bangalore",
    heroBenefit: "Bold, statement colour — from vivid tones to graphic placement — planned around your hair's history.",
    quickFacts: {
      bestFor: "Clients wanting a distinctive, non-traditional colour result",
      duration: "150–240 minutes, sometimes across two visits",
      startingPrice: "From ₹8,000",
      frequency: "Refreshed every 6–10 weeks depending on vibrancy",
      consultationRequired: true,
    },
    summary:
      "Fashion colour covers vivid or fantasy tones, graphic colour blocking and creative placement for clients wanting to make a clear statement. Because these results often require lightening first, your stylist will assess hair condition honestly and may recommend spreading the process across more than one visit to protect hair integrity, rather than rushing a result that compromises condition.",
    treatmentOptions: [{ name: "Creativity colour", price: "From ₹8,000*" }],
    whatToExpect: {
      before: "An honest consultation on achievable results given your current hair condition and colour history.",
      during: "Lightening (if required), followed by creative colour application in your chosen tones.",
      after: "Rinse, colour-lock treatment and styling to show the finished placement.",
      aftercare: "Colour-safe, sulphate-free products and guidance on wash frequency to preserve vibrancy.",
    },
    suitableFor: ["Clients comfortable with a bold, visible change", "Those willing to commit to vivid-colour aftercare"],
    limitations: ["Very damaged or previously over-processed hair may need conditioning treatments before creative colour can proceed safely.", "*Final price depends on hair length, density and design complexity, confirmed at consultation."],
    faqs: [
      {
        question: "Can any hair colour or condition go straight to fashion colour?",
        answer: "Not always — dark or previously coloured hair often needs lightening first, and your stylist will advise if this needs a separate visit to protect hair health.",
      },
      {
        question: "How do I make vivid colour last longer?",
        answer: "Wash less frequently with cool water, use colour-safe sulphate-free products, and avoid prolonged direct sun exposure.",
      },
    ],
    relatedSlugs: ["hair-highlights-hsr-layout", "hair-colour-hsr-layout", "deep-conditioning-hair-treatment-hsr"],
  },
  {
    slug: "hair-smoothening-hsr-layout",
    category: "hair",
    name: "Hair Smoothening",
    searchIntent: "hair smoothening HSR",
    heroBenefit: "Reduced frizz and easier daily styling, with a natural fall rather than a flat, over-processed finish.",
    heroImage: "/hair-smoothening.jpg",
    quickFacts: {
      bestFor: "Frizzy, unruly or humidity-prone hair",
      duration: "150–210 minutes",
      startingPrice: "From ₹4,499",
      frequency: "Every 4–6 months",
      consultationRequired: true,
    },
    summary:
      "Hair smoothening reduces frizz and volume while keeping some natural movement, making daily styling faster in Bangalore's humidity. It's a chemical service that reshapes the hair's outer layer rather than fully straightening it like hair straightening does, priced by length (Small/Medium/Large). Your stylist will discuss the level of smoothness you want and how it compares with hair botox or nanoplastia before recommending a treatment.",
    treatmentOptions: [{ name: "Smoothening", duration: "S / M / L", price: "₹4,499 / ₹5,499 / ₹6,499" }],
    whatToExpect: {
      before: "Assessment of hair texture, density and any prior chemical treatments.",
      during: "Application, processing, and heat styling to seal the treatment.",
      after: "Hair is rinsed after the required wait period and dried straight.",
      aftercare: "Avoid washing or tying hair up for the period your stylist specifies, typically 2–3 days.",
    },
    suitableFor: ["Frizzy or humidity-prone hair", "Clients wanting easier daily styling without full straightening"],
    limitations: ["Not recommended immediately after other chemical treatments without a condition check."],
    faqs: [
      {
        question: "What is the difference between smoothening, hair botox and nanoplastia?",
        answer: "Smoothening reduces frizz with some natural movement retained; hair botox is a deep-conditioning treatment that improves softness and shine without chemically altering structure; nanoplastia is a gentler smoothing system often marketed as suitable for more fragile hair. Your stylist can recommend based on your hair's condition.",
      },
      {
        question: "How long does smoothening last?",
        answer: "Typically 4–6 months, depending on hair growth, wash frequency and the products used at home.",
      },
      {
        question: "Can I colour my hair after smoothening?",
        answer: "Yes, but usually with a gap of at least two weeks, and your stylist can advise on the right order for combined services.",
      },
    ],
    relatedSlugs: ["hair-botox-hsr-layout", "nanoplastia-hair-treatment-hsr", "hair-straightening-hsr"],
  },
  {
    slug: "hair-straightening-hsr",
    category: "hair",
    name: "Hair Straightening",
    searchIntent: "hair straightening HSR",
    heroBenefit: "A fully straight, sleek result for hair that holds its shape through humidity and regular washing.",
    quickFacts: {
      bestFor: "Clients wanting a consistently straight result long-term",
      duration: "180–240 minutes",
      startingPrice: "From ₹5,999",
      frequency: "Every 5–7 months, at the roots as hair grows out",
      consultationRequired: true,
    },
    summary:
      "Hair straightening chemically restructures the hair to hold a straight shape, offering the flattest, most consistent result of Velvet Chair's texture treatments, priced by length (Small/Medium/Large). It's a stronger process than smoothening, so your stylist will review hair condition, prior chemical history and expected maintenance carefully before recommending it, including how root touch-ups are handled as new hair grows in.",
    treatmentOptions: [{ name: "Straightening", duration: "S / M / L", price: "₹5,999 / ₹6,999 / ₹7,999" }],
    whatToExpect: {
      before: "A thorough consultation on hair history, since straightening isn't recommended on very compromised hair.",
      during: "Sectioned application, processing, and heat-sealing in stages.",
      after: "Hair is rinsed, treated and dried straight to show the final result.",
      aftercare: "Sulphate-free products, and avoiding tying hair up or getting it wet for the period advised.",
    },
    suitableFor: ["Very curly or wavy hair wanting a straight, low-maintenance result", "Clients comfortable with a longer-term chemical commitment"],
    limitations: ["Not recommended on severely damaged, recently bleached or previously relaxed hair without a condition assessment."],
    faqs: [
      {
        question: "How is straightening different from smoothening?",
        answer: "Straightening fully restructures hair for a consistently flat result, while smoothening reduces frizz while retaining more natural movement and body.",
      },
      {
        question: "Will my roots need touch-ups?",
        answer: "Yes — new growth comes in with its natural texture, so most clients touch up roots every 5–7 months.",
      },
    ],
    relatedSlugs: ["hair-smoothening-hsr-layout", "hair-botox-hsr-layout", "deep-conditioning-hair-treatment-hsr"],
  },
  {
    slug: "hair-botox-hsr-layout",
    category: "hair",
    name: "Hair Botox",
    searchIntent: "hair botox HSR",
    heroBenefit: "A deep-conditioning, frizz-reducing treatment for softer, shinier, more manageable hair — no needles involved.",
    heroImage: "/hair-botox.jpg",
    quickFacts: {
      bestFor: "Dry, damaged or dull hair wanting shine and manageability",
      duration: "120–150 minutes",
      startingPrice: "From ₹6,999",
      frequency: "Every 3–4 months",
      consultationRequired: true,
    },
    summary:
      "Hair botox is a deep-conditioning and smoothing service designed to improve softness, shine and manageability. It does not contain botulinum toxin — the name refers to its intensive, filling effect on the hair fibre rather than any injectable ingredient. Pricing is set by length (Small/Medium/Large), and it pairs well as a restorative step before or after colour.",
    treatmentOptions: [{ name: "Botox treatment", duration: "S / M / L", price: "₹6,999 / ₹7,999 / ₹9,999" }],
    whatToExpect: {
      before: "A texture and porosity check to confirm this is the right treatment versus smoothening or nanoplastia.",
      during: "Application of the treatment mask, processing time, and heat sealing.",
      after: "Rinse and blow-dry to show the immediate shine and softness.",
      aftercare: "Sulphate-free shampoo and spacing washes to extend results.",
    },
    suitableFor: ["Dry, dull or chemically treated hair", "Clients wanting shine without a full texture change"],
    faqs: [
      {
        question: "Does hair botox contain botulinum toxin?",
        answer: "No. It's a cosmetic name for an intensive conditioning treatment that fills and smooths the hair fibre — it has no connection to injectable botulinum toxin.",
      },
      {
        question: "Is hair botox the same as keratin treatment?",
        answer: "They're related but formulated differently; hair botox focuses on conditioning and shine, while some keratin treatments lean more toward straightening. Your stylist can explain which suits your goals.",
      },
      {
        question: "How long do results last?",
        answer: "Typically 3–4 months, depending on wash frequency, water quality and the home-care routine you follow.",
      },
    ],
    relatedSlugs: ["hair-smoothening-hsr-layout", "nanoplastia-hair-treatment-hsr", "deep-conditioning-hair-treatment-hsr"],
  },
  {
    slug: "nanoplastia-hair-treatment-hsr",
    category: "hair",
    name: "Nanoplastia",
    searchIntent: "nanoplastia Bangalore",
    heroBenefit: "A gentler smoothing treatment often positioned for finer or more sensitised hair than traditional keratin systems.",
    heroImage: "/nanoplastia.png",
    quickFacts: {
      bestFor: "Fine, sensitised or previously chemically treated hair",
      duration: "150–180 minutes",
      startingPrice: "From ₹7,599",
      frequency: "Every 3–5 months",
      consultationRequired: true,
    },
    summary:
      "Nanoplastia is a smoothing treatment marketed as a gentler alternative to traditional formaldehyde-based keratin systems, often recommended for finer or more sensitised hair that needs frizz control without the intensity of full straightening. Priced by length (Small/Medium/Large), your stylist will assess whether nanoplastia, smoothening or hair botox best matches your hair's current condition.",
    treatmentOptions: [{ name: "Nano plastic treatment", duration: "S / M / L", price: "₹7,599 / ₹8,599 / ₹11,999" }],
    whatToExpect: {
      before: "A condition check, particularly for previously coloured or bleached hair.",
      during: "Application, processing and heat-sealing in sections.",
      after: "Rinse and blow-dry to reveal the smoothed, glossier finish.",
      aftercare: "Gentle, sulphate-free aftercare and avoiding tying hair up for the period advised.",
    },
    suitableFor: ["Fine or sensitised hair wanting frizz control", "Clients who found other smoothing treatments too intense"],
    faqs: [
      {
        question: "Is nanoplastia safer than keratin treatments?",
        answer: "It's generally formulated without formaldehyde and marketed as gentler, but your stylist will still patch-test if you have known sensitivities.",
      },
      {
        question: "How is nanoplastia different from hair botox?",
        answer: "Both are conditioning-led, but nanoplastia typically focuses more on frizz reduction and shine for finer hair, while hair botox is a broader deep-conditioning treatment.",
      },
    ],
    relatedSlugs: ["hair-botox-hsr-layout", "hair-smoothening-hsr-layout", "deep-conditioning-hair-treatment-hsr"],
  },
  {
    slug: "hair-spa-hsr-layout",
    category: "hair",
    name: "Hair Spa",
    searchIntent: "best hair spa HSR",
    heroBenefit: "A restorative ritual matched to dry, oily, unruly or damaged hair — not a one-size-fits-all treatment.",
    quickFacts: {
      bestFor: "Dry, damaged, oily or frizz-prone hair needing regular care",
      duration: "45–75 minutes",
      startingPrice: "From ₹1,800",
      frequency: "Every 3–4 weeks",
      consultationRequired: false,
    },
    summary:
      "Hair spa at Velvet Chair is selected to match your specific hair concern — a hydrating mask and scalp massage for dry hair, a balancing formula for oily scalps, or a repair-focused ritual for damaged, over-processed hair, priced by length (Small/Medium/Large). Each version includes a scalp massage and blow-dry finish, making it as much a moment of calm as a treatment.",
    treatmentOptions: [
      { name: "Nourish hair spa (dry hair)", duration: "S / M / L", price: "₹1,800 / ₹1,900 / ₹2,000" },
      { name: "DX hair spa (oily scalp)", duration: "S / M / L", price: "₹1,800 / ₹1,900 / ₹2,000" },
      { name: "Smooth hair spa (unruly hair)", duration: "S / M / L", price: "₹1,800 / ₹1,900 / ₹2,000" },
      { name: "Repair hair spa (damaged hair)", duration: "S / M / L", price: "₹1,800 / ₹1,900 / ₹2,000" },
      { name: "Deep conditioning", duration: "S / M / L", price: "₹750 / ₹850 / ₹950" },
    ],
    whatToExpect: {
      before: "A short check on scalp and hair condition to select the right formula.",
      during: "Cleanse, mask application, and a scalp massage.",
      after: "Rinse and blow-dry to show the added softness and shine.",
      aftercare: "A recommended home mask or oil to maintain results between visits.",
    },
    suitableFor: ["Dry or damaged hair needing intensive hydration", "Oily scalps wanting balance without stripping hair", "Anyone wanting a relaxing, restorative treatment"],
    faqs: [
      {
        question: "Which hair spa is best for dry or damaged hair?",
        answer: "Nourish hair spa suits dry hair, and repair hair spa targets damaged hair specifically; your stylist will confirm which fits your hair's current condition.",
      },
      {
        question: "Can I get a hair spa and haircut together?",
        answer: "Yes, hair spa pairs well before or after a cut, and many clients book it as part of a longer salon visit.",
      },
      {
        question: "How often should I get a hair spa?",
        answer: "Every 3–4 weeks is typical for maintaining hydration and shine, though this can vary with your hair's condition and water exposure.",
      },
    ],
    relatedSlugs: ["deep-conditioning-hair-treatment-hsr", "head-massage-hsr-layout", "luxury-hair-rituals-hsr"],
  },
  {
    slug: "deep-conditioning-hair-treatment-hsr",
    category: "hair",
    name: "Deep Conditioning",
    searchIntent: "damaged hair treatment HSR",
    heroBenefit: "An intensive repair treatment for hair weakened by colour, heat styling or chemical services.",
    quickFacts: {
      bestFor: "Damaged, over-processed or heat-styled hair",
      duration: "40–60 minutes",
      startingPrice: "From ₹750",
      frequency: "Every 2–3 weeks during active repair",
      consultationRequired: false,
    },
    summary:
      "Deep conditioning targets hair that's been weakened by colour, heat tools or chemical texture treatments, using a bond-building or protein-based mask to restore strength and reduce breakage, priced by length (Small/Medium/Large). It's often recommended as a companion treatment alongside colour, smoothening or straightening rather than a standalone service.",
    treatmentOptions: [{ name: "Deep conditioning", duration: "S / M / L", price: "₹750 / ₹850 / ₹950" }],
    whatToExpect: {
      before: "A quick check on hair porosity and breakage to select the right mask.",
      during: "Mask application, processing time, and a rinse.",
      after: "Hair feels noticeably stronger and smoother immediately after treatment.",
      aftercare: "Reduced heat styling and a recommended home treatment schedule.",
    },
    suitableFor: ["Bleached or heavily coloured hair", "Hair experiencing breakage or split ends", "Anyone doing regular heat styling"],
    faqs: [
      {
        question: "Should I add deep conditioning to a colour appointment?",
        answer: "Yes — it's commonly recommended straight after colour or lightening services to help offset the structural stress of the chemical process.",
      },
      {
        question: "How is this different from hair spa?",
        answer: "Deep conditioning is more targeted and repair-focused, while hair spa is a broader ritual that also includes scalp massage and a choice of formula for your specific concern.",
      },
    ],
    relatedSlugs: ["hair-spa-hsr-layout", "hair-colour-hsr-layout", "hair-fall-scalp-treatment-hsr"],
  },
  {
    slug: "hair-fall-scalp-treatment-hsr",
    category: "hair",
    name: "Hair-Fall Treatment",
    searchIntent: "salon hair-fall treatment HSR",
    heroBenefit: "A cosmetic scalp treatment to support healthier-looking hair and reduce visible shedding from styling and stress.",
    quickFacts: {
      bestFor: "Clients noticing increased shedding or a thinner-feeling scalp",
      duration: "45–60 minutes",
      startingPrice: "From ₹900",
      frequency: "Weekly or fortnightly for a course of sessions",
      consultationRequired: true,
    },
    summary:
      "This is a cosmetic scalp and hair-strengthening treatment using scalp massage, serums and nourishing masks to support the visible health of hair — it is not a medical hair-loss therapy and makes no clinical claims. Three tiers are available depending on intensity: a quick oil-shot session, a premium single-session treatment, or a luxury course priced by length. If hair fall is significant or sudden, your stylist will recommend seeing a qualified dermatologist alongside any salon treatment.",
    treatmentOptions: [
      { name: "Scalp treatment / oil shot", price: "₹900" },
      { name: "Premium scalp treatment", price: "₹2,100" },
      { name: "Luxury hair fall & damage treatment", duration: "S / M / L", price: "₹2,200 / ₹2,500 / ₹3,000" },
    ],
    whatToExpect: {
      before: "A scalp assessment and conversation about how long shedding has been noticeable.",
      during: "Scalp massage, a targeted serum or mask, and gentle detangling.",
      after: "A calmer-feeling scalp and softer hair immediately after the session.",
      aftercare: "A recommended at-home routine and session frequency for continued visible improvement.",
    },
    suitableFor: ["Stress- or styling-related shedding", "Clients wanting a relaxing scalp-focused ritual"],
    limitations: ["Not a substitute for medical diagnosis or treatment of clinical hair loss."],
    faqs: [
      {
        question: "Can a salon treatment stop hair loss?",
        answer: "Salon scalp treatments can support scalp health and hair condition cosmetically, but significant or sudden hair loss should be assessed by a dermatologist or trichologist.",
      },
      {
        question: "What's the difference between the oil shot, premium and luxury options?",
        answer: "The oil shot is a quick single session, the premium option uses a more concentrated treatment, and the luxury course is a longer, more intensive treatment priced by hair length.",
      },
    ],
    relatedSlugs: ["dandruff-scalp-treatment-hsr", "head-massage-hsr-layout", "hair-spa-hsr-layout"],
  },
  {
    slug: "dandruff-scalp-treatment-hsr",
    category: "hair",
    name: "Dandruff Treatment",
    searchIntent: "dandruff treatment HSR",
    heroBenefit: "A soothing scalp treatment to visibly reduce flaking and calm an itchy or oily scalp.",
    quickFacts: {
      bestFor: "Flaky, itchy or oily scalps",
      duration: "45–60 minutes",
      startingPrice: "From ₹900",
      frequency: "Weekly for an initial course, then maintenance sessions",
      consultationRequired: true,
    },
    summary:
      "This treatment uses an anti-dandruff scalp serum, gentle exfoliation and massage to reduce visible flaking and calm irritation, available as a quick oil-shot session, a premium single session, or a longer luxury course priced by hair length. It's a cosmetic salon treatment rather than a dermatological one, so persistent or severe dandruff should be seen by a dermatologist alongside any salon care.",
    treatmentOptions: [
      { name: "Scalp treatment / oil shot", price: "₹900" },
      { name: "Premium scalp treatment", price: "₹2,100" },
      { name: "Luxury dandruff & dry hair treatment", duration: "S / M / L", price: "₹2,600 / ₹2,500 / ₹3,000" },
    ],
    whatToExpect: {
      before: "A scalp check to assess flaking, oiliness and any irritation.",
      during: "Gentle scalp exfoliation, a targeted anti-dandruff serum, and massage.",
      after: "A calmer, less flaky-feeling scalp.",
      aftercare: "Recommended wash frequency and an anti-dandruff shampoo for home use.",
    },
    suitableFor: ["Flaky or itchy scalps", "Oily scalp conditions contributing to visible flaking"],
    limitations: ["Severe, painful or persistent scalp conditions should be assessed by a dermatologist."],
    faqs: [
      {
        question: "Will one session clear dandruff completely?",
        answer: "Most clients need a short course of sessions along with a consistent home routine — your stylist will set expectations at consultation.",
      },
      {
        question: "Can this treatment be combined with a haircut?",
        answer: "Yes, it's commonly booked alongside a haircut or hair spa appointment.",
      },
    ],
    relatedSlugs: ["hair-fall-scalp-treatment-hsr", "head-massage-hsr-layout", "hair-spa-hsr-layout"],
  },
  {
    slug: "luxury-hair-rituals-hsr",
    category: "hair",
    name: "Luxury Hair Rituals",
    searchIntent: "caviar/keratin hair ritual HSR",
    heroBenefit: "An elevated, ingredient-led hair ritual — including caviar and keratin protein formulas — for a spa-level finish.",
    quickFacts: {
      bestFor: "Clients wanting a premium, results-focused indulgence",
      duration: "60–90 minutes",
      startingPrice: "From ₹1,800",
      frequency: "Monthly, or ahead of an occasion",
      consultationRequired: false,
    },
    summary:
      "Luxury hair rituals bring together premium, ingredient-led formulas — including 3TenX Caviar, 3TenX Caviar Hydra and Keratin Protein rituals, plus Damaged Repair and Colour Treatment rituals — for clients wanting a step above a standard hair spa. All are priced by length (Small/Medium/Large), and each combines a nourishing mask and finishing styling for a visibly glossier, softer result.",
    treatmentOptions: [
      { name: "3TenX Caviar ritual", duration: "S / M / L", price: "₹2,000 / ₹2,500 / ₹3,000" },
      { name: "3TenX Caviar Hydra ritual", duration: "S / M / L", price: "₹2,000 / ₹2,500 / ₹3,000" },
      { name: "Keratin protein ritual", duration: "S / M / L", price: "₹1,900 / ₹2,200 / ₹2,600" },
      { name: "Damaged repair ritual", duration: "S / M / L", price: "₹1,800 / ₹2,000 / ₹2,200" },
      { name: "Colour treatment ritual", duration: "S / M / L", price: "₹1,850 / ₹2,050 / ₹2,250" },
    ],
    whatToExpect: {
      before: "A brief consultation to match the right ritual to your hair's texture and goals.",
      during: "Cleanse, mask or serum application, and scalp massage.",
      after: "Blow-dry finish showing the immediate shine and softness.",
      aftercare: "A suggested home-care routine to extend the glossy finish.",
    },
    suitableFor: ["Clients wanting a premium, occasion-ready result", "Anyone treating themselves to an elevated hair-spa experience"],
    faqs: [
      {
        question: "What makes a luxury ritual different from a standard hair spa?",
        answer: "It uses premium, more concentrated formulas — like 3TenX Caviar and Keratin Protein — for a more dramatic shine and softness result than a standard hair spa.",
      },
      {
        question: "Which ritual should I choose if my hair is colour-treated?",
        answer: "The colour treatment ritual is formulated specifically to support colour-treated hair; your stylist can confirm the best fit at consultation.",
      },
    ],
    relatedSlugs: ["hair-spa-hsr-layout", "deep-conditioning-hair-treatment-hsr", "head-massage-hsr-layout"],
  },
  {
    slug: "head-massage-hsr-layout",
    category: "hair",
    name: "Head Massage",
    searchIntent: "head massage HSR",
    heroBenefit: "A calming scalp and head massage to relieve tension and support scalp circulation.",
    quickFacts: {
      bestFor: "Stress relief and scalp circulation",
      duration: "20–40 minutes",
      startingPrice: "From ₹750",
      frequency: "As often as you'd like",
      consultationRequired: false,
    },
    summary:
      "Head reflexology at Velvet Chair uses pressure-point massage across the scalp with a choice of oil — menthol, coconut, almond, olive or an aromatherapy blend — each suited to a different result, from cooling relief to intense hydration. It pairs naturally with a haircut or hair spa, or can be booked on its own as a short reset during a busy week.",
    treatmentOptions: [
      { name: "Menthol Chiller (cooling, tension relief)", price: "₹750" },
      { name: "Pure Coconut Nourisher", price: "₹800" },
      { name: "Almond Indulgence", price: "₹800" },
      { name: "Olive Bliss", price: "₹850" },
      { name: "Aroma Oil (hairwash extra)", price: "₹900" },
    ],
    whatToExpect: {
      before: "A quick check on any pressure sensitivity or recent scalp treatments.",
      during: "Massage across the scalp with your chosen oil blend.",
      after: "A rinse if oil was used, or simply a moment to sit before your next appointment.",
      aftercare: "None required — this is a purely relaxation-focused service.",
    },
    suitableFor: ["Anyone wanting stress relief", "A relaxing add-on to another hair service"],
    faqs: [
      {
        question: "Can I book a head massage on its own?",
        answer: "Yes, it can be booked as a standalone appointment or added to a haircut, colour or hair-spa visit.",
      },
      {
        question: "Which oil should I choose?",
        answer: "Menthol suits a cooling refresh, coconut and almond suit dry or dull hair, olive suits very dry or flaky scalps, and the aroma oil blend is best for pure relaxation.",
      },
    ],
    relatedSlugs: ["hair-spa-hsr-layout", "luxury-hair-rituals-hsr", "hair-fall-scalp-treatment-hsr"],
  },
];
