"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  ChevronDown,
  Check,
  Mail,
  Sparkles,
} from "lucide-react";

import Link from "next/link";

import { supabase } from "@/lib/supabase";

import {
  CONSENT_VERSION,
  getSurveyConsentText,
} from "@/lib/privacyConsent";

import { translations } from "@/lib/translations";

import { trackEvent } from "@/lib/analytics";

import { localizedPath } from "@/lib/i18n";

import type {
  SupportedLanguage,
} from "@/lib/privacyConsent";

import type {
  ComingSoonTranslation,
} from "./types";

type Props = {
  current: ComingSoonTranslation;
  email: string;
  language: SupportedLanguage;
};

type Option = {
  value: string;
  label: string;
};

type CustomSelectProps = {
  value: string;
  placeholder: string;
  options: Option[];
  onChange: (value: string) => void;
};

function CustomSelect({
  value,
  placeholder,
  options,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] =
    useState(false);

  const selectedOption =
    options.find(
      (option) =>
        option.value === value
    );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() =>
          setOpen((previous) => !previous)
        }
        className={`
          flex
          w-full
          items-center
          justify-between
          rounded-2xl
          border
          px-4
          py-4
          text-left
          outline-none
          transition-all
          duration-200
          ${
            open
              ? "border-cyan-400/50 bg-white/[0.08] shadow-[0_0_30px_rgba(34,211,238,0.08)]"
              : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]"
          }
        `}
      >
        <span
          className={
            selectedOption
              ? "text-white"
              : "text-white/40"
          }
        >
          {selectedOption?.label ??
            placeholder}
        </span>

        <ChevronDown
          size={19}
          className={`
            shrink-0
            text-white/50
            transition-transform
            duration-200
            ${
              open
                ? "rotate-180 text-cyan-300"
                : ""
            }
          `}
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() =>
                setOpen(false)
              }
            />

            <motion.div
              initial={{
                opacity: 0,
                y: -8,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 4,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -8,
                scale: 0.98,
              }}
              transition={{
                duration: 0.15,
              }}
              className="
                absolute
                left-0
                right-0
                z-50
                overflow-hidden
                rounded-2xl
                border
                border-white/10
                bg-slate-900/95
                p-1.5
                shadow-2xl
                shadow-black/40
                backdrop-blur-2xl
              "
            >
              {options.map(
                (option) => {
                  const selected =
                    option.value ===
                    value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        onChange(
                          option.value
                        );

                        setOpen(false);
                      }}
                      className={`
                        flex
                        w-full
                        items-center
                        justify-between
                        rounded-xl
                        px-4
                        py-3
                        text-left
                        text-sm
                        transition-colors
                        ${
                          selected
                            ? "bg-cyan-400/10 text-cyan-300"
                            : "text-white/80 hover:bg-white/[0.07] hover:text-white"
                        }
                      `}
                    >
                      <span>
                        {option.label}
                      </span>

                      {selected && (
                        <Check
                          size={17}
                          className="text-cyan-300"
                        />
                      )}
                    </button>
                  );
                }
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ComingSoonSurvey({
  current,
  email: initialEmail,
  language,
}: Props) {
  const consent =
    getSurveyConsentText(
      language
    );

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

  /*
   * The email stays in this component
   * until the final submission.
   *
   * Nothing is written to Supabase
   * merely because the user entered
   * an email or selected YES / NO.
   */
  const [email, setEmail] =
    useState(initialEmail);

  const [surveyChoice, setSurveyChoice] =
    useState<
      "yes" | "no" | null
    >(null);

  const [loading, setLoading] =
    useState(false);

  const [done, setDone] =
    useState(false);

  const [
    submittedWithSurvey,
    setSubmittedWithSurvey,
  ] = useState(false);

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

  const [error, setError] =
    useState("");

  const [answers, setAnswers] =
    useState({
      user_type: "",
      visit_reason: "",
      usage_frequency: "",
      favorite_feature: "",
      expected_price: "",
      biggest_need: "",
    });

  function updateAnswer(
    key: keyof typeof answers,
    value: string
  ) {
    setAnswers((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  const userTypeOptions: Option[] =
    [
      {
        value: "teacher",
        label: current.userTeacher,
      },
      {
        value: "student",
        label: current.userStudent,
      },
      {
        value: "business",
        label: current.userBusiness,
      },
      {
        value: "parent",
        label: current.userParent,
      },
      {
        value: "other",
        label: current.userOther,
      },
    ];

  const visitReasonOptions: Option[] =
    [
      {
        value: "education",
        label: current.reasonEducation,
      },
      {
        value: "business",
        label: current.reasonBusiness,
      },
      {
        value: "events",
        label: current.reasonEvents,
      },
      {
        value: "marketing",
        label: current.reasonMarketing,
      },
      {
        value: "curious",
        label: current.reasonCurious,
      },
      {
        value: "other",
        label: current.reasonOther,
      },
    ];

  const usageOptions: Option[] =
    [
      {
        value: "daily",
        label: current.daily,
      },
      {
        value: "weekly",
        label: current.weekly,
      },
      {
        value: "monthly",
        label: current.monthly,
      },
      {
        value: "rarely",
        label: current.rarely,
      },
    ];

  const featureOptions: Option[] =
    [
      {
        value: "ai",
        label: current.featureAI,
      },
      {
        value: "qr",
        label: current.featureQR,
      },
      {
        value: "ivr",
        label: current.featureIVR,
      },
      {
        value: "documents",
        label: current.featureDocuments,
      },
      {
        value: "manual",
        label: current.featureManual,
      },
    ];

  const priceOptions: Option[] =
    [
      {
        value: "free",
        label: current.priceFree,
      },
      {
        value: "5",
        label: current.price5,
      },
      {
        value: "10",
        label: current.price10,
      },
      {
        value: "20",
        label: current.price20,
      },
      {
        value: "50",
        label: current.price50,
      },
      {
        value: "100+",
        label: current.price100,
      },
    ];

  const isSurveyComplete =
    Boolean(
      answers.user_type &&
        answers.visit_reason &&
        answers.usage_frequency &&
        answers.favorite_feature &&
        answers.expected_price &&
        answers.biggest_need.trim()
    );

  /*
   * Email updates are required because
   * the purpose of this form is to notify
   * the person about the launch.
   *
   * YES:
   * email + survey + legal consent +
   * survey data consent + notification consent.
   *
   * NO:
   * email + legal consent +
   * notification consent.
   *
   * NO survey answers are stored when
   * the user chooses NO.
   */
  const canSubmit =
    surveyChoice !== null &&
    termsPrivacyConsent &&
    emailUpdatesConsent &&
    (
      surveyChoice === "no" ||
      (
        surveyChoice === "yes" &&
        isSurveyComplete &&
        dataUsageConsent
      )
    );

  function handleSurveyChoice(
    choice: "yes" | "no"
  ) {
    setSurveyChoice(choice);

    setError("");

    trackEvent(
      "coming_soon_survey_choice",
      {
        choice,
        language,
      }
    );
  }

  function validateEmail() {
    const normalizedEmail =
      email
        .trim()
        .toLowerCase();

    if (!normalizedEmail) {
      setError(
        current.emptyEmail
      );

      return null;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        normalizedEmail
      )
    ) {
      setError(
        current.invalidEmail
      );

      return null;
    }

    return normalizedEmail;
  }

  async function submitSurvey() {
    if (
      loading ||
      done
    ) {
      return;
    }

    setError("");

    const normalizedEmail =
      validateEmail();

    if (
      !normalizedEmail ||
      !surveyChoice
    ) {
      return;
    }

    if (!canSubmit) {
      setError(
        consent.required
      );

      return;
    }

    setLoading(true);

    const wantsSurvey =
      surveyChoice === "yes";

    try {
      const {
        error: rpcError,
      } = await supabase.rpc(
        "submit_coming_soon",
        {
          p_email:
            normalizedEmail,

          p_language:
            language,

          p_user_type:
            wantsSurvey
              ? answers.user_type
              : null,

          p_visit_reason:
            wantsSurvey
              ? answers.visit_reason
              : null,

          p_usage_frequency:
            wantsSurvey
              ? answers.usage_frequency
              : null,

          p_favorite_feature:
            wantsSurvey
              ? answers.favorite_feature
              : null,

          p_expected_price:
            wantsSurvey
              ? answers.expected_price
              : null,

          p_biggest_need:
            wantsSurvey
              ? answers.biggest_need.trim()
              : null,

          p_privacy_consent:
            termsPrivacyConsent,

          p_data_usage_consent:
            wantsSurvey
              ? dataUsageConsent
              : false,

          p_email_updates_consent:
            emailUpdatesConsent,

          p_consent_version:
            CONSENT_VERSION,
        }
      );

      if (rpcError) {
        console.error(
          "Coming Soon submission error:",
          rpcError
        );

        setError(
          current.error
        );

        return;
      }

      trackEvent(
        "coming_soon_submit",
        {
          language,

          survey_participated:
            wantsSurvey,

          email_updates_consent:
            true,

          terms_privacy_consent:
            true,

          data_usage_consent:
            wantsSurvey,
        }
      );

      setSubmittedWithSurvey(
        wantsSurvey
      );

      setDone(true);
    } catch (
      submissionError
    ) {
      console.error(
        "Coming Soon submission unexpected error:",
        submissionError
      );

      setError(
        current.error
      );
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          y: 24,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.45,
        }}
        className="
          mt-10
          rounded-[2rem]
          border
          border-green-400/20
          bg-green-400/10
          p-8
          text-center
          shadow-2xl
          backdrop-blur-2xl
        "
      >
        <div className="mb-3 text-4xl">
          🎉
        </div>

        <h3 className="text-2xl font-bold text-green-300">
          {submittedWithSurvey
            ? current.surveyThanksTitle
            : current.successTitle}
        </h3>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/70">
          {submittedWithSurvey
            ? current.surveyThanksText
            : current.successText}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 24,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.45,
      }}
      className="
        mt-10
        rounded-[2rem]
        border
        border-white/10
        bg-white/[0.04]
        p-6
        shadow-2xl
        backdrop-blur-2xl
        sm:p-8
      "
    >
      {/* EMAIL */}

      <div className="mb-8">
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
              setEmail(
                event.target.value
              );

              setError("");
            }}
            disabled={loading}
            autoComplete="email"
            className="
              w-full
              rounded-2xl
              border
              border-cyan-400/20
              bg-cyan-400/[0.04]
              py-4
              pl-14
              pr-5
              text-white
              outline-none
              transition
              placeholder:text-white/30
              focus:border-cyan-400/50
              focus:bg-white/[0.06]
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
            placeholder={
              current.emailPlaceholder
            }
            aria-label={
              current.emailPlaceholder
            }
          />
        </div>
      </div>

      {/* SURVEY CHOICE */}

      {surveyChoice === null && (
        <div className="border-t border-white/10 pt-8">
          <div className="mb-7 text-center">
            <div
              className="
                mx-auto
                mb-5
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                border
                border-white/10
                bg-gradient-to-br
                from-cyan-400/20
                to-purple-500/20
              "
            >
              <Sparkles
                size={21}
                className="text-cyan-300"
              />
            </div>

            <h2
              className="
                text-2xl
                font-black
                tracking-tight
                text-white
                sm:text-3xl
              "
            >
              {current.surveyInviteTitle}
            </h2>

            <p
              className="
                mx-auto
                mt-3
                max-w-xl
                text-sm
                leading-6
                text-white/45
                sm:text-base
              "
            >
              {current.surveyInviteText}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() =>
                handleSurveyChoice("yes")
              }
              className="
                rounded-2xl
                border
                border-cyan-400/30
                bg-cyan-400/10
                px-5
                py-4
                font-bold
                text-cyan-200
                transition-all
                hover:scale-[1.01]
                hover:border-cyan-400/50
                hover:bg-cyan-400/15
              "
            >
              {current.surveyButton}
            </button>

            <button
              type="button"
              onClick={() =>
                handleSurveyChoice("no")
              }
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/[0.04]
                px-5
                py-4
                font-semibold
                text-white/70
                transition-all
                hover:scale-[1.01]
                hover:border-white/20
                hover:bg-white/[0.07]
                hover:text-white
              "
            >
              {current.notifyButton}
            </button>
          </div>
        </div>
      )}

      {/* SURVEY QUESTIONS */}

      <AnimatePresence>
        {surveyChoice === "yes" && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              height: "auto",
              y: 0,
            }}
            exit={{
              opacity: 0,
              height: 0,
              y: -10,
            }}
            transition={{
              duration: 0.3,
            }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/10 pt-8">
              <div className="mb-8 text-center">
                <h2
                  className="
                    text-2xl
                    font-black
                    tracking-tight
                    text-white
                    sm:text-3xl
                  "
                >
                  {current.surveyTitle}
                </h2>

                <p
                  className="
                    mx-auto
                    mt-3
                    max-w-xl
                    text-sm
                    leading-6
                    text-white/45
                    sm:text-base
                  "
                >
                  {current.surveySubtitle}
                </p>
              </div>

              {/* Question 1 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.userTypeQuestion}
                </label>

                <CustomSelect
                  value={
                    answers.user_type
                  }
                  placeholder={
                    current.selectOption
                  }
                  options={
                    userTypeOptions
                  }
                  onChange={(value) =>
                    updateAnswer(
                      "user_type",
                      value
                    )
                  }
                />
              </div>

              {/* Question 2 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.visitReasonQuestion}
                </label>

                <CustomSelect
                  value={
                    answers.visit_reason
                  }
                  placeholder={
                    current.selectOption
                  }
                  options={
                    visitReasonOptions
                  }
                  onChange={(value) =>
                    updateAnswer(
                      "visit_reason",
                      value
                    )
                  }
                />
              </div>

              {/* Question 3 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.usageQuestion}
                </label>

                <CustomSelect
                  value={
                    answers.usage_frequency
                  }
                  placeholder={
                    current.selectOption
                  }
                  options={
                    usageOptions
                  }
                  onChange={(value) =>
                    updateAnswer(
                      "usage_frequency",
                      value
                    )
                  }
                />
              </div>

              {/* Question 4 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.featureQuestion}
                </label>

                <CustomSelect
                  value={
                    answers.favorite_feature
                  }
                  placeholder={
                    current.selectOption
                  }
                  options={
                    featureOptions
                  }
                  onChange={(value) =>
                    updateAnswer(
                      "favorite_feature",
                      value
                    )
                  }
                />
              </div>

              {/* Question 5 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.priceQuestion}
                </label>

                <CustomSelect
                  value={
                    answers.expected_price
                  }
                  placeholder={
                    current.selectOption
                  }
                  options={
                    priceOptions
                  }
                  onChange={(value) =>
                    updateAnswer(
                      "expected_price",
                      value
                    )
                  }
                />

                <p className="mt-2 text-xs text-white/30">
                  {current.priceHint}
                </p>
              </div>

              {/* Question 6 */}

              <div className="mb-8">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.needQuestion}
                </label>

                <textarea
                  rows={5}
                  value={
                    answers.biggest_need
                  }
                  onChange={(event) =>
                    updateAnswer(
                      "biggest_need",
                      event.target.value
                    )
                  }
                  placeholder={
                    current.needPlaceholder
                  }
                  className="
                    w-full
                    resize-none
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.04]
                    px-4
                    py-4
                    text-sm
                    text-white
                    outline-none
                    transition
                    placeholder:text-white/25
                    focus:border-cyan-400/50
                    focus:bg-white/[0.06]
                  "
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONSENTS + FINAL SUBMISSION */}

      {surveyChoice !== null && (
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.25,
          }}
          className="border-t border-white/10 pt-8"
        >
          {/* TERMS + PRIVACY */}

          <label
            className="
              mb-3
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

          {/* DATA USAGE */}

          {surveyChoice === "yes" && (
            <label
              className="
                mb-3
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
          )}

          {/* EMAIL UPDATES — REQUIRED */}

          <label
            className="
              mb-6
              flex
              cursor-pointer
              items-start
              gap-3
              rounded-2xl
              border
              border-cyan-400/10
              bg-cyan-400/[0.03]
              p-4
              transition
              hover:bg-white/[0.05]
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

          {/* SUBMIT */}

          <button
            type="button"
            onClick={submitSurvey}
            disabled={
              loading ||
              !canSubmit
            }
            className="
              w-full
              rounded-2xl
              bg-gradient-to-r
              from-purple-500
              via-blue-500
              to-cyan-400
              py-4
              font-bold
              text-white
              shadow-lg
              shadow-purple-500/10
              transition-all
              duration-200
              hover:scale-[1.01]
              hover:shadow-purple-500/20
              disabled:cursor-not-allowed
              disabled:opacity-40
              disabled:hover:scale-100
            "
          >
            {loading
              ? current.loading
              : surveyChoice === "yes"
                ? current.sendSurvey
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
        </motion.div>
      )}
    </motion.div>
  );
}
