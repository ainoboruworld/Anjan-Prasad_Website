import type { Metadata } from "next";
import { Cta } from "@/components/ui/Cta";
import { Signature } from "@/components/ui/Signature";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { WebPageSchema } from "@/components/seo/WebPageSchema";
import { getSections, secHeading, splitEm } from "@/lib/sanity";
import { PAGE_TEXT, COACHING_FUNCTIONS, COACHING_RECEIVE, listFrom } from "@/lib/data/programmes";

export const metadata: Metadata = {
  title: "Business Coaching",
  description:
    "One-to-one business coaching for aspiring entrepreneurs and business owners: a 12-week programme across eight core business functions.",
  alternates: { canonical: "/business-coaching" },
};

/** Business coaching: text and lists are editable in Sanity; built-in copy is the fallback. */
export default async function BusinessCoachingPage() {
  const sec = await getSections();
  const hero = sec["coaching-hero"];
  const heroHead = secHeading(hero, splitEm(PAGE_TEXT.coachingHero.heading));
  const functions = sec["coaching-functions"];
  const fnHead = secHeading(functions, splitEm(PAGE_TEXT.coachingFunctions.heading));
  const receive = sec["coaching-receive"];
  const rcHead = secHeading(receive, splitEm(PAGE_TEXT.coachingReceive.heading));
  const terms = sec["coaching-terms"];
  const tmHead = secHeading(terms, splitEm(PAGE_TEXT.coachingTerms.heading));
  const apply = sec["coaching-apply"];
  const apHead = secHeading(apply, splitEm(PAGE_TEXT.coachingApply.heading));
  const fnItems = listFrom(functions, COACHING_FUNCTIONS);
  const rcItems = listFrom(receive, COACHING_RECEIVE);

  return (
    <main className="pg on" data-p="advisory" id="main">
      <WebPageSchema path="/business-coaching" name="Business Coaching" description="One-to-one business coaching for aspiring entrepreneurs and business owners: a 12-week programme across eight core business functions." />
      <header className="ph1">
        <div className="wrap">
          <span className="lab">Programs · Business Coaching</span>
          <h1>
            {heroHead.plain}
            {heroHead.em && <em>{heroHead.em}</em>}
          </h1>
          <p>{hero?.body ?? PAGE_TEXT.coachingHero.body}</p>
          <Cta href="#apply">Ask about coaching</Cta>
        </div>
      </header>

      {!terms?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">Terms</span>
                <h2>
                  {tmHead.plain}
                  {tmHead.em && <em>{tmHead.em}</em>}
                </h2>
              </div>
            </div>
            <p>{terms?.body ?? PAGE_TEXT.coachingTerms.body}</p>
          </div>
        </section>
      )}

      {!functions?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">Eight core functions</span>
                <h2>
                  {fnHead.plain}
                  {fnHead.em && <em>{fnHead.em}</em>}
                </h2>
                <p>{functions?.body ?? PAGE_TEXT.coachingFunctions.body}</p>
              </div>
            </div>
            <div className="c3 plain">
              {fnItems.map((f, i) => (
                <div key={f.title}>
                  <span className="lab">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{f.title}</h3>
                  {f.text && <p>{f.text}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {!receive?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">What you receive</span>
                <h2>
                  {rcHead.plain}
                  {rcHead.em && <em>{rcHead.em}</em>}
                </h2>
              </div>
            </div>
            <div className="c3 plain">
              {rcItems.map((item, i) => (
                <div key={item.title}>
                  <span className="lab">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                </div>
              ))}
            </div>
            <p>{receive?.body ?? PAGE_TEXT.coachingReceive.body}</p>
          </div>
        </section>
      )}

      <section className="sec apply" id="apply">
        <div className="wrap">
          <div className="al">
            <span className="lab">Start here</span>
            <h2>
              {apHead.plain}
              {apHead.em && <em>{apHead.em}</em>}
            </h2>
            <p>{apply?.body ?? PAGE_TEXT.coachingApply.body}</p>
            <Signature />
          </div>
          <ConsultationForm kind="consultation" />
        </div>
      </section>
      <ServiceSchema
        name="Business Coaching"
        type="ProfessionalService"
        path="/business-coaching"
        description="One-to-one business coaching for founders and business owners in India: a 12-week programme covering marketing, sales, finance, operations, technology and more."
      />
    </main>
  );
}
