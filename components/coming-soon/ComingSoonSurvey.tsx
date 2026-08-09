"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, Sparkles } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { getSurveyConsentText } from "@/lib/privacyConsent";
import { useLanguage } from "@/components/LanguageProvider";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
  email: string;
  language: string;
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
  const [open, setOpen] = useState(false);

  const selectedOption = options.find(
    (option) => option.value === value
  );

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
          rounded-2xl
          border
          px-4
          py-4
          text-left
          transition-all
          duration-200
          outline-none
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
          {selectedOption?.label ?? placeholder}
        </span>

        <ChevronDown
          size={19}
          className={`
            shrink-0
            text-white/50
            transition-transform
            duration-200
            ${open ? "rotate-180 text-cyan-300" : ""}
          `}
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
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
              {options.map((option) => {
                const selected =
                  option.value === value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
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
                    <span>{option.label}</span>

                    {selected && (
                      <Check
                        size={17}
                        className="text-cyan-300"
                      />
                    )}
                  </button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ComingSoonSurvey({
  current,
  email,
  language,
}: Props) {
  const consentText = getSurveyConsentText(language);

  const [loading, setLoading] =
    useState(false);

  const [done, setDone] =
    useState(false);

  const [privacyConsent, setPrivacyConsent] = useState(false);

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
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  const userTypeOptions: Option[] = [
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

  const visitReasonOptions: Option[] = [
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

  const usageOptions: Option[] = [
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

  const featureOptions: Option[] = [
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

  const priceOptions: Option[] = [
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

  const isComplete =
    answers.user_type &&
    answers.visit_reason &&
    answers.usage_frequency &&
    answers.favorite_feature &&
    answers.expected_price &&
    answers.biggest_need.trim();

  async function submitSurvey() {
    if (loading || done || !isComplete || !privacyConsent) {
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.rpc("submit_coming_soon", {
        p_email: email,
        p_language: language,
        p_user_type: answers.user_type,
        p_visit_reason: answers.visit_reason,
        p_usage_frequency: answers.usage_frequency,
        p_favorite_feature: answers.favorite_feature,
        p_expected_price: answers.expected_price,
        p_biggest_need: answers.biggest_need.trim(),
        p_privacy_consent: true,
        p_consent_version: "v1",
      });

      if (error) {
        console.error("Coming Soon survey error:", error);
        return;
      }

      setDone(true);
    } catch (error) {
      console.error("Coming Soon survey unexpected error:", error);
    } finally {
      setLoading(false);
    }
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
      {/* Header */}

      <div className="mb-10 text-center">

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
          value={answers.user_type}
          placeholder={current.selectOption}
          options={userTypeOptions}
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
          value={answers.visit_reason}
          placeholder={current.selectOption}
          options={visitReasonOptions}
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
          value={answers.usage_frequency}
          placeholder={current.selectOption}
          options={usageOptions}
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
          value={answers.favorite_feature}
          placeholder={current.selectOption}
          options={featureOptions}
          onChange={(value) =>
            updateAnswer(
              "favorite_feature",
              value
            )
          }
        />
      </div>

      {/* Question 5 — PRICE */}

      <div className="mb-7">
        <label className="mb-3 block text-sm font-semibold text-white/90">
          {current.priceQuestion}
        </label>

        <CustomSelect
          value={answers.expected_price}
          placeholder={current.selectOption}
          options={priceOptions}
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
          value={answers.biggest_need}
          onChange={(e) =>
            updateAnswer(
              "biggest_need",
              e.target.value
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
            transition-all
            placeholder:text-white/25
            focus:border-cyan-400/50
            focus:bg-white/[0.06]
            focus:shadow-[0_0_30px_rgba(34,211,238,0.06)]
          "
        />
      </div>

      {/* Consent */}

      <label className="mb-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <input
          type="checkbox"
          checked={privacyConsent}
          onChange={(e) => setPrivacyConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-cyan-400"
        />
        <span className="text-sm leading-6 text-white/70">
          {consentText}
        </span>
      </label>

      {/* Submit */}

      {!done ? (
        <button
          type="button"
          onClick={submitSurvey}
          disabled={
            loading || !isComplete || !privacyConsent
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
            : current.sendSurvey}
        </button>
      ) : (
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="
            rounded-2xl
            border
            border-green-400/20
            bg-green-400/10
            p-6
            text-center
          "
        >
          <div className="mb-2 text-3xl">
            🎉
          </div>

          <h3 className="text-xl font-bold text-green-300">
            {current.surveyThanksTitle}
          </h3>

          <p className="mt-3 text-sm text-gray-300">
            {current.surveyThanksText}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}