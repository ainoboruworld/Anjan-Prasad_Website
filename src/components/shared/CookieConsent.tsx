"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CONSENT_EVENT, CONSENT_OPEN_EVENT, readConsent, writeConsent } from "@/lib/consent";

const subscribe = (onChange: () => void) => {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
};
// "none" = no choice stored yet; the server snapshot shows nothing until hydration.
const snapshot = () => (readConsent() ? "set" : "none");
const serverSnapshot = () => "server";

/** Cookie banner: Accept all, Reject optional, or Customise per category. */
export function CookieConsent() {
  const stored = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [forcedOpen, setForcedOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [minimised, setMinimised] = useState(false);
  const [customise, setCustomise] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  // Reopened from the footer: start from the saved choices.
  useEffect(() => {
    const open = () => {
      const current = readConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setCustomise(true);
      setDismissed(false);
      setForcedOpen(true);
    };
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  const visible = !dismissed && (forcedOpen || stored === "none");
  if (!visible) return null;

  // Collapsed to a small tab so it never hides the page content for long.
  if (minimised) {
    return (
      <button type="button" className="ck-pill" onClick={() => setMinimised(false)} aria-label="Open cookie choices">
        Cookies
      </button>
    );
  }

  const save = (choice: { analytics: boolean; marketing: boolean }) => {
    writeConsent(choice);
    setDismissed(true);
    setForcedOpen(false);
    setCustomise(false);
  };

  return (
    <div className="ck" role="dialog" aria-modal="false" aria-labelledby="ck-title">
      <button type="button" className="ck-close" aria-label="Minimise cookie choices" onClick={() => setMinimised(true)}>
        ×
      </button>
      <span className="lab ck-eyebrow">Cookies</span>
      <h2 id="ck-title" className="ck-title">
        Your privacy. <em>Your choice.</em>
      </h2>
      <p className="ck-copy">
        We use essential cookies to keep the website working. With your permission, we also use optional cookies to
        understand and improve your experience. <Link href="/privacy">Privacy policy</Link>
      </p>

      <div className="ck-row">
        <button type="button" className="ck-btn ck-primary" onClick={() => save({ analytics: true, marketing: true })}>
          Accept all
        </button>
        <button type="button" className="ck-btn ck-secondary" onClick={() => save({ analytics: false, marketing: false })}>
          Reject optional
        </button>
      </div>
      <button
        type="button"
        className="ck-btn ck-outline"
        aria-expanded={customise}
        onClick={() => setCustomise((v) => !v)}
      >
        Customise
      </button>

      {customise && (
        <div className="ck-panel">
          <label className="ck-switch">
            <span>
              <strong>Analytics</strong>
              <small>Measures how the site is used, so it can be improved.</small>
            </span>
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
          </label>
          <label className="ck-switch">
            <span>
              <strong>Marketing</strong>
              <small>Measures advertising and shows relevant campaigns.</small>
            </span>
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
          </label>
          <button
            type="button"
            className="ck-btn ck-primary ck-save"
            onClick={() => save({ analytics, marketing })}
          >
            Save choices
          </button>
        </div>
      )}
    </div>
  );
}

/** Footer link that reopens the banner so visitors can change their choice. */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="ck-settings"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
    >
      Cookie settings
    </button>
  );
}
