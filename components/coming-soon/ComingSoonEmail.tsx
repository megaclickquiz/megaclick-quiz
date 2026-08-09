"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { Mail } from "lucide-react";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
  onSuccess?: (email: string) => void;
};

export default function ComingSoonEmail({ current, onSuccess }: Props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function joinWaitlist() {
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
    setEmail("");
    onSuccess?.(normalizedEmail);

    confetti({
      particleCount: 180,
      spread: 110,
      startVelocity: 40,
      origin: { y: 0.6 },
    });

    setLoading(false);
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
          placeholder={current.emailPlaceholder}
          disabled={loading}
          autoComplete="email"
          className="w-full rounded-full border border-white/10 bg-white/5 py-4 pl-14 pr-5 text-base outline-none transition focus:border-cyan-400 disabled:opacity-60"
        />
      </div>

      <button
        type="button"
        onClick={joinWaitlist}
        disabled={loading}
        className="mt-4 w-full rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 py-4 font-bold transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? current.loading : current.notifyButton}
      </button>

      {error && (
        <p className="mt-4 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}
  