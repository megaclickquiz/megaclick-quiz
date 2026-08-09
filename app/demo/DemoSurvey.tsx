"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { supabase } from "@/lib/supabase";

import type { DemoTranslation } from "./types";

type Props = {
  current: DemoTranslation;
  onSuccess?: () => void;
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
      {/* Selected button */}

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
              ? "text-white font-medium"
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
          className="text-white/50 text-lg shrink-0"
        >
          ↓
        </motion.span>
      </button>

      {/* Dropdown */}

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
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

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

  async function submitSurvey() {
    if (loading || done) return;

    setLoading(true);

    try {
      const { error } = await supabase
        .from("demo_surveys")
        .insert({
          wanted_demo:
            answers.wanted_demo || null,

          demo_length:
            answers.demo_length || null,

          convincing_content:
            answers.convincing_content || null,

          simplicity:
            answers.simplicity || null,

          first_feature:
            answers.first_feature || null,

          comments:
            answers.comments.trim() || null,
        });

      if (error) {
        console.error(
          "Demo survey error:",
          error
        );
      }

      setDone(true);

      onSuccess?.();
    } catch (error) {
      console.error(
        "Demo survey unexpected error:",
        error
      );

      setDone(true);

      onSuccess?.();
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

        <h2 className="
          text-2xl
          font-black
          tracking-tight
          sm:text-3xl
        ">
          {current.surveyTitle}
        </h2>

        <p className="
          mx-auto
          mt-3
          max-w-xl
          text-sm
          leading-6
          text-white/45
          sm:text-base
        ">
          {current.surveySubtitle}
        </p>
      </div>

      {/* Question 1 */}

      <div className="mb-7">
        <label className="
          mb-3
          block
          text-sm
          font-bold
          text-white/90
          sm:text-base
        ">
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
        <label className="
          mb-3
          block
          text-sm
          font-bold
          text-white/90
          sm:text-base
        ">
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
        <label className="
          mb-3
          block
          text-sm
          font-bold
          text-white/90
          sm:text-base
        ">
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
        <label className="
          mb-3
          block
          text-sm
          font-bold
          text-white/90
          sm:text-base
        ">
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
        <label className="
          mb-3
          block
          text-sm
          font-bold
          text-white/90
          sm:text-base
        ">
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
        <label className="
          mb-3
          block
          text-sm
          font-bold
          text-white/90
          sm:text-base
        ">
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
          <div className="mb-3 text-3xl">
            🎉
          </div>

          <h3 className="
            text-xl
            font-bold
            text-green-300
          ">
            {current.surveyThanksTitle}
          </h3>

          <p className="
            mt-2
            text-sm
            leading-6
            text-gray-300
          ">
            {current.surveyThanksText}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}