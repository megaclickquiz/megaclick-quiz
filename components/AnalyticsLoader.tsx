"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getConsent } from "@/lib/consent";
import { trackEvent, trackPageView } from "@/lib/analytics";

export default function AnalyticsLoader() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const pathname = usePathname();
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    const sync = () => {
      const next = getConsent()?.analytics === true;
      setEnabled(next);

      if (!next) {
        if (typeof window.gtag === "function") {
          window.gtag("consent", "update", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
          });
        }
        setReady(false);
      }
    };

    sync();
    window.addEventListener("megaclick-consent-updated", sync);
    return () => window.removeEventListener("megaclick-consent-updated", sync);
  }, []);

  useEffect(() => {
    if (!enabled || !gaId || !ready || !loaded) return;
    trackPageView(pathname || "/");
  }, [enabled, gaId, ready, loaded, pathname]);

  if (!enabled || !gaId) return null;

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
        window.gtag("consent", "update", {
          analytics_storage: "granted",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
        window.gtag("js", new Date());
        window.gtag("config", gaId, {
          anonymize_ip: true,
          send_page_view: false,
        });

        setLoaded(true);
        setReady(true);
        trackEvent("analytics_consent_granted", {
          consent_analytics: true,
        });
      }}
    />
  );
}
