"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { supabase } from "@/lib/supabase";

import type { DemoTranslation } from "./types";

type Props = {
  current: DemoTranslation;
  email: string;
};

export default function DemoSurvey({
  current,
  email,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const [done, setDone] =
    useState(false);

  const [answers, setAnswers] =
    useState({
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
    setLoading(true);

    const { error } =
      await supabase
        .from("demo_surveys")
        .insert({
          email,

          wanted_demo:
            answers.wanted_demo,

          demo_length:
            answers.demo_length,

          convincing_content:
            answers.convincing_content,

          simplicity:
            answers.simplicity,

          first_feature:
            answers.first_feature,

          comments:
            answers.comments,
        });

    setLoading(false);

    if (error) {
      console.error(error);
      return;
    }

    setDone(true);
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
      className="mt-8 rounded-3xl border border-white/10 bg-black/20 backdrop-blur-xl p-6"
    >
      <h2 className="text-2xl font-bold text-center mb-2">
        {current.surveyTitle}
      </h2>

      <p className="text-center text-gray-400 mb-8">
        {current.surveySubtitle}
      </p>

      {/* שאלה 1 */}

      <div className="mb-6">
        <label className="font-semibold block mb-3">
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
          className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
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

      {/* שאלה 2 */}

      <div className="mb-6">
        <label className="font-semibold block mb-3">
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
          className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
        >
          <option value="">
            {current.selectOption}
          </option>

          <option value="2">
            {current.lessThan2}
          </option>

          <option value="5">
            {current.between2and5}
          </option>

          <option value="10">
            {current.between5and10}
          </option>

          <option value="more">
            {current.moreThan10}
          </option>
        </select>
      </div>

      {/* שאלה 3 */}

      <div className="mb-6">
        <label className="font-semibold block mb-3">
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
          className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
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

      {/* שאלה 4 */}

      <div className="mb-6">
        <label className="font-semibold block mb-3">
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
          className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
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

      {/* שאלה 5 */}

      <div className="mb-6">
        <label className="font-semibold block mb-3">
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
          className="w-full rounded-xl bg-white/5 border border-white/10 p-3"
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

      {/* שאלה 6 */}

      <div className="mb-8">
        <label className="font-semibold block mb-3">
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
          className="w-full rounded-xl bg-white/5 border border-white/10 p-3 resize-none"
        />
      </div>

      {!done ? (
        <button
          onClick={submitSurvey}
          disabled={loading}
          className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 py-4 font-bold transition"
        >
          {loading
            ? current.loading
            : current.sendSurvey}
        </button>
      ) : (
        <motion.div
          initial={{
            opacity: 0,
            scale: .95,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="rounded-2xl border border-green-500/20 bg-green-500/10 p-5 text-center"
        >
          <h3 className="text-xl font-bold text-green-300">
            {current.surveyThanksTitle}
          </h3>

          <p className="mt-2 text-gray-300">
            {current.surveyThanksText}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}