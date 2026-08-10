"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Mail } from "lucide-react";

import { supabase } from "@/lib/supabase";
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

  const [email, setEmail] = useState("");
  const [termsPrivacyConsent, setTermsPrivacyConsent] =
    useState(false);
  const [dataUsageConsent, setDataUsageConsent] =
    useState(false);
  const [emailUpdatesConsent, setEmailUpdatesConsent] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const isHebrew = language === "he";

  const canSubmit =
    email.trim() !== "" &&
    termsPrivacyConsent &&
    dataUsageConsent;

  async function submitEmail() {
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError(current.emptyEmail);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      setError(current.invalidEmail);
      return;
    }

    if (!surveyAnswers) {
      setError(current.error);
      return;
    }

    if (!termsPrivacyConsent || !dataUsageConsent) {
      setError(
        isHebrew
          ? "יש לאשר את תנאי השימוש, מדיניות הפרטיות ואת השימוש בתשובות הסקר לפני השליחה."
          : "Please accept the Terms of Use, Privacy Policy, and survey data usage before submitting."
      );
      return;
    }

    setLoading(true);

    try {
      const { error: insertError } = await supabase
        .from("demo_surveys")
        .insert({
          email: normalizedEmail,

          wanted_demo:
            surveyAnswers.wanted_demo || null,

          demo_length:
            surveyAnswers.demo_length || null,

          convincing_content:
            surveyAnswers.convincing_content || null,

          simplicity:
            surveyAnswers.simplicity || null,

          first_feature:
            surveyAnswers.first_feature || null,

          comments:
            surveyAnswers.comments || null,

          terms_privacy_consent:
            termsPrivacyConsent,

          data_usage_consent:
            dataUsageConsent,

          email_updates_consent:
            emailUpdatesConsent,

          consent_version:
            "2026-08-10-v4",
        });

      if (insertError) {
        console.error(
          "Demo survey submission error:",
          insertError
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
          {/* Email */}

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
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submitEmail();
                }
              }}
              placeholder={current.emailPlaceholder}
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

          {/* Consent 1 — Terms + Privacy */}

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
              transition
              hover:bg-white/[0.05]
            "
          >
            <input
              type="checkbox"
              checked={termsPrivacyConsent}
              onChange={(e) =>
                setTermsPrivacyConsent(
                  e.target.checked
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

            <span
              className="
                text-sm
                leading-6
                text-white/70
              "
            >
              {isHebrew ? (
                <>
                  אני מסכים/ה ל
                  {" "}
                  <a
                    href="/legal/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) =>
                      e.stopPropagation()
                    }
                    className="
                      font-semibold
                      text-cyan-300
                      hover:underline
                    "
                  >
                    תנאי השימוש
                  </a>
                  {" "}
                  ול
                  {" "}
                  <a
                    href="/legal/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) =>
                      e.stopPropagation()
                    }
                    className="
                      font-semibold
                      text-cyan-300
                      hover:underline
                    "
                  >
                    מדיניות הפרטיות
                  </a>
                  {" "}
                  של MegaClick.
                  <span className="mr-2 text-xs font-semibold text-red-300">
                    חובה
                  </span>
                </>
              ) : (
                <>
                  I agree to the{" "}
                  <a
                    href="/legal/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) =>
                      e.stopPropagation()
                    }
                    className="
                      font-semibold
                      text-cyan-300
                      hover:underline
                    "
                  >
                    Terms of Use
                  </a>{" "}
                  and{" "}
                  <a
                    href="/legal/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) =>
                      e.stopPropagation()
                    }
                    className="
                      font-semibold
                      text-cyan-300
                      hover:underline
                    "
                  >
                    Privacy Policy
                  </a>{" "}
                  of MegaClick.
                  <span className="ml-2 text-xs font-semibold text-red-300">
                    Required
                  </span>
                </>
              )}
            </span>
          </label>

          {/* Consent 2 — Survey data usage */}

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
              transition
              hover:bg-white/[0.05]
            "
          >
            <input
              type="checkbox"
              checked={dataUsageConsent}
              onChange={(e) =>
                setDataUsageConsent(
                  e.target.checked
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

            <span
              className="
                text-sm
                leading-6
                text-white/70
              "
            >
              {isHebrew
                ? "אני מסכים/ה ש-MegaClick תשתמש בתשובות שמסרתי בסקר לצורך ניתוח משוב, בקרת איכות, שיפור השירות, פיתוח תכונות, בחינת תמחור וקבלת החלטות הקשורות למוצר."
                : "I agree that MegaClick may use the answers I provided in the survey for feedback analysis, quality control, service improvement, feature development, pricing evaluation, and product-related decision-making."}

              <span
                className="
                  mr-2
                  text-xs
                  font-semibold
                  text-red-300
                "
              >
                {isHebrew ? "חובה" : "Required"}
              </span>
            </span>
          </label>

          {/* Consent 3 — Email updates */}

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
              transition
              hover:bg-white/[0.05]
            "
          >
            <input
              type="checkbox"
              checked={emailUpdatesConsent}
              onChange={(e) =>
                setEmailUpdatesConsent(
                  e.target.checked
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

            <span
              className="
                text-sm
                leading-6
                text-white/70
              "
            >
              {isHebrew
                ? "אני מסכים/ה ש-MegaClick תשמור את כתובת האימייל שלי ותשלח לי עדכונים ומידע הקשורים להתפתחות האתר, השירות וההשקה."
                : "I agree that MegaClick may store my email address and send me updates and information related to the development, service, and launch of MegaClick."}

              <span
                className="
                  mr-2
                  text-xs
                  font-semibold
                  text-white/40
                "
              >
                {isHebrew
                  ? "לא חובה"
                  : "Optional"}
              </span>
            </span>
          </label>

          {/* Submit */}

          <button
            type="button"
            onClick={submitEmail}
            disabled={loading || !canSubmit}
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
              : isHebrew
                ? "שליחת הסקר"
                : "Submit Survey"}
          </button>

          {/* Validation / error */}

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

          {!canSubmit && !error && (
            <p
              className="
                mt-4
                text-center
                text-xs
                text-white/35
              "
            >
              {isHebrew
                ? "יש למלא כתובת אימייל ולאשר את שתי ההסכמות החובה כדי לשלוח את הסקר."
                : "Enter your email and accept the two required consents to submit the survey."}
            </p>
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
          <div className="mb-3 text-3xl">
            🎉
          </div>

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