import type { Metadata } from "next";
import { Cta } from "@/components/ui/Cta";
import { HubExplorer } from "@/components/knowledge/HubExplorer";
import { getArticles, getSections } from "@/lib/sanity";
import { WebPageSchema } from "@/components/seo/WebPageSchema";
import { Faq } from "@/components/seo/Faq";
import { KNOWLEDGE_FAQS, faqsFrom } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "Knowledge Hub — Playbooks & field notes",
  description:
    "How profitable businesses are actually built, written to be used, not skimmed. Articles and case studies by Anjan Prasad.",
  alternates: { canonical: "/knowledge-hub" },
};

export const revalidate = 300;

export default async function KnowledgeHubPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const [{ cat }, articles, sec] = await Promise.all([searchParams, getArticles(), getSections()]);

  return (
    <main className="pg on" data-p="knowledge" id="main">
      <WebPageSchema path="/knowledge-hub" name="Knowledge Hub \u2014 Playbooks & field notes" description="How profitable businesses are actually built, written to be used, not skimmed. Articles and case studies by Anjan Prasad." />
      <HubExplorer articles={articles} initialCategory={cat} />

      <Faq
        items={faqsFrom(sec["knowledge-faq"], KNOWLEDGE_FAQS)}
        label="Questions about the hub"
        title={
          <>
            Before you <em>read on.</em>
          </>
        }
      />

      <section className="ask">
        <div className="wrap">
          <div>
            <span className="lab">Can&rsquo;t find it?</span>
            <h2>
              Ask me what <em>I haven&rsquo;t written yet.</em>
            </h2>
            <p>
              Most of these notes started as a question from a founder. If yours isn&rsquo;t here, send it. The good
              ones become the next article.
            </p>
          </div>
          <Cta href="/contact">Send me a question</Cta>
        </div>
      </section>
    </main>
  );
}
