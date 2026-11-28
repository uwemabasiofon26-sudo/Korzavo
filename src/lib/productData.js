// Static product catalog for Korzavo.
// No database or CMS — this file IS the source of truth for product data.
// To add or edit a product, edit this file directly and redeploy.

import explovexBottle from "@/assets/products/korzavo-explovex.jpg";
import explovexFacts from "@/assets/products/korzavo-explovex-facts.jpg";
import totalPerformanceStackImage from "@/assets/products/korzavo-total-performance-stack.jpg";
import nitroxarBottle from "@/assets/products/korzavo-nitroxar.jpg";
import nitroxarFacts from "@/assets/products/korzavo-nitroxar-facts.jpg";
import androzarBottle from "@/assets/products/korzavo-androzar.jpg";
import androzarFacts from "@/assets/products/korzavo-androzar-facts.jpg";
import nightRecovery3Image from "@/assets/products/korzavo-night-recovery-3-bottles.jpg";
import nightRecoveryBottle from "@/assets/products/korzavo-night-recovery.jpg";
import nightRecoveryFacts from "@/assets/products/korzavo-night-recovery-facts.jpg";

// Ingredient photography used by the "story" sections on product pages.
import androzarShilajit from "@/assets/ingredients/androzar-shilajit.jpg";
import androzarEpimedium from "@/assets/ingredients/androzar-epimedium.jpg";
import androzarPanax from "@/assets/ingredients/androzar-panax-ginseng.jpg";
import androzarVitamins from "@/assets/ingredients/androzar-daily-vitamins.jpg";
import androzarMinerals from "@/assets/ingredients/androzar-essential-minerals.jpg";
import nitroxarCitrulline from "@/assets/ingredients/nitroxar-l-citrulline.jpg";
import nitroxarBeetroot from "@/assets/ingredients/nitroxar-beetroot.jpg";
import nitroxarZinc from "@/assets/ingredients/nitroxar-zinc.jpg";
import nitroxarEpimedium from "@/assets/ingredients/nitroxar-epimedium.jpg";
import nitroxarBlackPepper from "@/assets/ingredients/nitroxar-black-pepper.jpg";

// Shape reference (every field used somewhere in the UI):
// {
//   id, slug, name, tagline, description,
//   long_description?: string[]  (extra paragraphs shown below the Add to Cart button),
//   closing_line?: string        (sign-off line shown after Key Benefits),
//   category: "supplement" | "stack",
//   image, supplement_facts_image?,
//   inStock: boolean,
//   price, compare_at_price?,
//   display_name?: string        (page heading override, e.g. with a ™ mark; `name` stays plain for cart/emails),
//   headline?: string            (page-only eyebrow shown above the product name;
//                                 falls back to `tagline`, which stays short for cards),
//   meta_description?: string    (SEO / structured-data blurb; falls back to `description`),
//   benefits?: string[], ingredients?: string[],
//   servings?, size?, usage?,
//   colors?: string[], sizes?: string[], fit?: string,
//   story?: {                    (full-width ingredient sections below the main columns)
//     heading: string,
//     eyebrow?, numbered? (default true),
//     items: [{ name?, dose?, image?, wide?, href?, cta?, headline?, paragraphs?: (string | {label, text})[], tags?, note? }],
//     closing?: { heading, body },
//   },
//   includes?: [{ id, quantity }]  (bundles: products contained in this bundle),
//   allergen?: string            (shown next to Add to Cart),
//   guarantee?: { title, body, note? }, disclaimer?: string,
//   sort_order?,
// }

export const PRODUCTS = [
  {
    id: "explovex",
    inStock: true,
    slug: "explovex",
    name: "EXPLOVEX",
    display_name: "EXPLOVEX™",
    tagline: "Extreme Pre-Workout",
    headline: "Maximum Pump & Performance",
    description:
      "Extreme pre-workout built for maximum pump and performance — 6,000 mg L-Citrulline, 5,000 mg Creatine Monohydrate and 2,000 mg Taurine, with L-Arginine and caffeine. Orange & Mango flavour.",
    category: "supplement",
    image: explovexBottle,
    supplement_facts_image: explovexFacts,
    price: 69.99,
    benefits: [
      "Maximum pump & performance",
      "Supports nitric oxide production and blood flow",
      "5,000 mg Creatine Monohydrate in every serving",
      "Clearly dosed formula in an Orange & Mango flavour",
    ],
    ingredients: [
      "L-Citrulline — 6000mg",
      "Creatine Monohydrate — 5000mg",
      "Taurine — 2000mg",
      "L-Arginine — 1000mg",
      "Caffeine Anhydrous — 200mg",
    ],
    servings: "20 servings",
    size: "300g · Orange & Mango",
    usage: "Mix 1 scoop (16 g) with water 20–30 minutes before training.",
    sort_order: 1,
  },
  {
    id: "nitroxar",
    inStock: true,
    slug: "nitroxar",
    name: "NITROXAR",
    display_name: "NITROXAR™",
    tagline: "Blood Flow. Endurance. Performance.",
    headline: "Built around blood flow. Created for active men and women.",
    // `description` is the short intro (shown under the product name).
    // `meta_description` feeds SEO / structured data. `long_description`
    // paragraphs render further down the page, after the Add to Cart button.
    description:
      "Your training demands effort. Your body relies on circulation.",
    meta_description:
      "NITROXAR brings together 3,600 mg of L-Citrulline, Beetroot Extract, Epimedium, Zinc and Black Pepper Extract in one capsule formula built around blood flow.",
    long_description: [
      "Blood flow carries oxygen and nutrients to working muscles, connecting the science of circulation with the demands of an active lifestyle.",
      "NITROXAR brings together 3,600 mg of L-Citrulline, Beetroot Extract, Epimedium, Zinc and Black Pepper Extract in one capsule formula.",
      "Its focus combines nitric-oxide biology, essential mineral nutrition and botanical ingredients for an active lifestyle.",
    ],
    category: "supplement",
    image: nitroxarBottle,
    supplement_facts_image: nitroxarFacts,
    price: 79,
    benefits: [
      "Blood flow, endurance and pump",
      "Nitric-oxide biology with L-Citrulline and Beetroot",
      "Essential mineral nutrition",
      "Botanical ingredients for an active lifestyle",
      "Created for active men and women",
    ],
    // Names and doses match the Supplement Facts image.
    ingredients: [
      "L-Citrulline — 3600mg",
      "Beetroot Extract (10:1) — 600mg",
      "Epimedium Extract (10% Icariin) — 540mg",
      "Zinc (as Zinc Acetate) — 20mg",
      "Black Pepper Extract — 12mg",
    ],
    servings: "15 servings",
    size: "90 Capsules",
    usage: "Take 6 capsules daily with water. Do not exceed the recommended daily serving.",
    story: {
      heading: "Five ingredients. One clear focus.",
      items: [
        {
          name: "L-Citrulline",
          dose: "3,600 mg per serving",
          image: nitroxarCitrulline,
          headline: "The foundation of the blood-flow focus",
          paragraphs: [
            "L-Citrulline is an amino acid that the body converts into L-Arginine, which is used to produce nitric oxide.",
            "Nitric oxide helps blood vessels relax and plays an important role in regulating circulation. During exercise, circulation delivers oxygen and nutrients to working muscles.",
            { label: "Training connection", text: "This pathway explains why L-Citrulline is a familiar ingredient in formulas centred on blood flow and the workout pump. It has also been studied for exercise performance, with results depending on the dose, protocol and activity." },
            { label: "Beyond the gym", text: "Circulation is part of normal physical and sexual function, making nitric-oxide biology relevant to the wider conversation around men’s wellbeing." },
            "NITROXAR provides 3,600 mg of L-Citrulline per serving as the formula’s principal ingredient.",
          ],
          tags: "Amino acid • Nitric-oxide precursor • Circulation science",
        },
        {
          name: "Beetroot Extract",
          dose: "600 mg per serving | 10:1 Extract",
          image: nitroxarBeetroot,
          headline: "Rooted in nature. Connected to movement.",
          paragraphs: [
            "Beetroot is a distinctive botanical with a recognised place in sports nutrition.",
            "Naturally occurring dietary nitrates in beetroot can be converted by the body into nitric oxide—a molecule involved in blood-vessel relaxation and circulation.",
            { label: "The training connection", text: "Blood flow delivers oxygen and nutrients to working muscles. Research on nitrate-rich beetroot preparations has explored this connection to exercise efficiency and endurance." },
            { label: "In the NITROXAR formula", text: "Each serving provides 600 mg of Beetroot Extract at a 10:1 extraction ratio, complementing L-Citrulline in a blend centred on circulation science and active living." },
          ],
          tags: "Botanical origin • Circulation science • Active living",
        },
        {
          name: "Zinc",
          dose: "20 mg per serving | As Zinc Acetate",
          image: nitroxarZinc,
          headline: "Essential nutrition for an active body",
          paragraphs: [
            "Zinc is an essential mineral involved in hundreds of enzyme systems throughout the body.",
            "It contributes to normal protein and DNA synthesis, immune function, cell division and wound healing.",
            { label: "Training connection", text: "Protein synthesis and normal tissue maintenance are fundamental processes for a body that trains. Adequate zinc intake helps meet the nutritional needs behind these everyday functions." },
            { label: "Everyday wellbeing", text: "Its contribution extends beyond the gym, supporting essential biological processes that matter throughout daily life." },
            "NITROXAR provides 20 mg of zinc per serving, supplied as zinc acetate.",
          ],
          tags: "Protein synthesis • Immune function • Normal cell maintenance",
        },
        {
          name: "Epimedium Extract",
          dose: "540 mg per serving | Standardised to 10% Icariin",
          image: nitroxarEpimedium,
          headline: "Male vitality beyond the workout",
          paragraphs: [
            "Looking after yourself extends beyond physical training.",
            "Epimedium brings a long tradition of use for sexual vitality to NITROXAR. Its characteristic compound, icariin, has been investigated in laboratory and animal research for mechanisms associated with sexual function.",
            { label: "Men’s wellbeing connection", text: "Its role in the formula reflects the importance of intimacy and male wellbeing alongside an active lifestyle." },
            { label: "A clearly specified extract", text: "Each serving provides 540 mg of Epimedium Extract, standardised to 10% icariin. The standardisation identifies its specified compound content; it is not a measure of guaranteed results." },
          ],
          tags: "Traditional male vitality • Botanical heritage • Standardised extract",
        },
        {
          name: "Black Pepper Extract",
          dose: "12 mg per serving",
          image: nitroxarBlackPepper,
          headline: "Small detail. Purposeful addition.",
          paragraphs: [
            "Black pepper contains piperine, a natural compound studied for its role in the absorption of certain nutrients and botanical compounds.",
            "NITROXAR includes 12 mg of Black Pepper Extract per serving, completing its five-ingredient formula.",
          ],
          tags: "Botanical origin • Piperine research • Thoughtful formulation",
        },
      ],
    },
    sort_order: 6,
  },
  {
    id: "androzar",
    inStock: true,
    slug: "androzar",
    name: "ANDROZAR",
    tagline: "Built for the Driven",
    headline: "19 Vitamins & Minerals • 3 Botanical Extracts",
    description:
      "ANDROZAR brings a daily foundation of 19 vitamins and minerals together with three standardised botanical extracts — Epimedium, Shilajit and Panax Ginseng — in one daily pack.",
    meta_description:
      "ANDROZAR — Built for the Driven. A daily pack of 19 vitamins and minerals with Epimedium, Shilajit and Panax Ginseng extracts, each with its amount clearly stated.",
    long_description: [
      "Each daily pack combines a Daily Health Foundation of vitamins and minerals with a Vitality & Performance trio of botanical extracts.",
      "Created for people who prioritise daily vitality, consistency and an active lifestyle.",
    ],
    category: "supplement",
    image: androzarBottle,
    supplement_facts_image: androzarFacts,
    price: 79,
    benefits: [
      "19 vitamins and minerals in one daily pack",
      "Standardised Epimedium, Shilajit and Panax Ginseng extracts",
      "Daily vitality and an active lifestyle",
      "Every ingredient and amount clearly stated",
    ],
    // Matches the Supplement Facts image: 5 capsules per serving, 20 servings.
    ingredients: [
      "Daily Health Foundation: 19 Vitamins & Minerals",
      "Epimedium Extract (10% Icariin) — 1000mg",
      "Shilajit Extract (10% Fulvic Acid) — 500mg",
      "Panax Ginseng Extract (20% Ginsenosides) — 300mg",
    ],
    show_research: true,
    research_ingredients: ["19 Vitamins & Minerals", "Epimedium Extract", "Shilajit Extract", "Panax Ginseng Extract"],
    servings: "20 servings",
    size: "5 capsules per serving · 100 capsules",
    usage: "Serving size: 5 capsules. Servings per container: 20.",
    disclaimer:
      "Individual results vary. Follow the final product label. If pregnant, breastfeeding, taking medication or managing a medical condition, consult a healthcare professional before use.",
    story: {
      heading: "Inside the daily pack",
      items: [
        {
          name: "Epimedium Extract",
          dose: "1,000 mg per serving | Standardised to 10% Icariin",
          image: androzarEpimedium,
          headline: "A tradition of male vitality",
          paragraphs: [
            "Male wellbeing includes intimacy as well as physical activity.",
            "Epimedium has a long history of traditional use for sexual vitality. Its distinctive plant compound, icariin, makes it a recognisable ingredient in the conversation around men’s wellbeing.",
            "ANDROZAR provides 1,000 mg of Epimedium extract per serving, standardised to 10% icariin—a clearly specified contribution to the formula’s male-vitality focus.",
          ],
          tags: "Traditional use • Male vitality • Defined extract content",
        },
        {
          name: "Shilajit Extract",
          dose: "500 mg per serving | Standardised to 10% Fulvic Acid",
          image: androzarShilajit,
          headline: "Where vitality meets physical performance research",
          paragraphs: [
            "Shilajit brings a distinctive Ayurvedic heritage to the formula.",
            "A naturally occurring mineral-organic substance, purified Shilajit preparations have been investigated for male hormonal wellbeing and the ability to maintain muscular strength during fatiguing exercise.",
            "That research makes Shilajit an interesting connection between the two themes behind ANDROZAR: men’s vitality and the demands of an active lifestyle.",
            "Each serving provides 500 mg of Shilajit extract, standardised to 10% fulvic acid.",
          ],
          tags: "Ayurvedic heritage • Male wellbeing • Muscular fatigue research",
        },
        {
          name: "Panax Ginseng Extract",
          dose: "300 mg per serving | Standardised to 20% Ginsenosides",
          image: androzarPanax,
          headline: "Vitality beyond your workout",
          paragraphs: [
            "Panax Ginseng has a long tradition of use for vitality, with human research exploring its potential role in general fatigue and wellbeing.",
            "Its characteristic compounds, called ginsenosides, give this botanical its distinctive identity.",
            { label: "In the ANDROZAR formula", text: "Each serving provides 300 mg of Panax Ginseng Extract, standardised to 20% ginsenosides." },
            "It complements the vitamin and mineral foundation, adding a botanical focus on everyday vitality for people with busy, active lives.",
          ],
          tags: "Traditional vitality • General fatigue research • Standardised extract",
        },
        {
          name: "Daily Vitamins",
          dose: "12 Vitamins. A Nutritional Foundation.",
          image: androzarVitamins,
          headline: "Support the processes behind your day",
          paragraphs: [
            "ANDROZAR combines eight B vitamins with vitamins A, C, D3 and E.",
            "B vitamins contribute to the normal metabolic processes that allow the body to use nutrients from food. Selected vitamins also support normal nerve function and red blood cell formation.",
            "Vitamins A, C and D contribute to normal immune function. Vitamin C supports collagen formation, vitamin D supports normal muscle and bone function, and vitamin E contributes to antioxidant protection.",
            "A nutritional foundation for people who value consistent daily care.",
          ],
          tags: "Energy metabolism • Immune function • Daily nutrition",
        },
        {
          name: "Essential Minerals",
          dose: "Seven Minerals. Everyday Roles.",
          image: androzarMinerals,
          headline: "Small nutrients. Essential functions.",
          paragraphs: [
            "Zinc, magnesium, iodine, selenium, copper, manganese and chromium complete the mineral foundation of ANDROZAR.",
            "Magnesium contributes to normal muscle and nerve function and energy metabolism. Zinc supports normal protein synthesis and immune function.",
            "Iodine contributes to thyroid hormone production, while selenium supports normal thyroid function and antioxidant systems. Copper and manganese participate in essential enzyme processes, and chromium is involved in insulin action and nutrient metabolism.",
            "Together, these minerals help meet nutritional needs that matter both during daily life and an active routine.",
          ],
          tags: "Muscle & nerve function • Nutrient metabolism • Essential nutrition",
        },
      ],
      closing: {
        heading: "ANDROZAR — Built for the driven.",
        body: "One daily pack. Vitamins, minerals and three standardised botanical extracts.",
        cta: "Add ANDROZAR to Cart",
      },
    },
    sort_order: 7,
  },
  {
    id: "night-recovery",
    inStock: true,
    slug: "night-recovery",
    name: "NIGHT RECOVERY",
    tagline: "Evening Relaxation Formula",
    description:
      "An Orange Mango evening relaxation powder — magnesium glycinate, valerian root, passionflower, L-tryptophan and L-theanine — created to support relaxation and your nighttime wind-down.",
    category: "supplement",
    image: nightRecoveryBottle,
    supplement_facts_image: nightRecoveryFacts,
    price: 79,
    benefits: [
      "Supports relaxation before bedtime",
      "Supports restful, quality sleep",
      "Helps maintain healthy sleep patterns",
      "Supports overnight muscle and nervous-system recovery",
      "Helps reduce feelings of everyday tension",
    ],
    ingredients: [
      "Magnesium (as Magnesium Glycinate) — 400mg",
      "Valerian Root Extract — 400mg",
      "Passionflower Extract — 300mg",
      "L-Tryptophan — 300mg",
      "L-Theanine — 200mg",
    ],
    servings: "30 servings",
    size: "150g · Orange Mango",
    usage: "Serving size: 5 g. Servings per container: 30.",
    sort_order: 8,
  },
  {
    id: "night-recovery-3-bottles",
    inStock: true,
    slug: "night-recovery-3-bottles",
    name: "NIGHT RECOVERY — 3 PACK",
    tagline: "Evening Relaxation Formula · 3 Pack",
    description:
      "Make rest part of your nightly routine. Choose the 3-pack and use NIGHT RECOVERY as directed to complement your evening wind-down.",
    category: "stack",
    image: nightRecovery3Image,
    supplement_facts_image: nightRecoveryFacts,
    price: 129,
    includes: [{ id: "night-recovery", quantity: 3 }],
    // Same formula as the single bottle (see the NIGHT RECOVERY entry).
    ingredients: [
      "Magnesium (as Magnesium Glycinate) — 400mg",
      "Valerian Root Extract — 400mg",
      "Passionflower Extract — 300mg",
      "L-Tryptophan — 300mg",
      "L-Theanine — 200mg",
    ],
    servings: "30 servings per tub",
    size: "3 tubs · 150g each · Orange Mango",
    usage: "Serving size: 5 g. Servings per container: 30.",
    sort_order: 13,
  },
  {
    id: "total-performance-stack",
    inStock: true,
    slug: "total-performance-stack",
    name: "TOTAL PERFORMANCE STACK",
    tagline: "EXPLOVEX + ANDROZAR + NIGHT RECOVERY",
    headline: "Energy. Performance. Recovery.",
    description:
      "EXPLOVEX, ANDROZAR and NIGHT RECOVERY together — a pre-workout, a daily vitality pack and an evening relaxation formula in one stack for your whole day. Save 15% compared with buying the three products separately.",
    category: "stack",
    image: totalPerformanceStackImage,
    // 15% off the combined price of the three products:
    // EXPLOVEX (69.99) + ANDROZAR (79) + NIGHT RECOVERY (79) = 227.99
    // 227.99 x 0.85 = 193.79 (rounded to the cent). The "Save $x" badge is
    // calculated from this by stackSaving() in lib/pricing.js.
    price: 193.79,
    includes: [
      { id: "explovex", quantity: 1 },
      { id: "androzar", quantity: 1 },
      { id: "night-recovery", quantity: 1 },
    ],
    benefits: [
      "Pump & performance before training with EXPLOVEX",
      "A daily foundation of vitamins, minerals and botanical extracts with ANDROZAR",
      "Evening relaxation to close the day with NIGHT RECOVERY",
    ],
    closing_line: "Energy. Performance. Recovery.",
    sort_order: 14,
  },
];
