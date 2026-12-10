import { getSections } from "@/lib/sanity";

/**
 * Scrolling strip of current offers, shown above the nav. Offers are the
 * items of the "site-offers" section in Sanity (title = offer text, text =
 * optional link). Renders nothing when there are no offers or it is hidden.
 */
export async function OfferTicker() {
  const sec = await getSections();
  const s = sec["site-offers"];
  if (s?.hidden) return null;
  const offers = (s?.items ?? [])
    .filter((i) => i.title?.trim())
    .map((i) => ({ text: i.title!.trim(), href: i.text?.trim() || undefined }));
  if (!offers.length) return null;

  const row = offers.map((o, i) => (
    <span className="offer-item" key={`${i}-${o.text}`}>
      {o.href ? <a href={o.href}>{o.text}</a> : o.text}
      <span className="offer-sep" aria-hidden="true">✦</span>
    </span>
  ));
  return (
    <div className="offer-ticker" role="region" aria-label="Current offers">
      <div className="offer-track">
        <div className="offer-run">{row}</div>
        <div className="offer-run" aria-hidden="true">{row}</div>
      </div>
    </div>
  );
}
