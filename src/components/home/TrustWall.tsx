import { LogoTile } from "../ui/LogoTile";
import { SecHead } from "../shared/SecHead";
import type { PageSection } from "@/lib/sections";
import type { CmsLogo, LogoGroups } from "@/lib/sanity";

import { CAREER, COMPANIES_ADVISED, FACULTY, VENTURES, type BrandLogo } from "@/lib/data/brands";

function Marquee({ logos, reverse = false }: { logos: BrandLogo[]; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <li key={l.slug}>
          <LogoTile logo={l} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`mq${reverse ? " rev" : ""}`}>
      {row(false)}
      {row(true)}
    </div>
  );
}

/** A CMS-managed logo: muted by default, colour version on hover when given. */
/** The hand-fitted box per brand from the original design, keyed by name. */
const DESIGN_DIMS = new Map(
  [...VENTURES, ...COMPANIES_ADVISED, ...CAREER, ...FACULTY].map((l) => [l.name.toLowerCase(), l])
);

function CmsTile({ logo }: { logo: CmsLogo }) {
  // A known brand keeps its fitted box from the design, so the rows align
  // exactly as before the CMS took over; an unknown (newly added) logo falls
  // back to `cmsx`, where the box takes its width from the image.
  const known = DESIGN_DIMS.get(logo.name.trim().toLowerCase());
  const props = known
    ? { className: "lx", style: { width: known.width, height: known.height } }
    : { className: "lx cmsx", style: { height: 44 } };
  return (
    <span {...props}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="lt" src={logo.url} alt={logo.name} loading="lazy" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="lc2" src={logo.colourUrl ?? logo.url} alt="" aria-hidden loading="lazy" />
    </span>
  );
}

function CmsMarquee({ logos, reverse = false }: { logos: CmsLogo[]; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <li key={l.name}>
          <CmsTile logo={l} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`mq${reverse ? " rev" : ""}`}>
      {row(false)}
      {row(true)}
    </div>
  );
}

/** Role text without the "01 · " numbering some documents still carry. */
function venRole(role?: string): string | undefined {
  return role?.replace(/^\s*\d+\s*[·.\-]\s*/, "");
}

/** Brands built: each logo with its role beneath, on the same moving strip. */
function VentureMarquee({ logos }: { logos?: CmsLogo[] }) {
  const items = logos?.length
    ? logos.map((v) => ({ key: v.name, role: v.role, tile: <CmsTile logo={v} /> }))
    : VENTURES.map((v) => ({ key: v.slug, role: v.role, tile: <LogoTile logo={v} /> }));
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <li key={it.key}>
          <span className="vl">{it.tile}</span>
          {it.role ? <small className="vrole">{venRole(it.role)}</small> : null}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="mq mq-venture">
      {row(false)}
      {row(true)}
    </div>
  );
}

/** "The brands built, advised, and led." — ventures, marquees, faculty. */
export function TrustWall({ sec, logos = {} }: { sec?: PageSection; logos?: LogoGroups }) {
  if (sec?.hidden) return null;
  return (
    <section className="trust4 in" id="tw">
      <div className="glow" aria-hidden="true" />
      <div className="wrap">
        <div className="hd">
          <SecHead sec={sec} label="Trusted over seventeen years" plain="The brands built, " em="advised, and led." />
        </div>

        <div className="mqw">
          <div className="mqh">
            <span className="lab">Brands built</span>
            <small>{`${(logos.ventures?.length ? logos.ventures : VENTURES).length} brands`}</small>
          </div>
          <VentureMarquee logos={logos.ventures} />

          <div className="mqh">
            <span className="lab">{sec?.items?.[0]?.title ?? "Companies advised"}</span>
            <small>{sec?.items?.[0]?.value ?? `${logos.advised?.length ?? COMPANIES_ADVISED.length} brands`}</small>
          </div>
          {logos.advised?.length ? <CmsMarquee logos={logos.advised} /> : <Marquee logos={COMPANIES_ADVISED} />}

          <div className="mqh">
            <span className="lab">{sec?.items?.[1]?.title ?? "Where I learned and mentored"}</span>
            <small>{sec?.items?.[1]?.value ?? "Career · Startups"}</small>
          </div>
          {logos.career?.length ? <CmsMarquee logos={logos.career} reverse /> : <Marquee logos={CAREER} reverse />}

          <div className="mqh">
            <span className="lab">{sec?.items?.[2]?.title ?? "Where I taught"}</span>
            <small>{sec?.items?.[2]?.value ?? "Visiting faculty"}</small>
          </div>
          <div className="fac">
            {logos.faculty?.length
              ? logos.faculty.map((l) => <CmsTile key={l.name} logo={l} />)
              : FACULTY.map((l) => <LogoTile key={l.slug} logo={l} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
