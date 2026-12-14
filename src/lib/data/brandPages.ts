import { HAS_TILE, logoSrc, tileSrc } from "./brands";

/**
 * One page per brand Anjan has built, led or advised. Shown under the
 * "Brands" menu, each as a one-page case study with a link out to the
 * brand's own website. Facts here mirror the About page and the Knowledge
 * Hub case studies; anything not yet verified is left out rather than
 * invented, and `draft` pages say so plainly.
 */
export type BrandKind = "founded" | "advised" | "career";

export interface BrandPage {
  slug: string;
  name: string;
  kind: BrandKind;
  /** Anjan's relationship with the brand, e.g. "Founder & CEO". */
  role: string;
  /** Sector line under the name. */
  sector: string;
  /** One-sentence headline for the page. */
  headline: string;
  /** Two or three short paragraphs. */
  story: string[];
  /** What Anjan did or does, as short bullets. */
  work: string[];
  /** Verified numbers only. */
  metrics?: [string, string][];
  /** Knowledge Hub case studies that belong to this brand. */
  cases?: string[];
  /** The brand's own website, when known. */
  website?: string;
  /** Pull quote, when there is a real one. */
  quote?: [string, string];
  /** The problem as it stood when the work began. */
  challenge?: string;
  /** What came out of it, as short bullets. Verified only. */
  results?: string[];
  /** Wide image for the top of the page (public path or URL). */
  cover?: string;
  /**
   * Gallery: product, team, place. Drop the files in public/brands/<slug>/
   * and list them here, e.g.
   *   photos: [{ src: "/brands/lushful/farm.jpg", alt: "At the farm", caption: "Sourcing starts at the farm." }]
   * Set `placeholder: true` on stand-ins so the page flags them.
   */
  photos?: { src: string; alt: string; caption?: string; placeholder?: boolean }[];
  /** What the experience taught Anjan, in his words. The human part. */
  lesson?: string;
  /** Short first-person note that closes the page. */
  note?: string;
  /** Year the relationship started, when known. */
  since?: string;
  /** True while the page is a short summary rather than a full case study. */
  draft?: boolean;
  /** Story not written yet: shown in the menu as "Coming soon", with a coming-soon page. */
  comingSoon?: boolean;
}

export const BRAND_PAGES: BrandPage[] = [
  {
    slug: "noboru-world",
    name: "Noboru World",
    kind: "founded",
    role: "Founder & CEO",
    sector: "Growth and performance marketing",
    headline: "The company I left a salary to start, and made almost every mistake in.",
    story: [
      "Noboru World is where I stopped helping other people build businesses and built my own. I started it with more confidence than clarity: I hired too fast, priced too low, said yes to the wrong clients and worried about payroll more nights than I'd like to admit.",
      "Slowly, we figured it out. Today Noboru runs growth for brands from first-customer startups to Fortune 500 teams, and the work in the case studies below came out of it.",
    ],
    work: [
      "Performance marketing across Google and Meta, with cost per customer as the number that matters",
      "Launch campaigns, booking platforms and conversion work for new categories",
      "Brand, web and growth for D2C businesses, end to end",
      "Digital experience and technical SEO for enterprise teams",
    ],
    challenge:
      "Year one was the classic first-business problem: plenty of work, thin margins, and no clear answer to which clients were worth keeping. Growth looked fine on revenue and terrible on cash.",
    results: [
      "A growth practice that now serves clients from first-customer startups to Fortune 500 teams",
      "Case studies with real numbers: 9× revenue for a dermatology chain, 5,000 EV bookings in four days",
      "The operating lessons that every business I've advised since has benefited from",
    ],
    cases: ["case-study-assure-clinic", "case-study-ev-launch"],
    website: "https://noboruworld.com",
    lesson:
      "A business isn't the idea or the logo. It's whether people pay you, again and again, at a price that leaves something over. Noboru taught me that the expensive way, and it's the first thing I check in any business I advise now.",
    note: "If you're where I was in year one of Noboru, more confidence than clarity, that's exactly the conversation I like having.",
  },
  {
    slug: "lushful",
    name: "Lushful",
    kind: "founded",
    role: "Co-founder & Managing Director",
    sector: "D2C, farm to kitchen",
    headline: "A food brand built from zero to ₹2.5 Cr ARR, one decision at a time.",
    story: [
      "I co-founded Lushful, a food brand that goes from farm to doorstep, and I run it as Managing Director. That means I own the unit economics, not just the brand.",
      "We built it in one continuous journey: brand foundation and packaging, the website and apps, growth across search, social, email and WhatsApp, and the operations underneath all of it.",
    ],
    work: [
      "Brand foundation and packaging",
      "Website, apps and the order and delivery operations behind them",
      "Growth across SEO, paid search and social, email and WhatsApp",
      "Retention: the repeat customer, not the first one, is the business",
    ],
    metrics: [
      ["+446%", "monthly orders"],
      ["+87%", "average order value"],
      ["57%", "customer retention"],
    ],
    photos: [
      {
        src: "/brands/lushful/farm-team.jpg",
        alt: "Anjan with two members of the farm team, holding fresh greens in the field",
        caption: "Farm to doorstep: straight from the field, with the farmers we work with.",
      },
    ],
    challenge:
      "I started a food brand from zero, with farmers on one side and a crowded D2C market on the other, and I had to make the unit economics work before the marketing budget did.",
    results: [
      "₹2.5 Cr ARR, from a standing start",
      "Monthly orders up 446% and average order value up 87%",
      "57% of customers come back, which is where the business actually lives",
    ],
    cases: ["case-study-lushful"],
    quote: ["They became an extension of the internal team.", "Neelabh Singh, Co-founder, Lushful"],
    lesson:
      "Retention is the whole game in D2C. The first order is marketing; the third order is a business. Every decision I made that worked was really a decision about the third order.",
    note: "Running a food brand with farmers on one side and customers on the other keeps me honest about margins. It's why I ask founders about unit economics before anything else.",
  },
  {
    slug: "filing-buddy",
    name: "Filing Buddy",
    kind: "founded",
    role: "CEO",
    sector: "Compliance and company filings",
    headline: "A compliance business I run as CEO today: boring on purpose, profitable by design.",
    story: [
      "Filing Buddy handles the compliance and filings that every Indian business has to get right and nobody wants to think about. I run it as CEO.",
      "It is the least glamorous of the businesses I've built and the one that taught me the most about recurring revenue, process and the value of doing dull things reliably.",
    ],
    work: [
      "Running the business day to day as CEO",
      "Pricing and packaging recurring compliance services",
      "Building process so the work is done the same way every time",
    ],
    lesson:
      "Boring businesses are underrated. Recurring revenue, a clear process and customers who stay because you never miss a deadline. There's no story to tell at a dinner party, and that's exactly why it works.",
    draft: true,
  },
  {
    slug: "pinkfly",
    name: "Pinkfly",
    kind: "founded",
    role: "Founder",
    sector: "Community for women founders",
    headline: "A community connecting women founders to people, knowledge, and opportunities to build and grow.",
    story: [
      "Women are building, taking risks, creating businesses and proving what’s possible every day.",
      "We started Pinkfly to make that journey more connected — bringing women founders closer to the people, knowledge, mentorship and opportunities that can help them go further.",
    ],
    work: [
      "In-Person Meetups & Startup Launches: Real rooms, real conversations with local female founders and investors.",
      "Virtual Mastermind Circles: Small, focused peer groups that keep you accountable and moving forward.",
      "Expert Business Webinars: Learn the exact skills you need to scale, from funding strategies to marketing.",
      "Direct guidance from women leaders who have successfully navigated the startup journey.",
    ],
    website: "https://www.pinkfly.org",
    lesson: "Because women building businesses deserve a community that believes in them.",
    note: "Join a growing community of women founders, connect with the right people, and get access to events, mentorship, and resources - completely free.",
  },
  {
    slug: "auxman",
    name: "Auxman Advisors",
    kind: "founded",
    role: "Founder",
    sector: "Business advisory, compliance and finance",
    headline: "Built for the founder, by a founder: so every dream worth building becomes a real business.",
    story: [
      "I have spent my career building brands and businesses, and I have watched too many good ideas die before they ever became companies. Not because the idea was weak, but because the founder was alone. Registration, GST, TDS, ROC dates, notices, books: nobody sits them down and walks them through it.",
      "Ask any founder what running a business really feels like and you hear the same three things. Compliance never ends. No one owns the file: the CA, the bookkeeper and the GST person each do one part, and the founder chases all of them. And the books get updated only at return time, so nobody sees the cash or the margins until it is too late.",
      "Most firms are built to tick boxes and meet deadlines. I wanted to build the opposite: a partner that stays with a founder from the first idea to a running, growing company. That is why I started Auxman. My mission is simple. It does not matter where you come from. If you dream of building something of your own, we will help you make it real.",
    ],
    work: [
      "Built it for founders, by a founder. Auxman walks with you from the idea, to registration, through the first year and into growth. One partner the whole way, not a new vendor at every step.",
      "One accountable team for everything. Registration, compliance, accounting, tax, GST, legal and business advisory under one roof: 150+ services, with a named expert who owns your file and answers for it.",
      "Expert-led, AI-enabled. A live system tracks every ROC, GST and TDS date, and your team is a WhatsApp message away. You stop chasing paperwork and get back to building.",
      "Advice that goes beyond the tick mark. Books that help you make decisions, clear reports on cash and margins, and advisory for the next stage of growth, starting in Maharashtra and going across India.",
    ],
    quote: ["At Auxman, if we hold your hand once, we will get you across the line.", "Anjan Prasad, Founder, Auxman Advisors"],
    lesson: "No dream is too small, and no idea is too early. What most founders lack is not ambition. It is someone who stays. A business is not built on the day it gets registered: it is built in the hundreds of small decisions after that, and that is exactly where founders need someone in their corner.",
    note: "No dream is too small. If your idea has potential.",
  },
  {
    slug: "fundamentals",
    name: "Fundamental",
    kind: "founded",
    role: "Founder",
    sector: "Practitioner-led learning",
    headline: "That's why I built Fundamental: practitioner-led learning where the focus isn't just on what you know, but on what you can actually do.",
    story: [
      "For over a decade, I've been on the other side of the hiring table — interviewing candidates, advising businesses and building as a founder.",
      "One interview stayed with me. A bright MBA graduate could explain every marketing framework, but struggled when I asked her to plan a month of marketing for a café.",
      "It wasn't a question of intelligence or effort. It was the gap between knowing the theory and knowing how to apply it.",
    ],
    work: [
      "Small batches. Live sessions. A real brief every week, with feedback you can act on.",
      "Visiting faculty at IMT Ghaziabad, BML Munjal University and IIFT, teaching digital marketing and strategy to future professionals.",
      "Hands-on experience in search, social and display marketing, driving measurable business results across global markets.",
    ],
    website: "https://www.fundamental.institute/about",
    lesson: "Students learn fastest when they work on something real, and someone from the industry reviews it honestly.",
    note: "We'll always tell you the truth about your work — because the industry will, too.",
  },
  {
    slug: "sapiens",
    comingSoon: true,
    name: "Sapiens",
    kind: "founded",
    role: "Founder",
    sector: "Venture",
    headline: "A business I founded. The full story is coming to this page.",
    story: ["Sapiens is one of the businesses I founded. Its page will follow the same shape as the rest: the real problem, what we tried, what worked and what I'd do differently."],
    work: ["Founder"],
    draft: true,
  },
  {
    slug: "assure-clinic",
    name: "Assure Clinic",
    kind: "advised",
    role: "Growth partner, through Noboru World",
    sector: "Healthcare · dermatology and hair transplant",
    headline: "Nine times the revenue in twelve months, with the cost per patient falling, not rising.",
    story: [
      "Assure was expanding into new cities and needed patient inquiries to grow faster than ad spend. Healthcare marketing punishes waste: every wrong click is expensive, and trust decides who a patient calls.",
      "We built a performance engine across Google and Meta, tuned city by city, around high-intent treatment searches rather than generic awareness, and put real doctors and real outcomes in the creative, because proof is what converts in healthcare.",
    ],
    work: [
      "Performance engine across Google and Meta, tuned city by city",
      "PPC built around high-intent treatment searches, not awareness",
      "Social campaigns with real doctors and real outcomes",
    ],
    metrics: [
      ["9×", "revenue growth in 12 months"],
      ["+300%", "daily leads"],
      ["−55%", "cost per customer"],
      ["3.4", "ROAS on Google and Meta"],
    ],
    challenge:
      "Patient inquiries had to grow faster than ad spend while the brand opened in new cities. In healthcare every wrong click is expensive, and trust decides who a patient calls.",
    results: [
      "Revenue grew 9× in twelve months",
      "Daily leads up 300% while cost per customer fell 55%",
      "3.4 ROAS held on Google and Meta",
      "Growth supported expansion to 13 outlets and a ₹15 Cr raise",
    ],
    cases: ["case-study-assure-clinic"],
    quote: ["Noboru helped us attract more patients, reduce ad costs and grow our clinic.", "Dr. Priyanka, Assure Clinic"],
    lesson:
      "In healthcare, intent beats reach. A hundred right clicks outperform a million wrong ones, and falling acquisition cost is what lets growth fund itself. The growth supported expansion to 13 outlets and a ₹15 Cr raise.",
  },
];

export function brandPage(slug: string): BrandPage | undefined {
  return BRAND_PAGES.find((b) => b.slug === slug);
}

/** Brands that ship a colour logo file but no white tile. */
const COLOUR_ONLY = new Set(["pinkfly", "auxman", "fundamentals", "sapiens"]);

/**
 * Local logo path for brand pages and menus. The white tile carries the
 * brand's true colours; the page knocks its white out with a multiply blend
 * so the mark sits transparently on the off-white. Brands with no tile use
 * their transparent colour file. Undefined when no file exists.
 */
/** Brands whose wall files are light variants; these page files carry the true colours. */
const PAGE_LOGO: Record<string, string> = { auxman: "/brand-logos/auxman-page.png" };

export function brandLogo(slug: string): string | undefined {
  if (PAGE_LOGO[slug]) return PAGE_LOGO[slug];
  if (HAS_TILE.has(slug)) return tileSrc(slug);
  if (COLOUR_ONLY.has(slug)) return logoSrc(slug, true);
  return undefined;
}

export const BRAND_KIND_LABEL: Record<BrandKind, string> = {
  founded: "Built and led",
  advised: "Advised",
  career: "Worked at",
};
