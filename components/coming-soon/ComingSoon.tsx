"use client";

import { translations } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

import ComingSoonBackground from "./ComingSoonBackground";
import ComingSoonCard from "./ComingSoonCard";
import ComingSoonHero from "./ComingSoonHero";
import ComingSoonEmail from "./ComingSoonEmail";
import ComingSoonFeatures from "./ComingSoonFeatures";

export default function ComingSoon() {

  const { language } = useLanguage();

  const t =
    translations[language] ??
    translations.en;

    const current =
    translations.en.comingSoon;

  return (

    <ComingSoonBackground>

      <ComingSoonCard>

        <ComingSoonHero
          current={current}
        />

        <ComingSoonEmail
          current={current}
        />

        <ComingSoonFeatures
          current={current}
        />

      </ComingSoonCard>

    </ComingSoonBackground>

  );

}