import { Hero } from "@/components/home/Hero";
import { TrustWall } from "@/components/home/TrustWall";
import { CasesRow } from "@/components/home/CasesRow";
import { RecordBand } from "@/components/home/RecordBand";
import { AboutIntro } from "@/components/home/AboutIntro";
import { WhoFor } from "@/components/home/WhoFor";
import { Journey } from "@/components/shared/Journey";
import { LifeStrip } from "@/components/shared/LifeStrip";
import { Wheel } from "@/components/home/Wheel";
import { FeaturedMedia } from "@/components/shared/VideoPair";
import { Testimonials } from "@/components/home/Testimonials";
import { KnowledgeTeaser } from "@/components/home/KnowledgeTeaser";
import { CloseCta } from "@/components/shared/CloseCta";
import type { Metadata } from "next";
import { getArticles, getSections, getPageSeo, getBrandLogos, getAreas, getHeroSlides, getHeroBanners, splitEm } from "@/lib/sanity";
import { WebPageSchema } from "@/components/seo/WebPageSchema";
import { SITE } from "@/lib/data/site";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("Home");
  if (!seo.metaTitle && !seo.metaDescription && !seo.ogImageUrl) return {};
  return {
    ...(seo.metaTitle ? { title: { absolute: seo.metaTitle } } : {}),
    ...(seo.metaDescription ? { description: seo.metaDescription } : {}),
    openGraph: {
      ...(seo.metaTitle ? { title: seo.metaTitle } : {}),
      ...(seo.metaDescription ? { description: seo.metaDescription } : {}),
      ...(seo.ogImageUrl ? { images: [seo.ogImageUrl] } : {}),
    },
  };
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default async function HomePage() {
  const [all, sec, logos, areas, heroSlides, heroBanners] = await Promise.all([getArticles(), getSections(), getBrandLogos(), getAreas(), getHeroSlides(), getHeroBanners()]);
  const articles = all.filter((a) => !a.caseStudy);
  const close = sec["home-close"];
  const closeTitle = close?.heading ? splitEm(close.heading) : null;
  const testimonials = sec["home-testimonials"]?.items
    ?.filter((t) => t.text && t.title)
    .map((t) => ({ quote: t.text!, name: t.title!, role: t.value ?? "", initials: initials(t.title!) }));

  return (
    <main className="pg on" data-p="home" id="main">
      <WebPageSchema path="/" name={SITE.title} description={SITE.description} />
      <Hero sec={sec["home-hero"]} slides={heroSlides} banners={heroBanners} />
      <TrustWall sec={sec["home-trust"]} logos={logos} />
      <CasesRow sec={sec["home-cases"]} cases={all.filter((a) => a.caseStudy)} />
      <RecordBand sec={sec["home-record"]} />
      <AboutIntro sec={sec["home-about"]} />
      <WhoFor sec={sec["home-who"]} />
      {!sec["home-journey"]?.hidden && (
        <Journey
          items={sec["home-journey"]?.items}
          cta={{
            href: "/about",
            text: "If this road sounds familiar, read the long version.",
            label: "My story",
          }}
        />
      )}
      <LifeStrip sec={sec["home-life"]} />
      <Wheel sec={sec["home-wheel"]} areas={areas} />
      <FeaturedMedia />
      {!sec["home-testimonials"]?.hidden && <Testimonials items={testimonials} />}
      <KnowledgeTeaser articles={articles} sec={sec["home-knowledge"]} />
      <CloseCta
        hidden={sec["home-close"]?.hidden}
        label={close?.label ?? "Your next step"}
        title={
          closeTitle ? (
            <>
              {closeTitle.plain}
              {closeTitle.em && <em>{closeTitle.em}</em>}
            </>
          ) : (
            <>
              Ready to build <em>your next chapter?</em>
            </>
          )
        }
        text={close?.body ?? "Bring a proven operating playbook into your business, or get clarity on your next decision."}
        primary={{ href: "/business-advisory#capply", label: "Book a consultation" }}
        secondary={{ href: "/mentorship", label: "Mentorship" }}
      />
    </main>
  );
}
