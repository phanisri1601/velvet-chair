export type JournalCluster = "Hair" | "Skin" | "Nails" | "Men" | "Bridal & Occasion";

export type ArticleSection = { heading: string; body: string };

export type ArticleRecord = {
  slug: string;
  title: string;
  cluster: JournalCluster;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  intro: string;
  sections: ArticleSection[];
  faqs: { question: string; answer: string }[];
  relatedServiceSlugs: string[];
};

export const articles: ArticleRecord[] = [
  {
    slug: "hair-smoothening-vs-hair-botox-vs-nanoplastia",
    title: "Hair Smoothening vs Hair Botox vs Nanoplastia: Which Is Right for You?",
    cluster: "Hair",
    excerpt: "Three texture treatments, three different results — here's how to tell them apart before you book.",
    publishedAt: "2026-06-02",
    updatedAt: "2026-08-01",
    readingMinutes: 6,
    intro:
      "Frizz-control treatments get lumped together often enough that most clients arrive unsure which one they actually want. Hair smoothening, hair botox and nanoplastia all reduce frizz and add shine, but they work differently, suit different hair types, and give noticeably different finishes. Here's a straightforward comparison to bring into your consultation.",
    sections: [
      {
        heading: "What each treatment actually does",
        body: "Hair smoothening chemically reshapes the hair's outer layer to reduce frizz while keeping some natural movement — it sits between a full straightening service and a conditioning treatment. Hair botox is a deep-conditioning treatment: despite the name, it contains no botulinum toxin, and instead uses an intensive filling formula to improve softness, shine and manageability without permanently altering hair structure. Nanoplastia is a gentler smoothing system, often positioned for finer or more sensitised hair that needs frizz control without a more intense chemical process.",
      },
      {
        heading: "Which hair types suit which treatment",
        body: "Thick, very frizzy or coarse hair generally responds well to smoothening, since it needs more structural change to lie flat. Hair that's dry, dull or a little damaged from colour or heat styling often does better with hair botox, which prioritises condition over restructuring. Fine, previously coloured or easily over-processed hair is usually the best candidate for nanoplastia, since it's formulated to be less intense.",
      },
      {
        heading: "How long each result lasts",
        body: "Smoothening typically lasts 4–6 months. Hair botox needs repeating every 3–4 months since it's a conditioning treatment rather than a structural one. Nanoplastia generally sits in a similar 3–5 month range, depending on hair growth and how often you wash and heat-style between visits.",
      },
      {
        heading: "How your stylist decides",
        body: "At consultation, your stylist checks current hair condition, colour history, natural texture and what result you're after — smoother-but-natural, or flat and sleek. If you've had recent chemical services, that alone can rule out the more intensive options until hair recovers. This is exactly why Velvet Chair doesn't let clients self-select from a menu for these treatments — the wrong pick can visibly disappoint or, worse, damage hair that's already compromised.",
      },
    ],
    faqs: [
      {
        question: "Can I switch between these treatments each time I visit?",
        answer: "Generally yes, once enough time has passed for hair to recover between chemical services — your stylist will confirm timing based on your hair's current condition.",
      },
      {
        question: "Which is the most affordable option?",
        answer: "Pricing depends on hair length and density more than which treatment you choose; your stylist will quote each option at consultation so you can compare.",
      },
      {
        question: "Do any of these treatments straighten curly hair completely?",
        answer: "No — for a fully straight, consistent result, hair straightening is the closer match. These three treatments reduce frizz and add smoothness while retaining more natural movement.",
      },
    ],
    relatedServiceSlugs: ["hair-smoothening-hsr-layout", "hair-botox-hsr-layout", "nanoplastia-hair-treatment-hsr"],
  },
  {
    slug: "which-facial-for-dry-dull-tanned-skin",
    title: "Which Facial Should You Choose for Dry, Dull or Tanned Skin?",
    cluster: "Skin",
    excerpt: "A quick guide to matching your skin's current concern to the right facial, instead of guessing off a menu.",
    publishedAt: "2026-06-16",
    updatedAt: "2026-08-01",
    readingMinutes: 5,
    intro:
      "Most facial menus list treatments by ingredient or marketing name, which doesn't help much if you're not sure what your skin actually needs right now. Here's a simpler way to think about it: match the facial to the concern, not the other way around.",
    sections: [
      {
        heading: "If your skin feels tight or dehydrated",
        body: "A hydrating facial is built around moisture replenishment — a hydrating serum, a cream or sheet mask, and a gentle massage to support circulation. This is the right call after travel, after a lot of time in air conditioning, or during drier months, when skin feels tight rather than simply dull.",
      },
      {
        heading: "If your skin looks dull or tired rather than dry",
        body: "A premium or signature facial, with a more active exfoliation step and an extended massage, tends to give a more visible brightness boost. These are also the better choice when you have more time and want the full, unhurried ritual rather than a quick refresh.",
      },
      {
        heading: "If you're dealing with visible sun tan",
        body: "A de-tan facial specifically targets surface tan with gentle exfoliation and brightening ingredients. It's most effective as a series rather than a single visit — many clients book it every few weeks through sunnier months, alongside daily SPF, which is what actually protects the result.",
      },
      {
        heading: "When in doubt, start with a classic facial",
        body: "If you're not sure which concern is dominant, a classic facial consultation is the lowest-commitment way to get a professional read on your skin before booking something more targeted.",
      },
    ],
    faqs: [
      {
        question: "Can dry and tanned skin be treated in the same facial?",
        answer: "Often yes — your therapist can layer a hydrating step with brightening ingredients, but they'll confirm this makes sense for your specific skin at consultation rather than assuming.",
      },
      {
        question: "How soon before an event should I get a facial?",
        answer: "3–5 days ahead is generally ideal, giving any redness or extraction marks time to settle before photos.",
      },
    ],
    relatedServiceSlugs: ["hydrating-facial-hsr", "detan-facial-hsr-layout", "signature-facial-hsr"],
  },
  {
    slug: "six-month-pre-bridal-beauty-timeline",
    title: "A Six-Month Pre-Bridal Beauty Timeline",
    cluster: "Bridal & Occasion",
    excerpt: "What to book when, so nothing gets rushed in the final weeks before your wedding.",
    publishedAt: "2026-07-07",
    updatedAt: "2026-08-05",
    readingMinutes: 7,
    intro:
      "Most brides start thinking about salon appointments far too close to the wedding date, which leaves no room for treatments that need time to show results — or to be adjusted if something doesn't work the first time. Here's a general six-month structure to work backward from your date.",
    sections: [
      {
        heading: "6 months out: consultation and hair colour planning",
        body: "Start with a bridal consultation covering hair, skin and nails so your stylist can plan around your actual wedding date and functions. If you're considering a hair colour change, this is the time to test it — colour needs room to be adjusted if the first result isn't quite right.",
      },
      {
        heading: "3–4 months out: texture treatments and skin groundwork",
        body: "If you're considering hair smoothening, botox or nanoplastia, book it in this window so it has time to settle and you can judge how it wears day to day. This is also when a regular facial routine should start, if it hasn't already, giving skin time to respond to a consistent routine rather than a single pre-wedding rush.",
      },
      {
        heading: "6–8 weeks out: trials",
        body: "Book a hair styling trial to test your wedding-day look, along with a bridal nail-art consultation if you want something more elaborate than a classic finish. This is also a sensible point to lock in your bridal package tier.",
      },
      {
        heading: "2 weeks out: waxing, threading and final facial",
        body: "Book waxing, threading and a final facial around two weeks before the wedding — close enough to look fresh, far enough that any redness or reaction has time to settle.",
      },
      {
        heading: "2–3 days out: hair, nails and final touches",
        body: "Final hair styling, manicure and pedicure sit best in the last few days. Avoid trying any new treatment for the first time this close to the date.",
      },
    ],
    faqs: [
      {
        question: "What if I'm getting married in less than six months?",
        answer: "This timeline is a guide, not a requirement — your stylist can compress it sensibly, prioritising treatments that need the most lead time, like colour changes and texture treatments.",
      },
      {
        question: "Should hair and skin trials happen on the same day?",
        answer: "They can, though many brides prefer separate sessions so each gets proper attention rather than being rushed together.",
      },
    ],
    relatedServiceSlugs: ["hair-colour-hsr-layout", "signature-facial-hsr", "luxury-manicure-pedicure-hsr"],
  },
  {
    slug: "how-much-does-hair-colour-cost-in-hsr-layout",
    title: "How Much Does Hair Colour Cost in HSR Layout?",
    cluster: "Hair",
    excerpt: "Why hair colour pricing varies so much, and what actually drives the number your stylist quotes you.",
    publishedAt: "2026-05-19",
    updatedAt: "2026-08-01",
    readingMinutes: 4,
    intro:
      "Search for hair colour pricing in HSR Layout and you'll find a wide range of numbers, often with little explanation of why. Colour pricing genuinely does vary more than most other salon services — here's why, and what to expect at consultation.",
    sections: [
      {
        heading: "Why colour pricing isn't fixed",
        body: "Unlike a haircut, colour pricing depends heavily on hair length, density and the technique used. A root touch-up on short hair uses a fraction of the product and time that a full head of highlights on long, thick hair requires, so salons that quote a single flat price for 'hair colour' are usually quoting a starting point, not a guarantee.",
      },
      {
        heading: "What drives the final price",
        body: "Four factors matter most: hair length, hair density (how much hair you actually have, not just how long it is), the technique (root touch-up, global colour, highlights or balayage), and whether ammonia-free or other premium formulas are used. Grey coverage percentage can also affect processing time.",
      },
      {
        heading: "Why Velvet Chair confirms pricing at consultation",
        body: "Rather than publish a number that's wrong for most clients, we confirm pricing once your stylist has actually assessed your hair — this also gives you a chance to ask questions and adjust the plan before committing.",
      },
    ],
    faqs: [
      {
        question: "Can I get an estimate before booking?",
        answer: "Yes — describe your hair length, current colour and goal over WhatsApp or a call, and we can give a general range before your visit.",
      },
      {
        question: "Is a root touch-up cheaper than global colour?",
        answer: "Generally yes, since it treats only new growth rather than your full length, using less product and time.",
      },
    ],
    relatedServiceSlugs: ["root-touch-up-hsr", "hair-highlights-hsr-layout", "ammonia-free-hair-colour-hsr"],
  },
  {
    slug: "acrylic-vs-gel-nail-extensions",
    title: "Acrylic vs Gel Nail Extensions: A Practical Guide",
    cluster: "Nails",
    excerpt: "Two extension systems, different strengths — here's how to pick based on how you actually use your hands.",
    publishedAt: "2026-07-21",
    updatedAt: "2026-08-01",
    readingMinutes: 5,
    intro:
      "Acrylic and gel extensions both add length and shape, but they behave differently once you're wearing them day to day. The right choice usually comes down to how you use your hands, not just which finish looks nicer in a photo.",
    sections: [
      {
        heading: "Feel and flexibility",
        body: "Gel extensions tend to feel lighter and slightly more flexible, flexing a little with impact rather than resisting it. Acrylic is more rigid, which is part of why it's often chosen for longer or more dramatic shapes that need extra structural support.",
      },
      {
        heading: "Durability for daily use",
        body: "If you use your hands heavily — typing all day, cooking often, or generally hard on your nails — acrylic's rigidity often holds up better against everyday knocks. Gel is a strong option too, but very long gel extensions can be more prone to lifting under repeated stress.",
      },
      {
        heading: "Finish and maintenance",
        body: "Gel typically gives a glossier, more natural-looking finish straight off, while acrylic often needs a top coat or gel polish layer to get the same shine. Both need fill-ins roughly every 2–3 weeks as your natural nail grows out.",
      },
      {
        heading: "Removal matters more than the choice itself",
        body: "Whichever system you choose, proper soak-off removal at the salon protects your natural nail far more than the choice between gel and acrylic. Picking at extensions to remove them is the most common cause of nail damage from either system.",
      },
    ],
    faqs: [
      {
        question: "Which lasts longer, gel or acrylic?",
        answer: "Both need fill-ins on a similar 2–3 week cycle; acrylic tends to hold up slightly better under heavy daily use, while gel holds its glossy finish a little longer.",
      },
      {
        question: "Can I switch from acrylic to gel at my next visit?",
        answer: "Yes, once the previous set is properly removed — your nail technician can advise on timing to let your natural nail breathe in between.",
      },
    ],
    relatedServiceSlugs: ["gel-nail-extensions-hsr", "acrylic-nail-extensions-hsr", "gel-nail-polish-hsr"],
  },
  {
    slug: "what-is-included-in-a-premium-mens-grooming-session",
    title: "What Is Included in a Premium Men's Grooming Session?",
    cluster: "Men",
    excerpt: "A look at what separates a considered grooming visit from a quick, conventional barbershop stop.",
    publishedAt: "2026-08-04",
    updatedAt: "2026-08-04",
    readingMinutes: 5,
    intro:
      "\"Grooming\" covers a lot of ground — for some it means a fast haircut, for others a full reset. Here's what a fuller, considered session at Velvet Chair typically involves, and how to build one around what you actually need.",
    sections: [
      {
        heading: "The core: haircut and beard",
        body: "Most sessions start here — a precision haircut shaped to face and hair type, followed by beard trimming and line-up if you keep facial hair. This alone takes most of a session's time and is the foundation everything else builds on.",
      },
      {
        heading: "Adding shave, colour or scalp care",
        body: "A traditional hot-towel shave is a common add-on for a more complete, relaxing session. Grey blending or a subtle colour service can be layered in for clients wanting a natural refresh, and a scalp treatment addresses dryness, flaking or oiliness that a haircut alone won't fix.",
      },
      {
        heading: "Finishing with facial and nails",
        body: "A men's facial and de-tan brightens and refreshes skin that's often overlooked in a standard grooming routine, and a manicure or pedicure rounds things out for clients who want the full reset in one visit rather than several separate trips.",
      },
      {
        heading: "How to build your own session",
        body: "You don't need to book everything at once — most clients build up their routine over a few visits. Tell your stylist what's bothering you most (styling difficulty, dry scalp, uneven skin tone) and they'll suggest where to start.",
      },
    ],
    faqs: [
      {
        question: "How long does a full grooming session take?",
        answer: "A haircut and beard trim alone takes about 45–60 minutes; adding a shave, facial or scalp treatment can extend a full session to around 90–120 minutes.",
      },
      {
        question: "Is this only for special occasions?",
        answer: "No — many clients build a fuller grooming routine into regular monthly visits rather than saving it only for events.",
      },
    ],
    relatedServiceSlugs: ["mens-haircut-hsr-layout", "beard-trim-hsr-layout", "premium-shave-hsr"],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}
