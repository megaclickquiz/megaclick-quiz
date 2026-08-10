"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
  onSuccess?: (email: string) => void;
};

export default function ComingSoonEmail({
  current,
  onSuccess,
}: Props) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function continueToSurvey() {
    setError("");

    const normalizedEmail =
      email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError(current.emptyEmail);
      return;
    }

    const regex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(normalizedEmail)) {
      setError(current.invalidEmail);
      return;
    }

    onSuccess?.(normalizedEmail);
  }

  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-black/25 p-5 backdrop-blur-2xl">
      <div className="relative">
        <Mail
          size={20}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              continueToSurvey();
            }
          }}
          placeholder={current.emailPlaceholder}
          autoComplete="email"
          className="
            w-full
            rounded-full
            border
            border-white/10
            bg-white/5
            py-4
            pl-14
            pr-5
            text-base
            text-white
            outline-none
            transition
            placeholder:text-white/30
            focus:border-cyan-400
            focus:bg-white/10
          "
        />
      </div>

      <button
        type="button"
        onClick={continueToSurvey}
        className="
          mt-4
          w-full
          rounded-full
          bg-gradient-to-r
          from-purple-500
          via-blue-500
          to-cyan-400
          py-4
          font-bold
          text-white
          transition-all
          hover:scale-[1.02]
          active:scale-[0.99]
        "
      >
        {current.notifyButton}
      </button>

      {error && (
        <p className="mt-4 text-center text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}