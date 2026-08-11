"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { getConsent } from "@/lib/consent";
import { trackEvent, trackPageView } from "@/lib/analytics";

export function AnalyticsLoader() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const pathname = usePathname();
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    const sync = () => {
      const next = getConsent()?.analytics === true;
      setEnabled(next);

      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          analytics_storage: next ? "granted" : "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });

        setReady(next);
      } else {
        setReady(false);
      }
    };

    sync();
    window.addEventListener("megaclick-consent-updated", sync);

    return () => {
      window.removeEventListener("megaclick-consent-updated", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !gaId || !ready) return;
    trackPageView(pathname || "/");
  }, [enabled, gaId, ready, pathname]);

  if (!gaId || !enabled || scriptLoaded) return null;

  return (
    <Script
      id="google-analytics-script"
      src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
      strategy="afterInteractive"
      onLoad={() => {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function (...args: unknown[]) {
          window.dataLayer?.push(args);
        };

        window.gtag("consent", "default", {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          wait_for_update: 500,
        });

        const analyticsGranted =
          getConsent()?.analytics === true;

        window.gtag("consent", "update", {
          analytics_storage: analyticsGranted
            ? "granted"
            : "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });

        window.gtag("js", new Date());
        window.gtag("config", gaId, {
          anonymize_ip: true,
          send_page_view: false,
        });

        setScriptLoaded(true);
        setReady(analyticsGranted);

        if (analyticsGranted) {
          trackEvent("analytics_consent_granted", {
            consent_analytics: true,
          });
        }
      }}
    />
  );
}

export default AnalyticsLoader;
