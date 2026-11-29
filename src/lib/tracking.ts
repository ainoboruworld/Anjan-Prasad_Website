/**
 * Tracking IDs and the helpers that fire events. Every ID is optional: with
 * none set, nothing loads and every call below is a no-op.
 *
 * Scripts load only after the visitor opts in (see components/shared/Analytics).
 * Until then window.gtag and window.fbq do not exist, so the optional
 * chaining here makes all events silent without consent.
 */
/** Google Tag Manager container (GTM-XXXX). If set, GA4 and other tags can be managed in GTM. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? "";
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
/** Conversion label for "lead" in Google Ads (the part after the slash in the snippet). */
export const GOOGLE_ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    fbq?: Fbq;
  }
}

/** Fired once per successful lead submission (consultation, advisory, speaking, contact, newsletter). */
export function trackLead(formName: string): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "generate_lead", { form_name: formName });
  if (GOOGLE_ADS_ID && GOOGLE_ADS_LEAD_LABEL) {
    window.gtag?.("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LEAD_LABEL}` });
  }
  window.fbq?.("track", "Lead", { content_name: formName });
}
