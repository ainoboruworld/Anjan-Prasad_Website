"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_EVENT, readConsent, type StoredConsent } from "@/lib/consent";
import { GA4_ID, GOOGLE_ADS_ID, GTM_ID, META_PIXEL_ID } from "@/lib/tracking";

type GtagFn = NonNullable<Window["gtag"]>;

/**
 * Loads Google (GA4 + Google Ads) and Meta Pixel only for the categories the
 * visitor accepted. Google Consent Mode starts denied and is updated on
 * opt-in. Withdrawing consent stops new data from being sent; scripts already
 * loaded in this page view stay until the next visit.
 */
export function Analytics() {
  const pathname = usePathname();
  const state = useRef({ google: false, gtm: false, meta: false });
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const apply = () => {
      const c = readConsent();
      if (!c) return;
      if ((c.analytics && GA4_ID) || (c.marketing && GOOGLE_ADS_ID)) loadGoogle(c);
      else if (state.current.google) updateGoogleConsent(c);
      if ((c.analytics || c.marketing) && GTM_ID) loadGtm(c);
      if (c.marketing && META_PIXEL_ID) loadMeta();
    };
    apply();
    window.addEventListener(CONSENT_EVENT, apply);
    return () => window.removeEventListener(CONSENT_EVENT, apply);

    function loadGoogle(c: StoredConsent) {
      if (state.current.google) {
        updateGoogleConsent(c);
        return;
      }
      state.current.google = true;
      const gt = ensureGoogleShell();
      updateGoogleConsent(c);
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID || GOOGLE_ADS_ID}`;
      document.head.appendChild(script);
      gt("js", new Date());
      if (GA4_ID) gt("config", GA4_ID);
      if (GOOGLE_ADS_ID) gt("config", GOOGLE_ADS_ID);
    }

    /**
     * dataLayer + gtag with Consent Mode defaults denied. Must run before any
     * Google script. Returns the gtag function for this page view.
     */
    function ensureGoogleShell(): GtagFn {
      if (window.gtag) return window.gtag;
      window.dataLayer = window.dataLayer ?? [];
      const gt: GtagFn = function gtag() {
        // gtag must receive the arguments object itself.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      window.gtag = gt;
      gt("consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      });
      return gt;
    }

    /** Google Tag Manager container. Its tags read the same Consent Mode state. */
    function loadGtm(c: StoredConsent) {
      if (state.current.gtm) {
        updateGoogleConsent(c);
        return;
      }
      state.current.gtm = true;
      ensureGoogleShell();
      updateGoogleConsent(c);
      window.dataLayer!.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);
    }

    function updateGoogleConsent(c: StoredConsent) {
      window.gtag?.("consent", "update", {
        analytics_storage: c.analytics ? "granted" : "denied",
        ad_storage: c.marketing ? "granted" : "denied",
        ad_user_data: c.marketing ? "granted" : "denied",
        ad_personalization: c.marketing ? "granted" : "denied",
      });
    }

    function loadMeta() {
      if (state.current.meta) return;
      state.current.meta = true;
      const script = document.createElement("script");
      script.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`;
      document.head.appendChild(script);
    }
  }, []);

  // Client-side navigations do not reload the page, so report each new path.
  useEffect(() => {
    if (lastPath.current === null) {
      lastPath.current = pathname;
      return;
    }
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (state.current.google) window.gtag?.("event", "page_view", { page_path: pathname });
    if (state.current.meta) window.fbq?.("track", "PageView");
  }, [pathname]);

  return null;
}
