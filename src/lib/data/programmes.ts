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
    heading: "From idea to *first paying customers.*",
    body:
      "Twelve weeks with me, one to one. Built on what worked when I launched my own businesses, for aspiring entrepreneurs and business owners who want a clear plan.",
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
  coachingFit: {
    heading: "Is this *you?*",
    body: "Built for people about to start. Not for everyone.",
  },
  coachingNotFit: {
    heading: "It is not for *you if.*",
    body: "",
  },
  coachingStages: {
    heading: "How the 12 weeks *work.*",
    body: "Three stages. Each one ends with something you can show.",
  },
  coachingIncluded: {
    heading: "What *you get.*",
    body: "",
  },
  coachingFaq: {
    heading: "Questions founders *ask first.*",
    body: "",
  },
  coachingCoach: {
    heading: "I have built the businesses *I coach you on.*",
    body:
      "I am Anjan Prasad. I started Lushful, Filing Buddy and Noboru World, and spent 16+ years building brands before that. I do not teach theory. Every week we work on your business, with the same checks I use on mine: will people pay, does it make money, can it run without you.",
  },
  coachingTerms: {
    heading: "Clear *terms.*",
    body:
      "A 30-day money-back guarantee applies to programmes booked for a minimum of 12 weeks, subject to terms and conditions.",
  },
  coachingApply: {
    heading: "Tell me what you are *building.*",
    body:
      "Five questions, about four minutes. I read every application myself. If it is a fit, we talk for 20 minutes before anything is paid.",
  },
  workshopsHero: {
    heading: "Can your idea *become a business?*",
    body:
      "Live online group workshops for people working a job, aspiring entrepreneurs and anyone planning to start their own business. 60 to 90 minutes. Bring the idea, and leave knowing what to test first.",
  },
  workshopsParts: {
    heading: "The evening, *in three parts.*",
    body: "",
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
    heading: "Bring *your idea.*",
    body:
      "Tell me a line about it so I can plan the session around the room. You will get the joining link and payment details by email.",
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

/** Who the programme is for, and who it is not for (shown as two lists). */
export const COACHING_FIT: Item[] = [
  { title: "You have an idea you keep coming back to" },
  { title: "You can give it 6 to 8 hours a week" },
  { title: "You want revenue first, not funding first" },
  { title: "You want honest answers, even hard ones" },
];

export const COACHING_NOT_FIT: Item[] = [
  { title: "You want a course to watch on your own time" },
  { title: "You want someone to build it for you" },
  { title: "You are looking for a quick win" },
];

/** The three stages of the 12 weeks; text holds what each stage ends with. */
export const COACHING_STAGES: Item[] = [
  { title: "Weeks 1 to 4 · Shape it", text: "We test the idea against real buyers and real numbers before you spend on it. You leave with a business you can explain in one line." },
  { title: "Weeks 5 to 8 · Set it up", text: "Pricing, the offer, the paperwork and the first way to reach customers. You leave with a ready offer and a launch plan." },
  { title: "Weeks 9 to 12 · Sell it", text: "We go to market together and fix what the first customers tell us. You leave with your first paying customers." },
];

export const COACHING_INCLUDED: Item[] = [
  { title: "12 weekly calls with me", text: "One hour, one to one. Never handed off to a junior." },
  { title: "Direct line between calls", text: "Message me when a decision cannot wait a week." },
  { title: "My working templates", text: "The pricing, offer and launch sheets I use in my own businesses." },
  { title: "A written plan each stage", text: "You always know what to do next and why." },
  { title: "Introductions where useful", text: "To people in my network, when it helps your business." },
  { title: "A 90 day plan at the end", text: "So you keep going after the programme ends." },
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

/** The Founder's Evening, in three parts. */
export const WORKSHOP_PARTS: Item[] = [
  { title: "First 40 minutes · How I test an idea", text: "The checks I run before putting money into any business." },
  { title: "Next 50 minutes · Your ideas, live", text: "A few attendees share theirs and we test them together." },
  { title: "Last 30 minutes · Open questions", text: "Ask me anything about starting up." },
];

export const WORKSHOP_RECEIVE: Item[] = [
  { title: "A one-page idea test you can reuse" },
  { title: "The first thing to try this week" },
  { title: "A recording of the session" },
];
