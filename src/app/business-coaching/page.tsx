import type { Metadata } from "next";
import { pageMetadata } from "@/lib/sanity";
import { Cta } from "@/components/ui/Cta";
import { Signature } from "@/components/ui/Signature";
import { CoachingForm } from "@/components/forms/CoachingForm";
import { Faq } from "@/components/seo/Faq";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { WebPageSchema } from "@/components/seo/WebPageSchema";
import { getSections, secHeading, splitEm } from "@/lib/sanity";
import { faqsFrom, COACHING_FAQS } from "@/lib/data/faqs";
import {
  PAGE_TEXT,
  COACHING_FUNCTIONS,
  COACHING_RECEIVE,
  COACHING_FIT,
  COACHING_NOT_FIT,
  COACHING_STAGES,
  COACHING_INCLUDED,
  listFrom,
} from "@/lib/data/programmes";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await pageMetadata("Business Coaching", { title: "Business Coaching", description: "One-to-one business coaching for aspiring entrepreneurs and business owners: a 12-week programme across eight core business functions." })),
    alternates: { canonical: "/business-coaching" },
  };
}

/** A section heading from Sanity, or the built-in heading, split at *asterisks*. */
function Head({ sec, fallback, tag: Tag = "h2" }: { sec: Parameters<typeof secHeading>[0]; fallback: string; tag?: "h2" }) {
  const h = secHeading(sec, splitEm(fallback));
  return (
    <Tag>
      {h.plain}
      {h.em && <em>{h.em}</em>}
    </Tag>
  );
}

/** Business coaching: text and lists are editable in Sanity; built-in copy is the fallback. */
export default async function BusinessCoachingPage() {
  const sec = await getSections();
  const hero = sec["coaching-hero"];
  const heroHead = secHeading(hero, splitEm(PAGE_TEXT.coachingHero.heading));
  const fit = sec["coaching-fit"];
  const notFit = sec["coaching-notfit"];
  const stages = sec["coaching-stages"];
  const included = sec["coaching-included"];
  const coach = sec["coaching-coach"];
  const functions = sec["coaching-functions"];
  const receive = sec["coaching-receive"];
  const terms = sec["coaching-terms"];
  const apply = sec["coaching-apply"];
  const fnItems = listFrom(functions, COACHING_FUNCTIONS);
  const rcItems = listFrom(receive, COACHING_RECEIVE);
  const apHead = secHeading(apply, splitEm(PAGE_TEXT.coachingApply.heading));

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
          <Cta href="#apply">Apply for the next cohort</Cta>
          <p className="lab" style={{ marginTop: 26, marginBottom: 0 }}>12 weeks · one to one · Six seats a quarter</p>
        </div>
      </header>

      {!fit?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">Is this you</span>
                <Head sec={fit} fallback={PAGE_TEXT.coachingFit.heading} />
                <p>{fit?.body ?? PAGE_TEXT.coachingFit.body}</p>
              </div>
            </div>
            <div className="c3 plain">
              <div>
                <span className="lab">This is for you if</span>
                {listFrom(fit, COACHING_FIT).map((f) => (
                  <h3 key={f.title}>{f.title}</h3>
                ))}
              </div>
              <div>
                <span className="lab">It is not for you if</span>
                {listFrom(notFit, COACHING_NOT_FIT).map((f) => (
                  <h3 key={f.title}>{f.title}</h3>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {!stages?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">The 12 weeks</span>
                <Head sec={stages} fallback={PAGE_TEXT.coachingStages.heading} />
                <p>{stages?.body ?? PAGE_TEXT.coachingStages.body}</p>
              </div>
            </div>
            <div className="c3 plain">
              {listFrom(stages, COACHING_STAGES).map((f) => (
                <div key={f.title}>
                  <h3>{f.title}</h3>
                  {f.text && <p>{f.text}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {!included?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">What you get</span>
                <Head sec={included} fallback={PAGE_TEXT.coachingIncluded.heading} />
              </div>
            </div>
            <div className="c3 plain">
              {listFrom(included, COACHING_INCLUDED).map((f, i) => (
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

      {!coach?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">Your coach</span>
                <Head sec={coach} fallback={PAGE_TEXT.coachingCoach.heading} />
              </div>
            </div>
            <p>{coach?.body ?? PAGE_TEXT.coachingCoach.body}</p>
          </div>
        </section>
      )}

      {!receive?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">What you receive</span>
                <Head sec={receive} fallback={PAGE_TEXT.coachingReceive.heading} />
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

      {!functions?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">Eight core functions</span>
                <Head sec={functions} fallback={PAGE_TEXT.coachingFunctions.heading} />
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

      {!terms?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">Terms</span>
                <Head sec={terms} fallback={PAGE_TEXT.coachingTerms.heading} />
              </div>
            </div>
            <p>{terms?.body ?? PAGE_TEXT.coachingTerms.body}</p>
          </div>
        </section>
      )}

      <Faq
        items={faqsFrom(sec["coaching-faq"], COACHING_FAQS)}
        label="Before you apply"
        title={<>Questions founders <em>ask first.</em></>}
      />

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
          <CoachingForm />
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
