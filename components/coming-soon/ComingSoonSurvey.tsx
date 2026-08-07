"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { supabase } from "@/lib/supabase";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
  email: string;
};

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
    setLoading(true);

    const { error } =
      await supabase
        .from("coming_soon_surveys")
        .insert({
          email,

          user_type:
            answers.user_type,

          visit_reason:
            answers.visit_reason,

          usage_frequency:
            answers.usage_frequency,

          recommendation:
            answers.recommendation,

          expected_launch:
            answers.expected_launch,

          expected_price:
            answers.expected_price,

          biggest_need:
            answers.biggest_need,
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
      className="
        mt-8
        rounded-3xl
        border
        border-white/10
        bg-black/20
        backdrop-blur-xl
        p-6
      "
    >

      <h2 className="text-2xl font-bold text-center mb-2">
        {current.surveyTitle}
      </h2>

      <p className="text-center text-gray-400 mb-8">
        {current.surveySubtitle}
      </p>

      {/* מי אתה */}
      <div className="mb-6">

        <label className="font-semibold block mb-3">
          {current.userTypeQuestion}
        </label>

        <select
          value={answers.user_type}
          onChange={(e) =>
            updateAnswer(
              "user_type",
              e.target.value
            )
          }
          className="
            w-full
            rounded-xl
            bg-white/5
            border
            border-white/10
            p-3
          "
        >

          <option value="">
            {current.selectOption}
          </option>

          <option value="teacher">
            {current.userTeacher}
          </option>

          <option value="student">
            {current.userStudent}
          </option>

          <option value="business">
            {current.userBusiness}
          </option>

          <option value="parent">
            {current.userParent}
          </option>

          <option value="other">
            {current.userOther}
          </option>

        </select>

      </div>

      {/* למה הגעת ל-MegaClick */}
      <div className="mb-6">

        <label className="font-semibold block mb-3">
          {current.visitReasonQuestion}
        </label>

        <select
          value={answers.visit_reason}
          onChange={(e) =>
            updateAnswer(
              "visit_reason",
              e.target.value
            )
          }
          className="
            w-full
            rounded-xl
            bg-white/5
            border
            border-white/10
            p-3
          "
        >

          <option value="">
            {current.selectOption}
          </option>

          <option value="education">
            {current.reasonEducation}
          </option>

          <option value="business">
            {current.reasonBusiness}
          </option>

          <option value="family">
            {current.reasonFamily}
          </option>

          <option value="events">
            {current.reasonEvents}
          </option>

          <option value="marketing">
            {current.reasonMarketing}
          </option>

          <option value="curious">
            {current.reasonCurious}
          </option>

          <option value="other">
            {current.reasonOther}
          </option>

        </select>

      </div>
            {/* תדירות שימוש */}
            <div className="mb-6">

<label className="font-semibold block mb-3">
  {current.usageQuestion}
</label>

<select
  value={answers.usage_frequency}
  onChange={(e) =>
    updateAnswer(
      "usage_frequency",
      e.target.value
    )
  }
  className="
    w-full
    rounded-xl
    bg-white/5
    border
    border-white/10
    p-3
  "
>

  <option value="">
    {current.selectOption}
  </option>

  <option value="daily">
    {current.daily}
  </option>

  <option value="weekly">
    {current.weekly}
  </option>

  <option value="monthly">
    {current.monthly}
  </option>

  <option value="rarely">
    {current.rarely}
  </option>

</select>

</div>

{/* האם תמליץ */}
<div className="mb-6">

<label className="font-semibold block mb-3">
  {current.recommendQuestion}
</label>

<select
  value={answers.recommendation}
  onChange={(e) =>
    updateAnswer(
      "recommendation",
      e.target.value
    )
  }
  className="
    w-full
    rounded-xl
    bg-white/5
    border
    border-white/10
    p-3
  "
>

  <option value="">
    {current.selectOption}
  </option>

  <option value="yes">
    {current.yes}
  </option>

  <option value="maybe">
    {current.maybe}
  </option>

  <option value="no">
    {current.no}
  </option>

</select>

</div>

{/* מתי לדעתך כדאי להשיק */}
<div className="mb-6">

<label className="font-semibold block mb-3">
  {current.launchQuestion}
</label>

<select
  value={answers.expected_launch}
  onChange={(e) =>
    updateAnswer(
      "expected_launch",
      e.target.value
    )
  }
  className="
    w-full
    rounded-xl
    bg-white/5
    border
    border-white/10
    p-3
  "
>

  <option value="">
    {current.selectOption}
  </option>

  <option value="asap">
    {current.launchASAP}
  </option>

  <option value="1month">
    {current.launch1Month}
  </option>

  <option value="3months">
    {current.launch3Months}
  </option>

  <option value="6months">
    {current.launch6Months}
  </option>

  <option value="ready">
    {current.launchWhenReady}
  </option>

</select>

</div>

{/* כמה היית מוכן לשלם */}
<div className="mb-6">

<label className="font-semibold block mb-3">
  {current.priceQuestion}
</label>

<select
  value={answers.expected_price}
  onChange={(e) =>
    updateAnswer(
      "expected_price",
      e.target.value
    )
  }
  className="
    w-full
    rounded-xl
    bg-white/5
    border
    border-white/10
    p-3
  "
>

  <option value="">
    {current.selectOption}
  </option>

  <option value="free">
    {current.priceFree}
  </option>

  <option value="5">
    {current.price5}
  </option>

  <option value="10">
    {current.price10}
  </option>

  <option value="20">
    {current.price20}
  </option>

  <option value="50">
    {current.price50}
  </option>

  <option value="100+">
    {current.price100}
  </option>

</select>

</div>
      {/* מה הכי חשוב לך? */}
      <div className="mb-8">

        <label className="font-semibold block mb-3">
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
            rounded-xl
            bg-white/5
            border
            border-white/10
            p-3
            resize-none
          "
        />

      </div>

      {!done ? (

        <button
          onClick={submitSurvey}
          disabled={loading}
          className="
            w-full
            rounded-xl
            bg-gradient-to-r
            from-purple-500
            via-blue-500
            to-cyan-400
            py-4
            font-bold
            hover:scale-[1.02]
            transition-all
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
            p-6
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

            {current.surveyThanksTitle}

          </h3>

          <p
            className="
              mt-3
              text-gray-300
            "
          >

            {current.surveyThanksText}

          </p>

        </motion.div>

      )}

    </motion.div>

  );

}