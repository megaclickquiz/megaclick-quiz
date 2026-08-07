"use client";

import { useState } from "react";

import { translations } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

import DemoEmail from "./DemoEmail";
import DemoSurvey from "./DemoSurvey";

export default function DemoPage() {
  const { language } = useLanguage();

  const current =
    translations[language].demo;

  const [email, setEmail] =
    useState("");

  const [showSurvey, setShowSurvey] =
    useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white">

      <div className="mx-auto max-w-4xl px-6 py-24">

        <div className="text-center">

          <span className="inline-block rounded-full bg-indigo-500/20 border border-indigo-400/20 px-4 py-2 text-sm font-semibold text-indigo-300">
            {current.badge}
          </span>

          <h1 className="mt-8 text-5xl font-black leading-tight">

            {current.title1}

            <br />

            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              {current.highlight}
            </span>

          </h1>

          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            {current.description}
          </p>

        </div>

        <DemoEmail
          current={current}
          onSuccess={(email) => {
            setEmail(email);
          }}
        />

        {email && !showSurvey && (

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 text-center">

            <h2 className="text-2xl font-bold">
              {current.surveyInviteTitle}
            </h2>

            <p className="mt-3 text-gray-400">
              {current.surveyInviteText}
            </p>

            <button
              onClick={() =>
                setShowSurvey(true)
              }
              className="mt-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-8 py-4 font-bold transition"
            >
              {current.surveyButton}
            </button>

          </div>

        )}

        {showSurvey && (

          <DemoSurvey
            current={current}
            email={email}
          />

        )}

      </div>

    </main>
  );
}