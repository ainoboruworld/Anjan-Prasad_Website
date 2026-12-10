import type { Metadata } from "next";
import { pageMetadata } from "@/lib/sanity";
import { Signature } from "@/components/ui/Signature";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { WebPageSchema } from "@/components/seo/WebPageSchema";
import { getSections, secHeading, splitEm } from "@/lib/sanity";
import { PAGE_TEXT } from "@/lib/data/programmes";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await pageMetadata("Weekly letter", { title: "The weekly letter", description: "The weekly letter from Anjan Prasad on starting, running and growing a business. One email a week, and you can unsubscribe at any time." })),
    alternates: { canonical: "/newsletter" },
  };
}

/** The weekly letter: text is editable in Sanity; built-in copy is the fallback. */
export default async function NewsletterPage() {
  const sec = await getSections();
  const hero = sec["newsletter-hero"];
  const heroHead = secHeading(hero, splitEm(PAGE_TEXT.newsletterHero.heading));
  const subscribe = sec["newsletter-subscribe"];
  const subHead = secHeading(subscribe, splitEm(PAGE_TEXT.newsletterSubscribe.heading));

  return (
    <main className="pg on" data-p="newsletter" id="main">
      <WebPageSchema path="/newsletter" name="The weekly letter" description="The weekly letter from Anjan Prasad on starting, running and growing a business. One email a week, and you can unsubscribe at any time." />
      <header className="ph1">
        <div className="wrap">
          <span className="lab">The weekly letter</span>
          <h1>
            {heroHead.plain}
            {heroHead.em && <em>{heroHead.em}</em>}
          </h1>
          <p>{hero?.body ?? PAGE_TEXT.newsletterHero.body}</p>
        </div>
      </header>

      <section className="sec apply" id="subscribe">
        <div className="wrap">
          <div className="al">
            <span className="lab">Subscribe</span>
            <h2>
              {subHead.plain}
              {subHead.em && <em>{subHead.em}</em>}
            </h2>
            <p>{subscribe?.body ?? PAGE_TEXT.newsletterSubscribe.body}</p>
            <Signature />
          </div>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}
