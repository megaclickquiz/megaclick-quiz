"use client";

import { useState } from "react";

import { translations } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

import ComingSoonSurvey from "./ComingSoonSurvey";
import ComingSoonBackground from "./ComingSoonBackground";
import ComingSoonCard from "./ComingSoonCard";
import ComingSoonHero from "./ComingSoonHero";
import ComingSoonEmail from "./ComingSoonEmail";
import ComingSoonFeatures from "./ComingSoonFeatures";

export default function ComingSoon() {
  const { language } = useLanguage();

  const t = translations[language];
  const current = t.comingSoon;

  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <ComingSoonBackground>
      <ComingSoonCard>
        <ComingSoonHero current={current} />

        {!emailSubmitted ? (
          <ComingSoonEmail
            current={current}
            onSuccess={(submittedEmail) => {
              trackEvent("coming_soon_email_continue", { language });
              setEmail(submittedEmail);
              setEmailSubmitted(true);
            }}
          />
        ) : (
          <ComingSoonSurvey
            current={current}
            email={email}
            language={language}
          />
        )}

        <ComingSoonFeatures current={current} />
      </ComingSoonCard>
    </ComingSoonBackground>
  );
}