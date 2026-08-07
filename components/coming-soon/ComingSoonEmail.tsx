"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Mail } from "lucide-react";

import { supabase } from "@/lib/supabase";
import { useLanguage } from "@/components/LanguageProvider";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
  onSuccess?: (email: string) => void;
};
export default function ComingSoonEmail({
  current,
  onSuccess,
}: Props) {
  const { language } = useLanguage();

  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const [error, setError] =
    useState("");

  async function joinWaitlist() {

    setError("");

    if (!email.trim()) {

      setError(
        current.emptyEmail
      );

      return;

    }

    const regex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(email)) {

      setError(
        current.invalidEmail
      );

      return;

    }

    setLoading(true);

    const submittedEmail =
    email.trim().toLowerCase();
  
  const { error } =
    await supabase
      .from("waitlist")
      .insert({
        email: submittedEmail,
        source: "coming-soon",
        language,
      });

    setLoading(false);

    if (error) {

      if (
        error.message
          .toLowerCase()
          .includes("duplicate")
      ) {

        setError(
          current.duplicate
        );

        return;

      }

      setError(
        current.error
      );

      return;

    }

    setSuccess(true);

    setEmail("");
    
    onSuccess?.(submittedEmail);
    
    confetti({
      particleCount: 180,
      spread: 110,
      startVelocity: 40,
      origin: {
        y: 0.6,
      },
    });
  }

  return (

    <div
      className="
      mt-8
      rounded-3xl
      border
      border-white/10
      bg-black/25
      backdrop-blur-2xl
      p-5
      "
    >

      <div className="relative">

        <Mail
          size={20}
          className="
          absolute
          left-5
          top-1/2
          -translate-y-1/2
          text-white/40
          "
        />

        <input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          placeholder={current.emailPlaceholder}
          className="
          w-full
          rounded-full
          border
          border-white/10
          bg-white/5
          pl-14
          pr-5
          py-4
          text-base
          outline-none
          transition
          focus:border-cyan-400
          "
        />

      </div>

      <button
        onClick={joinWaitlist}
        disabled={loading}
        className="
        mt-4
        w-full
        rounded-full
        py-4
        font-bold
        bg-gradient-to-r
        from-purple-500
        via-blue-500
        to-cyan-400
        hover:scale-[1.02]
        transition-all
        disabled:opacity-60
        "
      >

        {loading
          ? current.loading
          : current.notifyButton}

      </button>

      {error && (

        <p
          className="
          mt-4
          text-red-400
          text-sm
          "
        >
          {error}
        </p>

      )}

      {success && (

        <motion.div

          initial={{
            opacity: 0,
            scale: .95
          }}

          animate={{
            opacity: 1,
            scale: 1
          }}

          className="
          mt-4
          rounded-2xl
          border
          border-green-500/20
          bg-green-500/10
          p-4
          "

        >

          <h3
            className="
            text-green-300
            font-bold
            "
          >

            {current.successTitle}

          </h3>

          <p
            className="
            mt-2
            text-white/70
            text-sm
            "
          >

            {current.successText}

          </p>

        </motion.div>

      )}

    </div>

  );

}