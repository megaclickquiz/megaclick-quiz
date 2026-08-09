"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { supabase } from "@/lib/supabase";

import type { DemoTranslation } from "./types";

type Props = {
  current: DemoTranslation;
  onSuccess?: () => void;
};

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
          wanted_demo: answers.wanted_demo || null,
          demo_length: answers.demo_length || null,
          convincing_content:
            answers.convincing_content || null,
          simplicity: answers.simplicity || null,
          first_feature: answers.first_feature || null,
          comments: answers.comments.trim() || null,
        });

      /*
       * בכוונה לא מציגים למשתמש שגיאת Supabase.
       * גם אם השמירה נכשלה, חוויית המשתמש ממשיכה כרגיל.
       */
      if (error) {
        console.error("Demo survey error:", error);
      }

      setDone(true);

      /*
       * אחרי הסקר עוברים לשלב הבא —
       * הזנת האימייל.
       */
      onSuccess?.();
    } catch (error) {
      console.error("Demo survey unexpected error:", error);

      /*
       * גם במקרה של תקלה לא עוצרים את המשתמש.
       */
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
        bg-white/[0.04]
        backdrop-blur-2xl
        p-6
        sm:p-8
        shadow-2xl
      "
    >
      {/* Header */}

      <div className="text-center mb-10">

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
            bg-gradient-to-br
            from-cyan-400/20
            to-purple-500/20
            border
            border-white/10
          "
        >
          <span className="text-xl">
            💡
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black">
          {current.surveyTitle}
        </h2>

        <p className="mt-3 text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
          {current.surveySubtitle}
        </p>

      </div>

      {/* Question 1 */}

      <div className="mb-7">

        <label className="block mb-3 font-semibold">
          {current.wantedDemoQuestion}
        </label>

        <select
          value={answers.wanted_demo}
          onChange={(e) =>
            updateAnswer(
              "wanted_demo",
              e.target.value
            )
          }
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-slate-900
            px-4
            py-4
            text-white
            outline-none
            transition
            focus:border-cyan-400/50
          "
        >
          <option value="">
            {current.selectOption}
          </option>

          <option value="ai">
            {current.demoAI}
          </option>

          <option value="live">
            {current.demoLiveGame}
          </option>

          <option value="ivr">
            {current.demoIVR}
          </option>

          <option value="full">
            {current.demoFullPlatform}
          </option>
        </select>

      </div>

      {/* Question 2 */}

      <div className="mb-7">

        <label className="block mb-3 font-semibold">
          {current.demoLengthQuestion}
        </label>

        <select
          value={answers.demo_length}
          onChange={(e) =>
            updateAnswer(
              "demo_length",
              e.target.value
            )
          }
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-slate-900
            px-4
            py-4
            text-white
            outline-none
            transition
            focus:border-cyan-400/50
          "
        >
          <option value="">
            {current.selectOption}
          </option>

          <option value="less_than_2">
            {current.lessThan2}
          </option>

          <option value="2_to_5">
            {current.between2and5}
          </option>

          <option value="5_to_10">
            {current.between5and10}
          </option>

          <option value="more_than_10">
            {current.moreThan10}
          </option>
        </select>

      </div>

      {/* Question 3 */}

      <div className="mb-7">

        <label className="block mb-3 font-semibold">
          {current.convincingQuestion}
        </label>

        <select
          value={answers.convincing_content}
          onChange={(e) =>
            updateAnswer(
              "convincing_content",
              e.target.value
            )
          }
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-slate-900
            px-4
            py-4
            text-white
            outline-none
            transition
            focus:border-cyan-400/50
          "
        >
          <option value="">
            {current.selectOption}
          </option>

          <option value="creation">
            {current.seeGameCreation}
          </option>

          <option value="players">
            {current.seeRealPlayers}
          </option>

          <option value="scoreboard">
            {current.seeScoreboard}
          </option>

          <option value="everything">
            {current.seeEverything}
          </option>
        </select>

      </div>

      {/* Question 4 */}

      <div className="mb-7">

        <label className="block mb-3 font-semibold">
          {current.simplicityQuestion}
        </label>

        <select
          value={answers.simplicity}
          onChange={(e) =>
            updateAnswer(
              "simplicity",
              e.target.value
            )
          }
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-slate-900
            px-4
            py-4
            text-white
            outline-none
            transition
            focus:border-cyan-400/50
          "
        >
          <option value="">
            {current.selectOption}
          </option>

          <option value="very">
            {current.veryImportant}
          </option>

          <option value="important">
            {current.important}
          </option>

          <option value="not">
            {current.notImportant}
          </option>
        </select>

      </div>

      {/* Question 5 */}

      <div className="mb-7">

        <label className="block mb-3 font-semibold">
          {current.firstFeatureQuestion}
        </label>

        <select
          value={answers.first_feature}
          onChange={(e) =>
            updateAnswer(
              "first_feature",
              e.target.value
            )
          }
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-slate-900
            px-4
            py-4
            text-white
            outline-none
            transition
            focus:border-cyan-400/50
          "
        >
          <option value="">
            {current.selectOption}
          </option>

          <option value="ai">
            {current.featureAI}
          </option>

          <option value="qr">
            {current.featureQR}
          </option>

          <option value="ivr">
            {current.featureIVR}
          </option>

          <option value="documents">
            {current.featureDocuments}
          </option>

          <option value="manual">
            {current.featureManual}
          </option>
        </select>

      </div>

      {/* Question 6 */}

      <div className="mb-8">

        <label className="block mb-3 font-semibold">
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
          placeholder={current.commentsPlaceholder}
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-slate-900
            px-4
            py-4
            text-white
            placeholder:text-gray-500
            outline-none
            transition
            resize-none
            focus:border-cyan-400/50
          "
        />

      </div>

      {/* Submit / Finished */}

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
            shadow-lg
            shadow-indigo-500/10
            transition
            hover:scale-[1.01]
            hover:shadow-indigo-500/20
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
            p-5
            text-center
          "
        >

          <div className="text-3xl mb-2">
            🎉
          </div>

          <h3 className="text-xl font-bold text-green-300">
            {current.surveyThanksTitle}
          </h3>

          <p className="mt-2 text-sm text-gray-300">
            {current.surveyThanksText}
          </p>

        </motion.div>

      )}

    </motion.div>
  );
}