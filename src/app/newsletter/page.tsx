import type { Metadata } from "next";
import { Signature } from "@/components/ui/Signature";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { WebPageSchema } from "@/components/seo/WebPageSchema";

export const metadata: Metadata = {
  title: "The weekly letter",
  description:
    "The weekly letter from Anjan Prasad on starting, running and growing a business. One email a week, and you can unsubscribe at any time.",
  alternates: { canonical: "/newsletter" },
};

/** The weekly letter: a short page to subscribe, with the same form used across the site. */
export default function NewsletterPage() {
  return (
    <main className="pg on" data-p="newsletter" id="main">
      <WebPageSchema path="/newsletter" name="The weekly letter" description="The weekly letter from Anjan Prasad on starting, running and growing a business. One email a week, and you can unsubscribe at any time." />
      <header className="ph1">
        <div className="wrap">
          <span className="lab">The weekly letter</span>
          <h1>
            One letter a week, <em>on the decisions that matter.</em>
          </h1>
          <p>
            Practical notes from Anjan Prasad on starting, running and growing a business. Written for people building
            something, not for people who want to be motivated for five minutes.
          </p>
        </div>
      </header>

      <section className="sec apply" id="subscribe">
        <div className="wrap">
          <div className="al">
            <span className="lab">Subscribe</span>
            <h2>
              Get the letter <em>in your inbox.</em>
            </h2>
            <p>Add your name and email. You can unsubscribe from any email, at any time.</p>
            <Signature />
          </div>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}
