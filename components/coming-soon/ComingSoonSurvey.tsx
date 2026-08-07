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
    <div>
      Coming Soon Survey
    </div>
  );
}