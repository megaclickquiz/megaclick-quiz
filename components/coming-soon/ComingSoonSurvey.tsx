"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

import { supabase } from "@/lib/supabase";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
  email: string;
};

type CustomSelectProps = {
  value: string;
  placeholder: string;
  options: {
    value: string;
    label: string;
  }[];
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

  function handleSelect(optionValue: string) {
    onChange(optionValue);
    setOpen(false);
  }

  return (
    <div className="relative">
      {/* Trigger */}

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
          outline-none
          transition-all
          duration-200
          ${
            open
              ? "border-cyan-400/60 bg-white/[0.08] shadow-[0_0_0_3px_rgba(34,211,238,0.08)]"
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
          {selectedOption?.label || placeholder}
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

      {/* Dropdown */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: -6,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 6,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -4,
              scale: 0.98,
            }}
            transition={{
              duration: 0.15,
            }}
            className="
              absolute
              left-0
              right-0
              top-full
              z-50
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              bg-slate-900/95
              p-1.5
              shadow-2xl
              shadow-black/50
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
                    text-sm
                    transition-all
                    duration-150
                    ${
                      selected
                        ? "bg-gradient-to-r from-indigo-500/20 via-purple-500/15 to-cyan-400/10 text-white"
                        : "text-white/70 hover:bg-white/[0.07] hover:text-white"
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
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ComingSoonSurvey({
  current,
  email,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const [done, setDone] =
    useState(false);

  const [answers, setAnswers] =
    useState({
      user_type: "",
      visit_reason: "",
      usage_frequency: "",
      recommendation: "",
      expected_launch: "",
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

  async function submitSurvey() {
    if (loading || done) return;

    setLoading(true);

    try {
      const { error } =
        await supabase
          .from("coming_soon_surveys")
          .insert({
            email,

            user_type:
              answers.user_type || null,

            visit_reason:
              answers.visit_reason || null,

            usage_frequency:
              answers.usage_frequency || null,

            recommendation:
              answers.recommendation || null,

            expected_launch:
              answers.expected_launch || null,

            expected_price:
              answers.expected_price || null,

            biggest_need:
              answers.biggest_need.trim() ||
              null,
          });

      if (error) {
        console.error(
          "Coming soon survey error:",
          error
        );
      }

      setDone(true);
    } catch (error) {
      console.error(
        "Coming soon survey unexpected error:",
        error
      );

      setDone(true);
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
            mb-4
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
          <span className="text-xl">
            💡
          </span>
        </div>

        <h2 className="text-2xl font-black sm:text-3xl">
          {current.surveyTitle}
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm text-gray-400 sm:text-base">
          {current.surveySubtitle}
        </p>
      </div>

      {/* Question 1 */}

      <div className="relative z-[70] mb-7">
        <label className="mb-3 block font-semibold text-white">
          {current.userTypeQuestion}
        </label>

        <CustomSelect
          value={answers.user_type}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "user_type",
              value
            )
          }
          options={[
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
          ]}
        />
      </div>

      {/* Question 2 */}

      <div className="relative z-[60] mb-7">
        <label className="mb-3 block font-semibold text-white">
          {current.visitReasonQuestion}
        </label>

        <CustomSelect
          value={answers.visit_reason}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "visit_reason",
              value
            )
          }
          options={[
            {
              value: "education",
              label: current.reasonEducation,
            },
            {
              value: "business",
              label: current.reasonBusiness,
            },
            {
              value: "family",
              label: current.reasonFamily,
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
          ]}
        />
      </div>

      {/* Question 3 */}

      <div className="relative z-[50] mb-7">
        <label className="mb-3 block font-semibold text-white">
          {current.usageQuestion}
        </label>

        <CustomSelect
          value={answers.usage_frequency}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "usage_frequency",
              value
            )
          }
          options={[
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
          ]}
        />
      </div>

      {/* Question 4 */}

      <div className="relative z-[40] mb-7">
        <label className="mb-3 block font-semibold text-white">
          {current.recommendQuestion}
        </label>

        <CustomSelect
          value={answers.recommendation}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "recommendation",
              value
            )
          }
          options={[
            {
              value: "yes",
              label: current.yes,
            },
            {
              value: "maybe",
              label: current.maybe,
            },
            {
              value: "no",
              label: current.no,
            },
          ]}
        />
      </div>

      {/* Question 5 */}

      <div className="relative z-[30] mb-7">
        <label className="mb-3 block font-semibold text-white">
          {current.launchQuestion}
        </label>

        <CustomSelect
          value={answers.expected_launch}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "expected_launch",
              value
            )
          }
          options={[
            {
              value: "asap",
              label: current.launchASAP,
            },
            {
              value: "1month",
              label: current.launch1Month,
            },
            {
              value: "3months",
              label: current.launch3Months,
            },
            {
              value: "6months",
              label: current.launch6Months,
            },
            {
              value: "ready",
              label: current.launchWhenReady,
            },
          ]}
        />
      </div>

      {/* Question 6 */}

      <div className="relative z-[20] mb-7">
        <label className="mb-3 block font-semibold text-white">
          {current.priceQuestion}
        </label>

        <CustomSelect
          value={answers.expected_price}
          placeholder={current.selectOption}
          onChange={(value) =>
            updateAnswer(
              "expected_price",
              value
            )
          }
          options={[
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
          ]}
        />
      </div>

      {/* Question 7 */}

      <div className="mb-8">
        <label className="mb-3 block font-semibold text-white">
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
            text-white
            outline-none
            transition-all
            placeholder:text-white/30
            focus:border-cyan-400/50
            focus:bg-white/[0.06]
            focus:shadow-[0_0_0_3px_rgba(34,211,238,0.06)]
          "
        />
      </div>

      {/* Submit */}

      {!done ? (
        <button
          type="button"
          onClick={submitSurvey}
          disabled={loading}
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
            disabled:opacity-60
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