import { getConsent } from "@/lib/consent";

type AnalyticsParams = Record<string, string | number | boolean>;

export function isAnalyticsEnabled() {
  return getConsent()?.analytics === true;
}

export function trackEvent(
  name: string,
  params: AnalyticsParams = {}
) {
  if (typeof window === "undefined") return;
  if (!isAnalyticsEnabled()) return;

  const gtag = window.gtag;
  if (typeof gtag !== "function") return;

  gtag("event", name, params);
}

export function trackPageView(path: string) {
  if (typeof window === "undefined") return;
  if (!isAnalyticsEnabled()) return;

  const gtag = window.gtag;
  if (typeof gtag !== "function") return;

  gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export {};
