import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { ApMark } from "@/components/brand/ApMark";
import { BrandCarousel } from "@/components/brands/BrandCarousel";
import { getAllBrands, getBrand, getBrandCatalog, type Brand } from "@/lib/brands";
import { sized } from "@/lib/sanity-image";
import { env } from "@/lib/env";

export const revalidate = 300;

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return (await getAllBrands()).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const b = await getBrand(slug);
  if (!b) return { title: "Not found" };
  if (b.comingSoon) return { title: `${b.name} — Coming soon`, robots: { index: false, follow: false } };
  const title = b.role ? `${b.name} — ${b.role}` : b.name;
  const description = b.shortDescription ?? `${b.name}: one of the brands Anjan Prasad has built or advised.`;
  const og = sized(b.heroImage?.url ?? b.previewUrl, 1200, { height: 630 });
  return {
    title,
    description,
    alternates: { canonical: `/brands/${b.slug}` },
    openGraph: { title, description, type: "article", ...(og ? { images: [og] } : {}) },
  };
}

function Logo({ b, large = false }: { b: Brand; large?: boolean }) {
  const src = sized(b.logoUrl, large ? 480 : 240);
  if (!src) {
    return (
      <span className={`brlogo mono${large ? " lg" : ""}`} aria-label={b.name}>
        {b.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("")}
      </span>
    );
  }
  return (
    <span className={`brlogo${large ? " lg" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={b.name} />
    </span>
  );
}

/**
 * One brand, one page. Every section renders only when it has content:
 * hero, about, gallery, information, the built-in extras for seeded brands
 * (numbers, results, lesson, case studies), then an optional call to action.
 */
export default async function BrandPage({ params }: { params: Params }) {
  const { slug } = await params;
  const b = await getBrand(slug);
  if (!b) notFound();
  if (b.comingSoon) {
    return (
      <main className="pg on" id="main">
        <header className="ph1">
          <div className="wrap">
            <span className="lab">Brands · {b.name}</span>
            <h1>
              Coming <em>soon.</em>
            </h1>
            <p>The story of {b.name} is being written. Check back soon.</p>
            <Link className="cta" href="/brands">
              All brands <span>→</span>
            </Link>
          </div>
        </header>
      </main>
    );
  }
  const cats = await getBrandCatalog();
  const all = cats.flatMap((c) => c.brands);
  const categoryName = cats.find((c) => c.slug === b.categorySlug)?.name;
  const others = all.filter((x) => x.slug !== b.slug && !x.draft).slice(0, 3);
  const site = env.siteUrl.replace(/\/$/, "");
  const host = b.website ? new URL(b.website).hostname.replace(/^www\./, "") : null;
  const heroCtaHref = b.heroCtaHref ?? b.website;
  const heroCtaLabel = b.heroCtaLabel ?? (host ? `Visit ${host}` : undefined);
  const hasAbout = Boolean(b.aboutBody?.length || b.aboutParagraphs?.length);
  const hasCta = Boolean(b.ctaHeading || b.ctaLabel);
  const mono = b.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("");
  const photos = b.gallery?.length
    ? b.gallery.map((g) => ({ src: sized(g.url, 1200), alt: g.alt, caption: g.caption }))
    : [{ caption: `${b.name} · photo 1` }, { caption: `${b.name} · photo 2` }, { caption: `${b.name} · photo 3` }];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: b.name,
      ...(b.website ? { url: b.website } : {}),
      ...(b.logoUrl ? { logo: b.logoUrl.startsWith("http") ? b.logoUrl : `${site}${b.logoUrl}` } : {}),
      ...(b.categorySlug === "built" ? { founder: { "@type": "Person", name: "Anjan Prasad", url: site } } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site },
        { "@type": "ListItem", position: 2, name: "Brands", item: `${site}/brands` },
        { "@type": "ListItem", position: 3, name: b.name, item: `${site}/brands/${b.slug}` },
      ],
    },
  ];

  return (
    <main className="pg on" id="main" data-p="brand">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: name and one line on the left; a facts card with the photos on the right. */}
      <section className="bh">
        <div className="aw">
          <Link href="/brands" className="back">
            ← All brands
          </Link>
          <div className="bh-grid">
            <div className="bh-copy">
              {(categoryName || b.role) && (
                <span className="lab">
                  {[categoryName, b.role].filter(Boolean).join(" · ")}
                </span>
              )}
              <h1>{b.name}</h1>
              {b.industry && <p className="bh-sector">{b.industry}</p>}
              {b.shortDescription && <p className="bh-line">{b.shortDescription}</p>}
              {heroCtaHref && heroCtaLabel && (
                <div className="bh-actions">
                  <a href={heroCtaHref} className="cta" target={heroCtaHref.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {heroCtaLabel} <span>{heroCtaHref.startsWith("http") ? "↗" : "→"}</span>
                  </a>
                </div>
              )}
            </div>
            <div className="bh-card">
              <Logo b={b} large />
              <dl>
                {b.role && (
                  <div>
                    <dt>My role</dt>
                    <dd>{b.role}</dd>
                  </div>
                )}
                {b.industry && (
                  <div>
                    <dt>Sector</dt>
                    <dd>{b.industry}</dd>
                  </div>
                )}
                {host && (
                  <div>
                    <dt>Website</dt>
                    <dd>
                      <a href={b.website} target="_blank" rel="noopener noreferrer">
                        {host} ↗
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
              {b.draft && <span className="ph-flag">Short version · full story coming</span>}
            </div>
          </div>
        </div>
      </section>

      {/* Numbers, when there are real ones. */}
      {b.metrics && (
        <section className="bm">
          <div className="aw">
            <div className="bm-row">
              {b.metrics.map(([v, l]) => (
                <div key={l}>
                  <b>{v}</b>
                  <small>{l}</small>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* The story: text on the left; photos, quote and case studies on the right. */}
      <section className="bs">
        <div className="aw bs-grid">
          <div className="bs-main">
            {hasAbout && (
              <>
                <span className="lab">{b.aboutHeading ?? "The story"}</span>
                {b.aboutBody?.length ? (
                  <PortableText value={b.aboutBody} />
                ) : (
                  b.aboutParagraphs?.map((t, i) => (
                    <p key={i} className={i === 0 ? "bs-first" : undefined}>
                      {t}
                    </p>
                  ))
                )}
              </>
            )}

            {b.services && b.services.length > 0 && (
              <>
                <span className="lab bs-lab">{b.source === "cms" ? "Services" : "What I did"}</span>
                <ol className="bs-steps">
                  {b.services.map((w, i) => (
                    <li key={w}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {w}
                    </li>
                  ))}
                </ol>
              </>
            )}

            {b.results && (
              <>
                <span className="lab bs-lab">The results</span>
                <ul className="bs-results">
                  {b.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </>
            )}

            {b.positioning && (
              <>
                <span className="lab bs-lab">Positioning</span>
                <p>{b.positioning}</p>
              </>
            )}

            {b.lesson && (
              <div className="bs-lesson">
                <span className="lab">What it taught me</span>
                <p>{b.lesson}</p>
              </div>
            )}
          </div>

          <aside className="bs-side">
            <BrandCarousel photos={photos} label={`${b.name} in pictures`} mono={mono} />
            {b.quote && (
              <blockquote className="bs-quote">
                <p>&ldquo;{b.quote[0]}&rdquo;</p>
                <cite>{b.quote[1]}</cite>
              </blockquote>
            )}
            {b.cases && b.cases.length > 0 && (
              <div className="bs-cases">
                <span className="lab">Read the full {b.cases.length > 1 ? "case studies" : "case study"}</span>
                {b.cases.map((a) => (
                  <Link href={`/knowledge-hub/${a.slug}`} key={a.slug} className="bs-case">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.image} alt="" loading="lazy" />
                    <span>
                      <small>{a.readTime}</small>
                      <b>{a.title}</b>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Gallery grid for brands with four or more real photos. */}
      {b.gallery && b.gallery.length >= 4 && (
        <section className="bp" id="photos">
          <div className="aw">
            <span className="lab">In pictures</span>
            <div className={`bp-ed n${Math.min(b.gallery.length, 5)}`}>
              {b.gallery.map((ph, i) => (
                <figure key={ph.url + i} className="bp-fig">
                  <Image src={sized(ph.url, i === 0 ? 1600 : 900)!} alt={ph.alt ?? ""} width={i === 0 ? 1600 : 900} height={i === 0 ? 1000 : 675} sizes={i === 0 ? "(max-width: 900px) 100vw, 880px" : "(max-width: 900px) 100vw, 440px"} loading={i < 2 ? undefined : "lazy"} />
                  {ph.caption && <figcaption>{ph.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* A note from Anjan, or the editor's CTA, then more brands. */}
      <section className="bn">
        <div className="aw">
          {hasCta ? (
            <div className="bn-card">
              <div className="bn-mark">
                <ApMark title="Anjan Prasad" />
              </div>
              <div>
                {b.ctaHeading && <h2 className="bn-h">{b.ctaHeading}</h2>}
                {b.ctaDescription && <p>{b.ctaDescription}</p>}
              </div>
              {b.ctaLabel && (
                <div className="bn-cta">
                  <a href={b.ctaHref ?? "/business-advisory#capply"} className="cta" target={b.ctaHref?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {b.ctaLabel} <span>→</span>
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="bn-card">
              <div className="bn-mark">
                <ApMark title="Anjan Prasad" />
              </div>
              <div>
                <p>
                  {b.categorySlug === "built"
                    ? `Every business I've built taught me something I now check for in the first conversation with a founder. If ${b.name} sounds anything like where you are, tell me about it.`
                    : `The work with ${b.name} is the kind I like most: a clear problem, real numbers, and a team willing to change what isn't working. If that's your business, let's talk.`}
                </p>
                <span className="bn-sign">Anjan</span>
              </div>
              <div className="bn-cta">
                <Link href="/business-advisory#capply" className="cta">
                  Tell me about your business <span>→</span>
                </Link>
              </div>
            </div>
          )}

          {others.length > 0 && (
            <div className="more-r">
              <span className="lab">More brands</span>
              <div className="brgrid small">
                {others.map((o) => (
                  <Link href={`/brands/${o.slug}`} key={o.slug} className="brcard">
                    <Logo b={o} />
                    {o.role && <small>{o.role}</small>}
                    <b>{o.name}</b>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
