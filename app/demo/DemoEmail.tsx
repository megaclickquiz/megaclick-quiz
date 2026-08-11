"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Mail } from "lucide-react";
import Link from "next/link";

import { supabase } from "@/lib/supabase";

import {
  CONSENT_VERSION,
  getSurveyConsentText,
} from "@/lib/privacyConsent";

import { useLanguage } from "@/components/LanguageProvider";

import { trackEvent } from "@/lib/analytics";

import { localizedPath } from "@/lib/i18n";

import translations from "@/lib/translations";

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
  const { language } =
    useLanguage();

  const consent =
    getSurveyConsentText(language);

  const consentUi =
    (
      translations[language] ??
      translations.en
    ).consent;

  const termsPath =
    localizedPath(
      language,
      "/legal/terms"
    );

  const privacyPath =
    localizedPath(
      language,
      "/legal/privacy"
    );

  const [email, setEmail] =
    useState("");

  const [
    termsPrivacyConsent,
    setTermsPrivacyConsent,
  ] = useState(false);

  const [
    dataUsageConsent,
    setDataUsageConsent,
  ] = useState(false);

  const [
    emailUpdatesConsent,
    setEmailUpdatesConsent,
  ] = useState(false);

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const [error, setError] =
    useState("");

  const canSubmit =
    email.trim() !== "" &&
    termsPrivacyConsent &&
    dataUsageConsent &&
    emailUpdatesConsent;

  async function submitEmail() {
    setError("");

    const normalizedEmail =
      email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError(current.emptyEmail);
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        normalizedEmail
      )
    ) {
      setError(current.invalidEmail);
      return;
    }

    if (!surveyAnswers) {
      setError(current.error);
      return;
    }

    if (!canSubmit) {
      setError(consent.required);
      return;
    }

    setLoading(true);

    try {
      const {
        error: rpcError,
      } = await supabase.rpc(
        "submit_demo_survey",
        {
          p_email: normalizedEmail,

          p_language: language,

          p_wanted_demo:
            surveyAnswers.wanted_demo ||
            null,

          p_demo_length:
            surveyAnswers.demo_length ||
            null,

          p_convincing_content:
            surveyAnswers.convincing_content ||
            null,

          p_simplicity:
            surveyAnswers.simplicity ||
            null,

          p_first_feature:
            surveyAnswers.first_feature ||
            null,

          p_comments:
            surveyAnswers.comments ||
            null,

          p_privacy_consent:
            termsPrivacyConsent,

          p_data_usage_consent:
            dataUsageConsent,

          p_email_updates_consent:
            emailUpdatesConsent,

          p_consent_version:
            CONSENT_VERSION,
        }
      );

      if (rpcError) {
        console.error(
          "Demo survey submission error:",
          rpcError
        );

        setError(current.error);
        return;
      }

      trackEvent(
        "demo_submit",
        {
          language,

          terms_privacy_consent:
            true,

          data_usage_consent:
            true,

          email_updates_consent:
            true,
        }
      );

      setSuccess(true);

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
        "Unexpected demo survey submission error:",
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
                pointer-events-none
                absolute
                left-5
                top-1/2
                -translate-y-1/2
                text-white/35
              "
            />

            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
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
                rounded-2xl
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

          <label
            className="
              mt-4
              flex
              cursor-pointer
              items-start
              gap-3
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
              p-4
            "
          >
            <input
              type="checkbox"
              checked={
                termsPrivacyConsent
              }
              onChange={(event) =>
                setTermsPrivacyConsent(
                  event.target.checked
                )
              }
              disabled={loading}
              className="
                mt-1
                h-4
                w-4
                shrink-0
                accent-cyan-400
              "
            />

            <span className="text-sm leading-6 text-white/70">
              {consent.termsPrivacy}{" "}

              <span className="mx-1 inline-flex flex-wrap gap-2">
                <Link
                  href={termsPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    font-semibold
                    text-cyan-300
                    hover:underline
                  "
                  onClick={(event) =>
                    event.stopPropagation()
                  }
                >
                  {consentUi.terms}
                </Link>

                <Link
                  href={privacyPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    font-semibold
                    text-cyan-300
                    hover:underline
                  "
                  onClick={(event) =>
                    event.stopPropagation()
                  }
                >
                  {consentUi.privacy}
                </Link>
              </span>

              <span className="text-red-300">
                {consent.required}
              </span>
            </span>
          </label>

          <label
            className="
              mt-3
              flex
              cursor-pointer
              items-start
              gap-3
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
              p-4
            "
          >
            <input
              type="checkbox"
              checked={
                dataUsageConsent
              }
              onChange={(event) =>
                setDataUsageConsent(
                  event.target.checked
                )
              }
              disabled={loading}
              className="
                mt-1
                h-4
                w-4
                shrink-0
                accent-cyan-400
              "
            />

            <span className="text-sm leading-6 text-white/70">
              {consent.dataUsage}{" "}

              <span className="text-red-300">
                {consent.required}
              </span>
            </span>
          </label>

          <label
            className="
              mt-3
              flex
              cursor-pointer
              items-start
              gap-3
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
              p-4
            "
          >
            <input
              type="checkbox"
              checked={
                emailUpdatesConsent
              }
              onChange={(event) =>
                setEmailUpdatesConsent(
                  event.target.checked
                )
              }
              disabled={loading}
              className="
                mt-1
                h-4
                w-4
                shrink-0
                accent-cyan-400
              "
            />

            <span className="text-sm leading-6 text-white/70">
              {consent.emailUpdates}{" "}

              <span className="text-red-300">
                {consent.required}
              </span>
            </span>
          </label>

          <button
            type="button"
            onClick={submitEmail}
            disabled={
              loading ||
              !canSubmit
            }
            className="
              mt-5
              w-full
              rounded-2xl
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
              disabled:opacity-50
            "
          >
            {loading
              ? current.loading
              : current.notifyButton}
          </button>

          {!canSubmit && (
            <p className="mt-4 text-center text-xs text-white/35">
              {consent.required}
            </p>
          )}

          {error && (
            <p className="mt-4 text-center text-sm text-red-400">
              {error}
            </p>
          )}
        </>
      ) : (
        <div className="py-8 text-center">
          <div className="mb-4 text-5xl">
            🎉
          </div>

          <h3 className="text-2xl font-black text-green-300">
            {current.successTitle}
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/65">
            {current.successText}
          </p>
        </div>
      )}
    </motion.div>
  );
}
