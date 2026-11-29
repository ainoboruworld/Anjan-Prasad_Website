/**
 * Cookie consent state. Stored in localStorage, so the banner only shows
 * until the visitor makes a choice. Essential cookies are always on; the
 * optional categories are off until the visitor opts in.
 */
export type ConsentChoice = { analytics: boolean; marketing: boolean };
export type StoredConsent = ConsentChoice & { v: 1; savedAt: string };

export const CONSENT_KEY = "ap-consent";
export const CONSENT_EVENT = "ap-consent-change";
export const CONSENT_OPEN_EVENT = "ap-consent-open";

export function readConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    return parsed.v === 1 ? parsed : null;
  } catch {
    return null;
  }
}

export function writeConsent(choice: ConsentChoice): void {
  const stored: StoredConsent = { ...choice, v: 1, savedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(stored));
  } catch {
    // Storage blocked (private mode, strict settings): the choice still applies for this page view.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
