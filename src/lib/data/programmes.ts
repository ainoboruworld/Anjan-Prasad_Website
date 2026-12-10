/**
 * Built-in text for the Business Coaching, Workshops and Newsletter pages.
 * The pages read these from editable Sanity sections and fall back to this
 * text when a section is empty. The cms-seed route writes the same text into
 * Sanity, so editors start from what is live today.
 *
 * Headings use *asterisks* around the italic part, the same as the Studio.
 */

export interface Item {
  title: string;
  text?: string;
}

/** A Sanity list (items) when it has entries; otherwise the built-in list. */
export function listFrom(
  sec: { hidden?: boolean; items?: { title?: string; text?: string }[] } | undefined,
  fallback: Item[]
): Item[] {
  if (sec?.hidden) return [];
  const cms = (sec?.items ?? [])
    .filter((x) => x.title?.trim())
    .map((x) => ({ title: x.title!.trim(), text: x.text?.trim() || undefined }));
  return cms.length ? cms : fallback;
}

export const PAGE_TEXT = {
  coachingHero: {
    heading: "Structured guidance, *week by week.*",
    body:
      "One-to-one coaching for aspiring entrepreneurs and business owners who want to build, manage and improve their business on a clear plan.",
  },
  coachingFunctions: {
    heading: "Reviewed *together.*",
    body:
      "Depending on the business, some areas need more attention than others. The programme does not follow a fixed checklist for every business.",
  },
  coachingReceive: {
    heading: "Every *session counts.*",
    body: "Outcome: a stronger business structure, better decision-making and a clear direction for growth.",
  },
  coachingTerms: {
    heading: "Clear *terms.*",
    body:
      "A 30-day money-back guarantee applies to programmes booked for a minimum of 12 weeks, subject to terms and conditions.",
  },
  coachingApply: {
    heading: "Tell me where the *business is.*",
    body:
      "Your business or idea, how long you have been operating, your biggest challenges, and what you want to achieve in the next 12 weeks. I reply myself within 3–4 working days.",
  },
  workshopsHero: {
    heading: "Start or grow a business, *step by step.*",
    body:
      "Live online group workshops for people working a job, aspiring entrepreneurs and anyone planning to start their own business. 60–90 minutes.",
  },
  workshopsDetails: {
    heading: "Built for *the room.*",
    body: "",
  },
  workshopsTopics: {
    heading: "Two *questions.*",
    body: "",
  },
  workshopsReceive: {
    heading: "Something you can *use on Monday.*",
    body: "Outcome: understand the fundamentals of starting or growing a business and the steps involved.",
  },
  workshopsEnquire: {
    heading: "Which workshop *would you like?*",
    body:
      "Tell me which workshop you would like to attend and what you are doing now. I reply within five working days.",
  },
  newsletterHero: {
    heading: "One letter a week, *on the decisions that matter.*",
    body:
      "Practical notes from Anjan Prasad on starting, running and growing a business. Written for people building something, not for people who want to be motivated for five minutes.",
  },
  newsletterSubscribe: {
    heading: "Get the letter *in your inbox.*",
    body: "Add your name and email. You can unsubscribe from any email, at any time.",
  },
} as const;

export const COACHING_FUNCTIONS: Item[] = [
  { title: "Marketing", text: "Brand positioning, marketing strategy, customer acquisition and retention" },
  { title: "Sales", text: "Sales strategy, lead management, conversions and customer retention" },
  { title: "Revenue Optimisation", text: "Pricing, revenue models, profitability and new opportunities" },
  { title: "Finance", text: "Financial planning, cash flow, budgeting and cost management" },
  { title: "Human Resources", text: "Recruitment, team structure, performance and delegation" },
  { title: "Operations", text: "Processes, workflow management and efficiency" },
  { title: "Logistics & Supply Chain", text: "Procurement, inventory, vendors and distribution" },
  { title: "Technology", text: "Technology adoption, automation and business tools" },
];

export const COACHING_RECEIVE: Item[] = [
  { title: "Initial business health assessment" },
  { title: "Evaluation of the eight core business functions" },
  { title: "Identification of areas for improvement" },
  { title: "Weekly one-to-one coaching" },
  { title: "Action points and accountability" },
  { title: "Progress reviews" },
  { title: "Final 90-day business growth roadmap" },
];

export const WORKSHOP_DETAILS: Item[] = [
  { title: "Live online group workshop", text: "Duration 60–90 minutes, with live Q&A." },
  {
    title: "Who it is for",
    text: "People currently working a job, aspiring entrepreneurs, and anyone who wants to start their own business.",
  },
];

export const WORKSHOP_TOPICS: Item[] = [
  { title: "How to Start a Business from Scratch", text: "A step-by-step understanding of starting and setting up a business." },
  { title: "How to Build and Grow a Business", text: "A step-by-step understanding of building and growing a business." },
];

export const WORKSHOP_RECEIVE: Item[] = [
  { title: "Practical business knowledge" },
  { title: "Step-by-step guidance" },
  { title: "Real business examples and case studies" },
  { title: "Live Q&A" },
  { title: "Workshop notes and key takeaways" },
];
