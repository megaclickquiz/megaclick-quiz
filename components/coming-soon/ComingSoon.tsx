"use client";

import { useState } from "react";

import { translations } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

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

  const [showSurvey, setShowSurvey] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  return (
    <ComingSoonBackground>
      <ComingSoonCard>

        <ComingSoonHero
          current={current}
        />

        <ComingSoonEmail
          current={current}
          onSuccess={() => {
            setEmailSubmitted(true);
          }}
        />

        {emailSubmitted && !showSurvey && (
          <div className="mt-8 text-center">

            <h3 className="text-2xl font-bold mb-3">
              {current.surveyInviteTitle}
            </h3>

            <p className="text-gray-400 mb-6">
              {current.surveyInviteText}
            </p>

            <button
              onClick={() => setShowSurvey(true)}
              className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-6 py-3 font-semibold transition"
            >
              {current.surveyButton}
            </button>

          </div>
        )}

        {showSurvey && (
          <ComingSoonSurvey current={current} />
        )}

        <ComingSoonFeatures
          current={current}
        />

      </ComingSoonCard>
    </ComingSoonBackground>
  );
}