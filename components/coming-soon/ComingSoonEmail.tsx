"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
  onSuccess?: (email: string) => void;
  onEmailChange?: (email: string) => void;
};

export default function ComingSoonEmail({
  current,
  onSuccess,
  onEmailChange,
}: Props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function continueWithEmail() {
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError(current.emptyEmail);
      return;
    }

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(normalizedEmail)) {
      setError(current.invalidEmail);
      return;
    }

    setLoading(true);

    /*
     * IMPORTANT:
     *
     * The email is NOT submitted or stored here.
     *
     * This component only validates the email and passes it
     * to the next step.
     *
     * The actual Supabase submission happens only after
     * the user chooses YES/NO and presses the final Submit button.
     */
    onSuccess?.(normalizedEmail);

    setLoading(false);
  }

  return (
    <div className="w-full">
      <div className="relative">
        <Mail
          size={20}
          className="
            pointer-events-none
            absolute
            left-5
            top-1/2
            -translate-y-1/2
            text-white/35
          "
        />

        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            onEmailChange?.(e.target.value);
            if (error) {
              setError("");
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              continueWithEmail();
            }
          }}
          placeholder={current.emailPlaceholder}
          disabled={loading}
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
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        />
      </div>

      <button
        type="button"
        onClick={continueWithEmail}
        disabled={loading}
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
          disabled:cursor-not-allowed
          disabled:opacity-60
        "
      >
        {loading
          ? current.loading
          : current.continueButton}
      </button>

      {error && (
        <p className="mt-4 text-center text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}