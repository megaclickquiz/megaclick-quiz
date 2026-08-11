"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { translations } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

import DemoEmail from "@/components/../app/demo/DemoEmail";
import DemoSurvey, {
  type DemoSurveyAnswers,
} from "@/components/../app/demo/DemoSurvey";

export default function DemoPage() {
  const { language } = useLanguage();

  const current =
    translations[language]?.demoComingSoon ??
    translations.en.demoComingSoon;

  const [showSurvey, setShowSurvey] =
    useState(false);

  const [surveyAnswers, setSurveyAnswers] =
    useState<DemoSurveyAnswers | null>(null);

  return (
    <main
      dir={
        language === "he" || language === "ar"
          ? "rtl"
          : "ltr"
      }
      className="min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white"
    >
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-220px] h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute bottom-[-200px] left-[-100px] h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[120px]" />

        <div className="absolute right-[-100px] top-[40%] h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 py-16 sm:px-6 sm:py-24">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="text-center"
        >
          <div className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
            {current.badge}
          </div>

          <h1 className="mt-7 text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
            {current.title1}

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              {current.highlight}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">
            {current.description}
          </p>
        </motion.div>

        {!showSurvey && (
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.15,
              duration: 0.6,
            }}
            className="mt-12"
          >
            <DemoSurvey
              current={current}
              onSuccess={(answers) => {
                trackEvent(
                  "demo_survey_continue",
                  { language }
                );

                setSurveyAnswers(answers);
                setShowSurvey(true);
              }}
            />
          </motion.div>
        )}

        {showSurvey && (
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="mt-10"
          >
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-xl">
                ✉️
              </div>

              <h2 className="text-2xl font-bold">
                {current.surveyThanksTitle}
              </h2>

              <p className="mx-auto mt-2 max-w-xl text-sm text-white/50">
                {current.surveyThanksText}
              </p>
            </div>

            <DemoEmail
              current={current}
              surveyAnswers={surveyAnswers}
              onSuccess={() => {}}
            />
          </motion.div>
        )}
      </div>
    </main>
  );
}
