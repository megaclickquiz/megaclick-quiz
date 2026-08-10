export const CONSENT_VERSION = "2026-08-09-v2";

export type ConsentPreferences = {
  essential: true;
  analytics: boolean;
  preferences: boolean;
  marketing: boolean;
};

const STORAGE_KEY = "megaclick-consent-v2";

export function getConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);

    if (!parsed || parsed.version !== CONSENT_VERSION) {
      return null;
    }

    return {
      essential: true,
      analytics: parsed.analytics === true,
      preferences: parsed.preferences === true,
      marketing: parsed.marketing === true,
    };
  } catch {
    return null;
  }
}

export function saveConsent(
  preferences: Omit<ConsentPreferences, "essential">
) {
  if (typeof window === "undefined") return;

  const value = {
    version: CONSENT_VERSION,
    ...preferences,
    essential: true as const,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("megaclick-consent-updated"));
}

export function clearOptionalConsent() {
  if (typeof window === "undefined") return;

  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent("megaclick-consent-updated"));
}
