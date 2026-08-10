"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { useLanguage } from "@/components/LanguageProvider";

import type { DemoTranslation } from "./types";

export type DemoSurveyAnswers = {
  wanted_demo: string;
  demo_length: string;
  convincing_content: string;
  simplicity: string;
  first_feature: string;
  comments: string;

  terms_privacy_consent: boolean;
  data_usage_consent: boolean;
  marketing_email_consent: boolean;
};

type Props = {
  current: DemoTranslation;
  onSuccess?: (answers: DemoSurveyAnswers) => void;
};

type SelectOption = {
  value: string;
  label: string;
};

type QuestionSelectProps = {
  value: string;
  placeholder: string;
  options: SelectOption[];
  onChange: (value: string) => void;
};

function QuestionSelect({
  value,
  placeholder,
  options,
  onChange,
}: QuestionSelectProps) {
  const [open, setOpen] = useState(false);

  const selected = options.find(
    (option) => option.value === value
  );

  function handleSelect(optionValue: string) {
    onChange(optionValue);
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`
          flex
          w-full
          items-center
          justify-between
          gap-4
          rounded-2xl
          border
          px-5
          py-4
          text-left
          transition-all
          duration-200
          ${
            open
              ? "border-cyan-400/60 bg-white/[0.08] shadow-lg shadow-cyan-500/5"
              : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]"
          }
        `}
      >
        <span
          className={
            selected
              ? "font-medium text-white"
              : "text-white/40"
          }
        >
          {selected?.label ?? placeholder}
        </span>

        <motion.span
          animate={{
            rotate: open ? 180 : 0,
          }}
          transition={{
            duration: 0.2,
          }}
          className="shrink-0 text-lg text-white/50"
        >
          ↓
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: -8,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -8,
              scale: 0.98,
            }}
            transition={{
              duration: 0.18,
            }}
            className="
              absolute
              left-0
              right-0
              top-[calc(100%+8px)]
              z-50
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              bg-slate-900/95
              shadow-2xl
              shadow-black/40
              backdrop-blur-2xl
            "
          >
            <div className="p-2">
              {options.map((option) => {
                const isSelected =
                  option.value === value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      handleSelect(option.value)
                    }
                    className={`
                      flex
                      w-full
                      items-center
                      justify-between
                      rounded-xl
                      px-4
                      py-3
                      text-left
                      transition
                      ${
                        isSelected
                          ? "bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 text-white"
                          : "text-white/70 hover:bg-white/[0.07] hover:text-white"
                      }
                    `}
                  >
                    <span>{option.label}</span>

                    {isSelected && (
                      <span className="text-cyan-400">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function DemoSurvey({
  current,
  onSuccess,
}: Props) {
  const { language } = useLanguage();

  const [emailStep, setEmailStep] =
    useState(false);

  const [termsPrivacyConsent, setTermsPrivacyConsent] =
    useState(false);

  const [dataUsageConsent, setDataUsageConsent] =
    useState(false);

  const [marketingEmailConsent, setMarketingEmailConsent] =
    useState(false);

  const [answers, setAnswers] = useState({
    wanted_demo: "",
    demo_length: "",
    convincing_content: "",
    simplicity: "",
    first_feature: "",
    comments: "",
  });

  function updateAnswer(
    key: keyof typeof answers,
    value: string
  ) {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  const canContinue =
    Object.values(answers)
      .filter((value) => typeof value === "string")
      .some((value) => value.trim().length > 0);

  function continueToEmail() {
    if (!canContinue) return;

    setEmailStep(true);
  }

  function handleSuccess() {
    onSuccess?.({
      wanted_demo: answers.wanted_demo || "",
      demo_length: answers.demo_length || "",
      convincing_content:
        answers.convincing_content || "",
      simplicity: answers.simplicity || "",
      first_feature: answers.first_feature || "",
      comments: answers.comments.trim(),

      terms_privacy_consent:
        termsPrivacyConsent,

      data_usage_consent:
        dataUsageConsent,

      marketing_email_consent:
        marketingEmailConsent,
    });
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
        bg-white/[0.035]
        p-6
        shadow-2xl
        backdrop-blur-2xl
        sm:p-8
      "
    >
      {/* Header */}

      <div className="mb-10 text-center">
        <div
          className="
            mx-auto
            mb-5
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            border
            border-cyan-400/20
            bg-gradient-to-br
            from-cyan-400/15
            to-purple-500/15
            shadow-lg
            shadow-cyan-500/5
          "
        >
          <span className="text-2xl">
            💡
          </span>
        </div>

        <h2
          className="
            text-2xl
            font-black
            tracking-tight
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
        <label
          className="
            mb-3
            block
            text-sm
            font-bold
            text-white/90
            sm:text-base
          "
        >
          {current.wantedDemoQuestion}
        </label>

        <QuestionSelect
          value={answers.wanted_demo}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "wanted_demo",
              value
            )
          }
          options={[
            {
              value: "ai",
              label: current.demoAI,
            },
            {
              value: "live",
              label: current.demoLiveGame,
            },
            {
              value: "ivr",
              label: current.demoIVR,
            },
            {
              value: "full",
              label: current.demoFullPlatform,
            },
          ]}
        />
      </div>

      {/* Question 2 */}

      <div className="mb-7">
        <label
          className="
            mb-3
            block
            text-sm
            font-bold
            text-white/90
            sm:text-base
          "
        >
          {current.demoLengthQuestion}
        </label>

        <QuestionSelect
          value={answers.demo_length}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "demo_length",
              value
            )
          }
          options={[
            {
              value: "less_than_2",
              label: current.lessThan2,
            },
            {
              value: "2_to_5",
              label: current.between2and5,
            },
            {
              value: "5_to_10",
              label: current.between5and10,
            },
            {
              value: "more_than_10",
              label: current.moreThan10,
            },
          ]}
        />
      </div>

      {/* Question 3 */}

      <div className="mb-7">
        <label
          className="
            mb-3
            block
            text-sm
            font-bold
            text-white/90
            sm:text-base
          "
        >
          {current.convincingQuestion}
        </label>

        <QuestionSelect
          value={
            answers.convincing_content
          }
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "convincing_content",
              value
            )
          }
          options={[
            {
              value: "creation",
              label: current.seeGameCreation,
            },
            {
              value: "players",
              label: current.seeRealPlayers,
            },
            {
              value: "scoreboard",
              label: current.seeScoreboard,
            },
            {
              value: "everything",
              label: current.seeEverything,
            },
          ]}
        />
      </div>

      {/* Question 4 */}

      <div className="mb-7">
        <label
          className="
            mb-3
            block
            text-sm
            font-bold
            text-white/90
            sm:text-base
          "
        >
          {current.simplicityQuestion}
        </label>

        <QuestionSelect
          value={answers.simplicity}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "simplicity",
              value
            )
          }
          options={[
            {
              value: "very",
              label: current.veryImportant,
            },
            {
              value: "important",
              label: current.important,
            },
            {
              value: "not",
              label: current.notImportant,
            },
          ]}
        />
      </div>

      {/* Question 5 */}

      <div className="mb-7">
        <label
          className="
            mb-3
            block
            text-sm
            font-bold
            text-white/90
            sm:text-base
          "
        >
          {current.firstFeatureQuestion}
        </label>

        <QuestionSelect
          value={answers.first_feature}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "first_feature",
              value
            )
          }
          options={[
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
          ]}
        />
      </div>

      {/* Question 6 */}

      <div className="mb-8">
        <label
          className="
            mb-3
            block
            text-sm
            font-bold
            text-white/90
            sm:text-base
          "
        >
          {current.commentsQuestion}
        </label>

        <textarea
          rows={5}
          value={answers.comments}
          onChange={(e) =>
            updateAnswer(
              "comments",
              e.target.value
            )
          }
          placeholder={
            current.commentsPlaceholder
          }
          className="
            w-full
            resize-none
            rounded-2xl
            border
            border-white/10
            bg-white/[0.04]
            px-5
            py-4
            text-white
            outline-none
            transition
            placeholder:text-white/25
            focus:border-cyan-400/50
            focus:bg-white/[0.06]
            focus:ring-4
            focus:ring-cyan-400/5
          "
        />
      </div>

      {/* STEP 1 */}

      {!emailStep && (
        <motion.div
          initial={{
            opacity: 1,
          }}
          animate={{
            opacity: 1,
          }}
        >
          <button
            type="button"
            onClick={continueToEmail}
            disabled={!canContinue}
            className="
              w-full
              rounded-2xl
              bg-gradient-to-r
              from-indigo-600
              via-purple-600
              to-cyan-500
              py-4
              font-bold
              text-white
              shadow-xl
              shadow-indigo-500/10
              transition-all
              duration-200
              hover:scale-[1.01]
              hover:shadow-indigo-500/20
              active:scale-[0.99]
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            המשך
          </button>
        </motion.div>
      )}

      {/* STEP 2 */}

      <AnimatePresence>
        {emailStep && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              height: "auto",
              y: 0,
            }}
            exit={{
              opacity: 0,
              height: 0,
              y: 15,
            }}
            transition={{
              duration: 0.35,
            }}
            className="overflow-hidden"
          >
            <div
              className="
                mb-6
                rounded-3xl
                border
                border-cyan-400/10
                bg-white/[0.025]
                p-5
                sm:p-6
              "
            >
              <div className="mb-5">
                <h3 className="text-lg font-bold text-white">
                  {language === "he"
                    ? "כמעט סיימנו"
                    : "Almost done"}
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/50">
                  {language === "he"
                    ? "השארת האימייל וההסכמות מאפשרות לנו לשייך את התשובות אליך ולפעול בהתאם לבחירות שלך."
                    : "Your email and consent choices allow us to associate your responses with you and act according to your choices."}
                </p>
              </div>

              {/* Email */}

              <div className="mb-5">
                <label
                  htmlFor="demo-email"
                  className="mb-2 block text-sm font-bold text-white/90"
                >
                  {language === "he"
                    ? "כתובת אימייל"
                    : "Email address"}
                </label>

                <input
                  id="demo-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={
                    language === "he"
                      ? "הזן כתובת אימייל"
                      : "Enter your email address"
                  }
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.04]
                    px-5
                    py-4
                    text-white
                    outline-none
                    transition
                    placeholder:text-white/25
                    focus:border-cyan-400/50
                    focus:bg-white/[0.06]
                    focus:ring-4
                    focus:ring-cyan-400/5
                  "
                />
              </div>

              {/* Consent 1 */}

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
                  className="
                    mt-1
                    h-4
                    w-4
                    shrink-0
                    accent-cyan-400
                  "
                />

                <span className="text-sm leading-6 text-white/70">
                  {language === "he" ? (
                    <>
                      אני מסכים/ה ל
                      <a
                        href="/legal/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mx-1 font-semibold text-cyan-300 hover:underline"
                      >
                        תנאי השימוש
                      </a>
                      ול
                      <a
                        href="/legal/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mx-1 font-semibold text-cyan-300 hover:underline"
                      >
                        מדיניות הפרטיות
                      </a>
                      של MegaClick.
                      <span className="mt-1 block text-xs font-semibold text-amber-300/80">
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
                        className="font-semibold text-cyan-300 hover:underline"
                      >
                        Terms of Use
                      </a>{" "}
                      and{" "}
                      <a
                        href="/legal/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-cyan-300 hover:underline"
                      >
                        Privacy Policy
                      </a>{" "}
                      of MegaClick.
                      <span className="mt-1 block text-xs font-semibold text-amber-300/80">
                        Required
                      </span>
                    </>
                  )}
                </span>
              </label>

              {/* Consent 2 */}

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
                  className="
                    mt-1
                    h-4
                    w-4
                    shrink-0
                    accent-cyan-400
                  "
                />

                <span className="text-sm leading-6 text-white/70">
                  {language === "he"
                    ? "אני מסכים/ה ש-MegaClick תשתמש בתשובות שמסרתי בסקר לצורך ניתוח משוב, בקרת איכות, שיפור השירות, פיתוח תכונות, בחינת תמחור וקבלת החלטות הקשורות למוצר."
                    : "I agree that MegaClick may use the answers I provided in the survey for feedback analysis, quality control, service improvement, feature development, pricing evaluation, and product-related decision-making."}

                  <span className="mt-1 block text-xs font-semibold text-amber-300/80">
                    {language === "he"
                      ? "חובה"
                      : "Required"}
                  </span>
                </span>
              </label>

              {/* Consent 3 */}

              <label
                className="
                  mb-5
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
                  checked={marketingEmailConsent}
                  onChange={(e) =>
                    setMarketingEmailConsent(
                      e.target.checked
                    )
                  }
                  className="
                    mt-1
                    h-4
                    w-4
                    shrink-0
                    accent-cyan-400
                  "
                />

                <span className="text-sm leading-6 text-white/70">
                  {language === "he"
                    ? "אני מסכים/ה ש-MegaClick תשמור את כתובת האימייל שלי ותשלח לי עדכונים ומידע הקשורים להתפתחות האתר, השירות וההשקה."
                    : "I agree that MegaClick may store my email address and send me updates and information related to the development, service, and launch."}

                  <span className="mt-1 block text-xs text-white/40">
                    {language === "he"
                      ? "לא חובה"
                      : "Optional"}
                  </span>
                </span>
              </label>

              {/* Required notice */}

              {(!termsPrivacyConsent ||
                !dataUsageConsent) && (
                <p className="mb-4 text-center text-xs text-white/40">
                  {language === "he"
                    ? "יש לאשר את שתי ההסכמות החובה כדי לשלוח את הסקר."
                    : "Both required consents must be accepted before submitting the survey."}
                </p>
              )}

              {/* Submit */}

              <button
                type="button"
                onClick={handleSuccess}
                disabled={
                  !termsPrivacyConsent ||
                  !dataUsageConsent
                }
                className="
                  w-full
                  rounded-2xl
                  bg-gradient-to-r
                  from-indigo-600
                  via-purple-600
                  to-cyan-500
                  py-4
                  font-bold
                  text-white
                  shadow-xl
                  shadow-indigo-500/10
                  transition-all
                  duration-200
                  hover:scale-[1.01]
                  hover:shadow-indigo-500/20
                  active:scale-[0.99]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {language === "he"
                  ? "שליחת הסקר"
                  : "Submit survey"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}