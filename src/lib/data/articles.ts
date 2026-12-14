/**
 * Knowledge Hub seed content. When Sanity is configured, published posts
 * from the CMS take precedence (see src/lib/sanity.ts); these entries keep
 * the hub, the article pages and the home teaser working before then.
 */

export type ArticleCategory =
  | "Business"
  | "Finance"
  | "Marketing & Sales"
  | "Startups"
  | "Business News"
  | "Case Studies";

/** Knowledge Hub categories, in the order the hub shows them. */
export const CATEGORIES: ArticleCategory[] = [
  "Case Studies",
  "Business",
  "Finance",
  "Marketing & Sales",
  "Startups",
  "Business News",
];

/** Sanity document id for a category, e.g. "Marketing & Sales" → "category-marketing-sales". */
export function categoryId(name: string): string {
  return `category-${name.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export interface CaseStudyDetails {
  /** Sector label shown on the card, e.g. "AgriTech". */
  sector: string;
  /** Client name used when no logo exists. */
  client: string;
  /** Small logo shown on the home case cards (optional). */
  logo?: string;
  /** The two headline metrics on the home card. */
  cardMetrics: [[string, string], [string, string]];
  summary: string;
  metrics: [string, string][];
  tags: string[];
  quote?: [string, string];
}

export interface ArticleBlock {
  type: "lead" | "p" | "h2" | "quote" | "img" | "imgs" | "ul";
  text?: string;
  /** For quotes: bold lead-in. */
  strong?: string;
  src?: string;
  alt?: string;
  /** For list blocks. */
  items?: string[];
  /** For image-pair blocks: shown side by side at crisp size. */
  images?: { src: string; alt: string }[];
}

export interface Article {
  slug: string;
  title: string;
  category: ArticleCategory;
  /** Short date label as designed ("5 Oct"). */
  date: string;
  /** ISO date used for sorting, sitemap and metadata. */
  publishedAt: string;
  readTime: string;
  excerpt: string;
  /** Search-result description; falls back to the excerpt when absent. */
  metaDescription?: string;
  /** "In short": two or three sentences a reader can take in at a glance. */
  summary?: string;
  /** Questions and answers shown under the article; add as many as needed. */
  faqs?: { q: string; a: string }[];
  image: string;
  /** Kicker shown on the article banner. */
  kicker: string;
  /** Banner title (falls back to excerpt). */
  bannerTitle?: string;
  /** Card thumbnail when it should differ from the banner image. */
  cardImage?: string;
  body?: ArticleBlock[];
  sources?: string;
  caseStudy?: CaseStudyDetails;
}

export const ARTICLES: Article[] = [
  {
    slug: "case-study-assure-clinic",
    title: "Powering the growth of a ₹100 Cr dermatology brand",
    category: "Case Studies",
    date: "Healthcare",
    publishedAt: "2025-07-01",
    readTime: "7 min read",
    excerpt: "9× revenue growth in 12 months, +300% daily leads.",
    image: "/images/life-1.jpg",
    kicker: "Case Studies",
    summary: "What made it work: paid search and social aimed at people looking for a specific treatment, tuned city by city, with real doctors in the creative. Cost per customer fell as the spend became more precise.",
    faqs: [
      { q: "What did Assure need first?", a: "Patient demand that could keep pace with its expansion, with inquiries growing faster than ad spend." },
      { q: "Why focus on treatment searches?", a: "In healthcare every wrong click is expensive. People searching for a specific treatment are close to booking, so the spend goes to them rather than to general awareness." },
      { q: "What role did proof play?", a: "Campaigns featured real doctors and real outcomes, because in healthcare proof converts better than creative." },
      { q: "What came out of the growth?", a: "Expansion to 13 outlets and a ₹15 Cr raise, alongside a 55% fall in cost per customer." },
    ],
    caseStudy: {
      sector: "Healthcare",
      client: "Assure Clinic",
      cardMetrics: [["9×", "revenue growth in 12 months"], ["+300%", "daily leads"]],
      summary:
        "As Assure expanded into new markets, we built a performance engine that raised patient inquiries and lowered acquisition costs, supporting its growth to 13 outlets and a ₹15 Cr raise.",
      metrics: [
        ["9×", "revenue growth in 12 months"],
        ["+300%", "daily leads"],
        ["−55%", "cost per customer"],
        ["3.4", "ROAS on Google and Meta"],
      ],
      tags: ["Performance marketing", "PPC", "Social campaigns"],
      quote: ["Noboru helped us attract more patients, reduce ad costs and grow our clinic.", "Dr. Priyanka, Assure Clinic"],
    },
    body: [
      {
        type: "lead",
        text: "Assure Clinic, a dermatology and hair-transplant brand, needed patient demand to keep pace with its expansion. In twelve months revenue grew 9 times, daily leads rose 300% and cost per customer fell 55%.",
      },
      { type: "h2", text: "The challenge" },
      {
        type: "p",
        text: "Healthcare marketing punishes waste: every wrong click is expensive, and trust decides who a patient calls. Assure was expanding into new cities and needed inquiries to grow faster than ad spend.",
      },
      { type: "h2", text: "What we did" },
      {
        type: "ul",
        items: [
          "A performance engine across Google and Meta, tuned city by city.",
          "PPC built around high-intent treatment searches, not generic awareness.",
          "Social campaigns with real doctors and real outcomes, because proof converts in healthcare.",
        ],
      },
      { type: "h2", text: "The results" },
      {
        type: "ul",
        items: [
          "Revenue grew 9x in twelve months.",
          "Daily leads rose 300% while cost per customer fell 55%.",
          "Campaigns held a 3.4 ROAS on Google and Meta.",
          "The growth supported expansion to 13 outlets and a \u20b915 Cr raise.",
        ],
      },
      { type: "h2", text: "Key takeaways" },
      {
        type: "ul",
        items: [
          "In healthcare, intent beats reach: a hundred right clicks outperform a million wrong ones.",
          "Falling acquisition cost is what lets growth fund itself.",
          "Proof sells: real doctors and real outcomes convert better than any creative.",
        ],
      },
    ],
  },
  {
    slug: "case-study-ev-launch",
    title: "Powering the digital launch behind 5,000 EV bookings in 4 days",
    category: "Case Studies",
    date: "Electric mobility",
    publishedAt: "2025-06-01",
    readTime: "7 min read",
    excerpt: "9× return on ad spend, −62% cost per lead.",
    metaDescription: "How a digital launch behind 5,000 EV bookings in four days was built: 9× return on ad spend and 62% lower cost per lead.",
    image: "/images/life-3.jpg",
    kicker: "Case Studies",
    summary: "What made it work: a booking platform built around one job, with a deposit taken in minutes, and campaigns sequenced from awareness to booking, with conversion work on every step.",
    faqs: [
      { q: "What was the hardest part?", a: "There was no brand, no bookings platform, no existing demand and a fixed launch date. Identity to checkout had to be built and filled within one run-up." },
      { q: "Why was the booking platform built around one job?", a: "It takes a deposit in minutes. In a new category, reducing friction converted better than raising volume." },
      { q: "What did the launch prove?", a: "Early proof of demand. The company went on to attract a $50M strategic investment." },
      { q: "What is the main lesson?", a: "A launch is a system. Brand, platform and campaigns fail separately and win together." },
    ],
    caseStudy: {
      sector: "Electric mobility",
      client: "EV launch",
      cardMetrics: [["9×", "return on ad spend"], ["−62%", "cost per lead"]],
      summary:
        "Build trust in a new category, create nationwide demand and convert it into bookings. We built the brand, the booking platform and the launch campaigns, and the company went on to attract a $50M strategic investment.",
      metrics: [
        ["9×", "return on ad spend"],
        ["−62%", "cost per lead"],
        ["18M+", "impressions"],
        ["+65%", "brand search"],
      ],
      tags: ["Brand identity", "Booking platform", "Launch campaigns", "CRO"],
    },
    body: [
      {
        type: "lead",
        text: "A new electric mobility brand had to earn trust in a category most Indians had never bought into, and convert it fast. The launch took 5,000 bookings in 4 days at a 9\u00d7 return on ad spend.",
      },
      { type: "h2", text: "The challenge" },
      {
        type: "p",
        text: "No brand, no bookings platform, no existing demand, and a launch date. Everything from identity to checkout had to be built, then filled, in one run-up.",
      },
      { type: "h2", text: "What we did" },
      {
        type: "ul",
        items: [
          "Brand identity built for a first-time category: simple claims, visible proof.",
          "A booking platform designed around one job, taking a deposit in minutes.",
          "Launch campaigns sequenced from awareness to booking, with CRO on every step.",
        ],
      },
      { type: "h2", text: "The results" },
      {
        type: "ul",
        items: [
          "5,000 bookings in the first 4 days.",
          "9\u00d7 return on ad spend, with cost per lead down 62%.",
          "18M+ impressions and brand search up 65%.",
          "The company went on to attract a $50M strategic investment.",
        ],
      },
      { type: "h2", text: "Key takeaways" },
      {
        type: "ul",
        items: [
          "A launch is a system: brand, platform and campaigns fail separately, win together.",
          "In a new category, reducing friction converts better than raising volume.",
          "Early proof of demand is what investors actually buy.",
        ],
      },
    ],
  },
  {
    slug: "case-study-lushful",
    title: "Building a D2C brand from zero to ₹2.5 Cr ARR",
    category: "Case Studies",
    date: "D2C",
    publishedAt: "2025-05-01",
    readTime: "7 min read",
    excerpt: "₹20L+ monthly revenue, +446% monthly orders.",
    image: "/images/life-1.jpg",
    kicker: "Case Studies",
    summary: "What made it work: a website and apps built for reorders, every marketing channel required to pay its way, and retention handled in operations and CRM.",
    faqs: [
      { q: "Why is D2C food hard?", a: "It is a margin game against much larger players. A new brand has to win trust on the first order and make money on the repeat." },
      { q: "What was the approach to repeat orders?", a: "The website and apps were built for reorders, and the CRM and operations were set up to support retention." },
      { q: "Which channels were used?", a: "Search, social, email and WhatsApp, each judged on whether it paid its way." },
      { q: "What changed in the numbers?", a: "Monthly orders rose 446%, average order value rose 87%, and 57% of customers came back." },
    ],
    caseStudy: {
      sector: "D2C",
      client: "Lushful",
      logo: "/brand-logos/case-lushful.png",
      cardMetrics: [["₹20L+", "monthly revenue"], ["+446%", "monthly orders"]],
      summary:
        "One journey, end to end: brand foundation, website and apps, growth across search, social, email and WhatsApp, and the operations underneath.",
      metrics: [
        ["₹20L+", "monthly revenue"],
        ["+446%", "monthly orders"],
        ["+87%", "average order value"],
        ["57%", "customer retention"],
      ],
      tags: ["Brand and packaging", "Web and apps", "SEO and ads", "CRM and ops"],
      quote: ["They became an extension of the internal team.", "Neelabh Singh, Co-founder, Lushful"],
    },
    body: [
      {
        type: "lead",
        text: "Lushful is a D2C food brand built from zero: brand, website, apps, growth and operations, one journey end to end. It reached \u20b92.5 Cr ARR with \u20b920L+ monthly revenue and 57% customer retention.",
      },
      { type: "h2", text: "The challenge" },
      {
        type: "p",
        text: "D2C food is a margin game played against giants. A new brand has to win trust on the first order and make money on the repeat, or the economics never work.",
      },
      { type: "h2", text: "What we did" },
      {
        type: "ul",
        items: [
          "Brand and packaging that earn the first order on the shelf and the screen.",
          "A website and apps built for reorders, not just first purchases.",
          "Growth across search, social, email and WhatsApp, each channel paying its way.",
          "CRM and operations underneath, because retention is an operations problem too.",
        ],
      },
      { type: "h2", text: "The results" },
      {
        type: "ul",
        items: [
          "\u20b920L+ monthly revenue, \u20b92.5 Cr ARR.",
          "Monthly orders up 446% and average order value up 87%.",
          "57% customer retention, rare in D2C food.",
        ],
      },
      { type: "h2", text: "Key takeaways" },
      {
        type: "ul",
        items: [
          "In D2C the first order is marketing; the second order is the business.",
          "Retention is built in operations and CRM, not in ads.",
          "Owning the full stack, brand to delivery, is what protects the margin.",
        ],
      },
    ],
  },
  {
    slug: "case-study-pizza-hut",
    title: "Cutting Pizza Hut's cost per lead by almost two-thirds, and growing sales 70%",
    category: "Case Studies",
    date: "Paid ads",
    publishedAt: "2026-12-14",
    readTime: "4 min read",
    excerpt: "Cost per lead cut from $145 to $52, sales up 70%.",
    image: "/images/life-2.jpg",
    kicker: "Case Studies",
    summary: "Paid media rebuilt around cost per lead and sales, tracked over twelve months.",
    faqs: [
      { q: "What was the starting problem?", a: "Leads were expensive, at $145 each, and the spend was not turning into enough sales." },
      { q: "What changed?", a: "Campaigns were rebuilt around cost per lead and sales, and tested and optimised over twelve months." },
      { q: "What were the results?", a: "Cost per lead fell from $145 to $52, and sales rose 70%." },
    ],
    caseStudy: {
      sector: "Food and beverage",
      client: "Pizza Hut",
      logo: "/brand-logos/case-pizza-hut.png",
      cardMetrics: [["$52", "cost per lead (from $145)"], ["+70%", "sales"]],
      summary: "Paid media rebuilt around cost per lead and sales, tracked over twelve months.",
      metrics: [
        ["$145 to $52", "cost per lead"],
        ["+70%", "sales"],
        ["12 months", "time frame"],
      ],
      tags: ["Paid ads", "Lead generation", "Sales tracking"],
    },
    body: [
      {
        type: "lead",
        text: "Pizza Hut's paid media was producing expensive leads that did not turn into enough sales. Over twelve months, we rebuilt the campaigns around cost per lead and sales, and cut the cost per lead from $145 to $52 while growing sales by 70%.",
      },
      { type: "h2", text: "The challenge" },
      { type: "p", text: "Leads were costing $145 each, and the spend was not converting into enough sales to justify it." },
      { type: "h2", text: "The results" },
      {
        type: "ul",
        items: [
          "Cost per lead down from $145 to $52.",
          "Sales up 70% over twelve months.",
        ],
      },
    ],
  },
  {
    slug: "case-study-one-travel",
    title: "Growing One Travel's sales tenfold with paid ads across three markets",
    category: "Case Studies",
    date: "Paid ads",
    publishedAt: "2026-12-14",
    readTime: "4 min read",
    excerpt: "10x sales, cost per lead cut from $185 to $85.",
    image: "/images/life-4.jpg",
    kicker: "Case Studies",
    summary: "Paid campaigns across the US, UK and India, built to grow sales and lower cost per lead.",
    faqs: [
      { q: "Which markets did the campaigns cover?", a: "The US, UK and India, run as one global programme." },
      { q: "What changed in the numbers?", a: "Sales grew 10x, and cost per lead fell from $185 to $85." },
    ],
    caseStudy: {
      sector: "Travel",
      client: "One Travel",
      cardMetrics: [["10x", "sales"], ["$85", "cost per lead (from $185)"]],
      summary: "Paid campaigns across the US, UK and India, built to grow sales and lower cost per lead.",
      metrics: [
        ["10x", "sales"],
        ["$185 to $85", "cost per lead"],
        ["US, UK, India", "markets"],
      ],
      tags: ["Paid ads", "Global campaigns", "Sales growth"],
    },
    body: [
      {
        type: "lead",
        text: "One Travel grew sales tenfold by running paid campaigns across the US, UK and India, and cut its cost per lead from $185 to $85.",
      },
      { type: "h2", text: "The results" },
      {
        type: "ul",
        items: [
          "Sales up 10x.",
          "Cost per lead down from $185 to $85.",
          "Campaigns run across the US, UK and India.",
        ],
      },
    ],
  },
  {
    slug: "case-study-sony",
    title: "Lowering Sony's cost per acquisition in the US market while growing order volume",
    category: "Case Studies",
    date: "Paid ads",
    publishedAt: "2026-12-14",
    readTime: "3 min read",
    excerpt: "10% lower cost per acquisition, 30% more orders in the US.",
    image: "/images/life-5.jpg",
    kicker: "Case Studies",
    summary: "Paid campaigns in the US market, tuned for lower cost per acquisition and higher order volume.",
    faqs: [
      { q: "Which market was this for?", a: "The US market." },
      { q: "What were the results?", a: "Cost per acquisition fell 10%, and order volume rose 30%." },
    ],
    caseStudy: {
      sector: "Consumer electronics",
      client: "Sony",
      logo: "/brand-logos/case-sony.png",
      cardMetrics: [["-10%", "cost per acquisition"], ["+30%", "order volume"]],
      summary: "Paid campaigns in the US market, tuned for lower cost per acquisition and higher order volume.",
      metrics: [
        ["-10%", "cost per acquisition"],
        ["+30%", "order volume"],
      ],
      tags: ["Paid ads", "US market", "Order growth"],
    },
    body: [
      {
        type: "lead",
        text: "In the US market, Sony's paid campaigns cut the cost per acquisition by 10% and grew order volume by 30%.",
      },
      { type: "h2", text: "The results" },
      {
        type: "ul",
        items: [
          "Cost per acquisition down 10%.",
          "Order volume up 30%.",
        ],
      },
    ],
  },
];

export const CASE_STUDIES = ARTICLES.filter((a) => a.caseStudy);

/** Label under the card: "Business · 5 Oct" or "Case study · AgriTech". */
export function articleMeta(a: Article): string {
  return a.caseStudy ? `Case study · ${a.caseStudy.sector}` : `${a.category} · ${a.date}`;
}

/**
 * Split a title at the first ": " or "? " so the second half renders in
 * italic serif, exactly as the design does.
 */
export function splitTitle(title: string): { head: string; tail: string | null } {
  const m = title.match(/^(.*?[:?])\s(.+)$/);
  if (!m) return { head: title, tail: null };
  return { head: m[1] + " ", tail: m[2] };
}

export function articleHref(slug: string): string {
  return `/knowledge-hub/${slug}`;
}
