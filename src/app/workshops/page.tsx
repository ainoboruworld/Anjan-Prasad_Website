import type { Metadata } from "next";
import { pageMetadata } from "@/lib/sanity";
import { Cta } from "@/components/ui/Cta";
import { Signature } from "@/components/ui/Signature";
import { WorkshopForm } from "@/components/forms/WorkshopForm";
import { Faq } from "@/components/seo/Faq";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { WebPageSchema } from "@/components/seo/WebPageSchema";
import { getSections, secHeading, splitEm } from "@/lib/sanity";
import { faqsFrom, WORKSHOP_FAQS } from "@/lib/data/faqs";
import { PAGE_TEXT, WORKSHOP_DETAILS, WORKSHOP_TOPICS, WORKSHOP_RECEIVE, WORKSHOP_PARTS, listFrom } from "@/lib/data/programmes";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await pageMetadata("Business Workshops", { title: "Business Workshops", description: "Live online group workshops of 60 to 90 minutes on how to start and how to build and grow a business. " })),
    alternates: { canonical: "/workshops" },
  };
}

/** Business workshops: text and lists are editable in Sanity; built-in copy is the fallback. */
export default async function WorkshopsPage() {
  const sec = await getSections();
  const hero = sec["workshops-hero"];
  const heroHead = secHeading(hero, splitEm(PAGE_TEXT.workshopsHero.heading));
  const parts = sec["workshops-parts"];
  const partsHead = secHeading(parts, splitEm(PAGE_TEXT.workshopsParts.heading));
  const details = sec["workshops-details"];
  const detHead = secHeading(details, splitEm(PAGE_TEXT.workshopsDetails.heading));
  const topics = sec["workshops-topics"];
  const topHead = secHeading(topics, splitEm(PAGE_TEXT.workshopsTopics.heading));
  const receive = sec["workshops-receive"];
  const rcHead = secHeading(receive, splitEm(PAGE_TEXT.workshopsReceive.heading));
  const enquire = sec["workshops-enquire"];
  const enHead = secHeading(enquire, splitEm(PAGE_TEXT.workshopsEnquire.heading));

  return (
    <main className="pg on" data-p="advisory" id="main">
      <WebPageSchema path="/workshops" name="Business Workshops" description="Live online group workshops of 60 to 90 minutes on how to start and how to build and grow a business. " />
      <header className="ph1">
        <div className="wrap">
          <span className="lab">Programs · Business Workshops</span>
          <h1>
            {heroHead.plain}
            {heroHead.em && <em>{heroHead.em}</em>}
          </h1>
          <p>{hero?.body ?? PAGE_TEXT.workshopsHero.body}</p>
          <Cta href="#apply">Reserve a seat</Cta>
          <p className="lab" style={{ marginTop: 26, marginBottom: 0 }}>Live online · 60 to 90 minutes · Small on purpose</p>
        </div>
      </header>

      {!parts?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">The session</span>
                <h2>
                  {partsHead.plain}
                  {partsHead.em && <em>{partsHead.em}</em>}
                </h2>
              </div>
            </div>
            <div className="c3 plain">
              {listFrom(parts, WORKSHOP_PARTS).map((f) => (
                <div key={f.title}>
                  <h3>{f.title}</h3>
                  {f.text && <p>{f.text}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {!details?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">Details</span>
                <h2>
                  {detHead.plain}
                  {detHead.em && <em>{detHead.em}</em>}
                </h2>
              </div>
            </div>
            <div className="c3 plain">
              {listFrom(details, WORKSHOP_DETAILS).map((f, i) => (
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

      {!topics?.hidden && (
        <section className="sec">
          <div className="wrap">
            <div className="sh">
              <div>
                <span className="lab">Workshop topics</span>
                <h2>
                  {topHead.plain}
                  {topHead.em && <em>{topHead.em}</em>}
                </h2>
              </div>
            </div>
            <div className="c3 plain">
              {listFrom(topics, WORKSHOP_TOPICS).map((f, i) => (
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
                <span className="lab">You take home</span>
                <h2>
                  {rcHead.plain}
                  {rcHead.em && <em>{rcHead.em}</em>}
                </h2>
              </div>
            </div>
            <div className="c3 plain">
              {listFrom(receive, WORKSHOP_RECEIVE).map((item, i) => (
                <div key={item.title}>
                  <span className="lab">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                </div>
              ))}
            </div>
            <p>{receive?.body ?? PAGE_TEXT.workshopsReceive.body}</p>
          </div>
        </section>
      )}

      <Faq
        items={faqsFrom(sec["workshops-faq"], WORKSHOP_FAQS)}
        label="Before you reserve"
        title={<>Questions about <em>the workshops.</em></>}
      />

      <section className="sec apply" id="apply">
        <div className="wrap">
          <div className="al">
            <span className="lab">Enquire</span>
            <h2>
              {enHead.plain}
              {enHead.em && <em>{enHead.em}</em>}
            </h2>
            <p>{enquire?.body ?? PAGE_TEXT.workshopsEnquire.body}</p>
            <Signature />
          </div>
          <WorkshopForm />
        </div>
      </section>
      <ServiceSchema
        name="Business Workshops"
        path="/workshops"
        description="Live online business workshops of 60 to 90 minutes for people starting or growing a business in India."
      />
    </main>
  );
}
