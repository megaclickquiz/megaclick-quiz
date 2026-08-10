"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Mail } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { getSurveyConsentText } from "@/lib/privacyConsent";
import { useLanguage } from "@/components/LanguageProvider";

import type { DemoTranslation } from "./types";
import type { DemoSurveyAnswers } from "./DemoSurvey";

type Props = {
  current: DemoTranslation;
  surveyAnswers: DemoSurveyAnswers | null;
  onSuccess?: (email: string) => void;
};

export default function DemoEmail({
  current,
  surveyAnswers,
  onSuccess,
}: Props) {
  const { language } = useLanguage();

  const consentText =
    getSurveyConsentText(language);

  const [email, setEmail] = useState("");

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const [error, setError] =
    useState("");

  async function submitEmail() {
    setError("");

    const normalizedEmail =
      email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError(current.emptyEmail);
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      setError(current.invalidEmail);
      return;
    }

    if (!surveyAnswers) {
      setError(current.error);
      return;
    }

    if (
      !surveyAnswers.terms_privacy_consent ||
      !surveyAnswers.data_usage_consent
    ) {
      setError(consentText.required);
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from("demo_surveys")
        .insert({
          email: normalizedEmail,

          wanted_demo:
            surveyAnswers.wanted_demo || null,

          demo_length:
            surveyAnswers.demo_length || null,

          convincing_content:
            surveyAnswers.convincing_content ||
            null,

          simplicity:
            surveyAnswers.simplicity || null,

          first_feature:
            surveyAnswers.first_feature || null,

          comments:
            surveyAnswers.comments || null,

          terms_privacy_consent:
            surveyAnswers.terms_privacy_consent,

          data_usage_consent:
            surveyAnswers.data_usage_consent,

          consent_version:
            "2026-08-10-v3",
        });

      if (error) {
        console.error(
          "Demo email error:",
          error
        );

        setError(current.error);
        return;
      }

      setSuccess(true);
      setEmail("");

      onSuccess?.(normalizedEmail);

      confetti({
        particleCount: 180,
        spread: 110,
        startVelocity: 40,
        origin: {
          y: 0.6,
        },
      });
    } catch (err) {
      console.error(
        "Unexpected demo email error:",
        err
      );

      setError(current.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
        mt-8
        rounded-3xl
        border
        border-white/10
        bg-black/25
        p-5
        shadow-2xl
        backdrop-blur-2xl
      "
    >
      {!success ? (
        <>
          <div className="relative">
            <Mail
              size={20}
              className="
                absolute
                left-5
                top-1/2
                -translate-y-1/2
                text-white/40
              "
            />

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  submitEmail();
                }
              }}
              placeholder={
                current.emailPlaceholder
              }
              disabled={loading}
              autoComplete="email"
              className="
                w-full
                rounded-full
                border
                border-white/10
                bg-white/5
                py-4
                pl-14
                pr-5
                text-white
                placeholder:text-white/30
                outline-none
                transition
                focus:border-cyan-400
                focus:bg-white/10
                disabled:opacity-60
              "
            />
          </div>

          {/* Confirmation summary */}

          <div
            className="
              mt-4
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
              p-4
            "
          >
            <div className="flex items-start gap-3">
              <span
                className="
                  mt-0.5
                  text-green-400
                "
              >
                ✓
              </span>

              <p
                className="
                  text-sm
                  leading-6
                  text-white/60
                "
              >
                {language === "he"
                  ? "שתי ההסכמות אושרו. שליחת האימייל תשלח את כתובת האימייל ואת תשובות הסקר ל-MegaClick בהתאם להסכמות שסימנת."
                  : "Both consent options have been accepted. Submitting your email will send your email address and survey answers to MegaClick according to the consents you provided."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={submitEmail}
            disabled={loading}
            className="
              mt-4
              w-full
              rounded-full
              bg-gradient-to-r
              from-purple-500
              via-blue-500
              to-cyan-400
              py-4
              font-bold
              text-white
              transition-all
              hover:scale-[1.02]
              active:scale-[0.99]
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {loading
              ? current.loading
              : current.notifyButton}
          </button>

          {error && (
            <motion.p
              initial={{
                opacity: 0,
                y: -5,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="
                mt-4
                text-center
                text-sm
                text-red-400
              "
            >
              {error}
            </motion.p>
          )}
        </>
      ) : (
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="
            rounded-2xl
            border
            border-green-500/20
            bg-green-500/10
            p-5
            text-center
          "
        >
          <h3
            className="
              text-xl
              font-bold
              text-green-300
            "
          >
            {current.successTitle}
          </h3>

          <p
            className="
              mt-2
              text-sm
              text-white/70
            "
          >
            {current.successText}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}