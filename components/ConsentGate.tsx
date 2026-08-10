"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import {
  getConsent,
  saveConsent,
  type ConsentPreferences,
} from "@/lib/consent";
import { useLanguage } from "@/components/LanguageProvider";
import translations from "@/lib/translations";

export default function ConsentGate({
  children,
}: {
  children: ReactNode;
}) {
  const { language } = useLanguage();

  const currentLanguage = translations[language] ? language : "en";
  const t = translations[currentLanguage].consent;

  const [consent, setConsent] = useState<ConsentPreferences | null>(null);
  const [ready, setReady] = useState(false);

  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [preferences, setPreferences] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const sync = () => {
      const existing = getConsent();

      setConsent(existing);

      if (existing) {
        setAnalytics(existing.analytics);
        setPreferences(existing.preferences);
        setMarketing(existing.marketing);
      } else {
        setAnalytics(false);
        setPreferences(false);
        setMarketing(false);
      }
    };

    sync();
    setReady(true);

    window.addEventListener("megaclick-consent-updated", sync);

    return () => {
      window.removeEventListener("megaclick-consent-updated", sync);
    };
  }, []);

  function applyConsent(
    values: Omit<ConsentPreferences, "essential">
  ) {
    saveConsent(values);
    setConsent(getConsent());
    setManage(false);
  }

  function acceptAll() {
    applyConsent({
      analytics: true,
      preferences: true,
      marketing: true,
    });
  }

  function rejectOptional() {
    applyConsent({
      analytics: false,
      preferences: false,
      marketing: false,
    });
  }

  function saveChoices() {
    applyConsent({
      analytics,
      preferences,
      marketing,
    });
  }

  function openSettings() {
    const existing = getConsent();

    if (existing) {
      setAnalytics(existing.analytics);
      setPreferences(existing.preferences);
      setMarketing(existing.marketing);
    }

    setManage(true);
  }

  if (!ready) {
    return null;
  }

  return (
    <>
      {children}

      {consent ? (
        <button
          type="button"
          onClick={openSettings}
          className="fixed bottom-4 left-4 z-[9998] rounded-full border border-white/15 bg-slate-900/95 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-xl transition hover:bg-slate-800"
          aria-label={t.settings}
        >
          {t.settings}
        </button>
      ) : (
        <div
          className="fixed inset-x-0 bottom-0 z-[99999] border-t border-white/10 bg-slate-950/95 text-white shadow-[0_-20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
          role="dialog"
          aria-modal="false"
          aria-labelledby="megaclick-consent-title"
        >
          <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="mb-1 text-sm font-black text-cyan-300">
                  MegaClick
                </p>

                <h2
                  id="megaclick-consent-title"
                  className="text-lg font-black sm:text-xl"
                >
                  {t.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-white/65">
                  {t.body}
                </p>

                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                  <Link
                    href="/legal/terms"
                    className="text-cyan-300 hover:underline"
                  >
                    {t.terms}
                  </Link>

                  <Link
                    href="/legal/privacy"
                    className="text-cyan-300 hover:underline"
                  >
                    {t.privacy}
                  </Link>

                  <Link
                    href="/legal/cookies"
                    className="text-cyan-300 hover:underline"
                  >
                    {t.cookies}
                  </Link>
                </div>
              </div>

              <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto lg:min-w-[460px]">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="rounded-xl bg-cyan-500 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
                >
                  {t.acceptAll}
                </button>

                <button
                  type="button"
                  onClick={rejectOptional}
                  className="rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm font-semibold transition hover:bg-white/[0.09]"
                >
                  {t.rejectOptional}
                </button>

                <button
                  type="button"
                  onClick={openSettings}
                  className="rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold transition hover:bg-white/[0.09]"
                >
                  {t.manage}
                </button>
              </div>
            </div>

            {manage && (
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                  <ConsentRow
                    label={t.essential}
                    description={t.alwaysActive}
                    checked
                    disabled
                  />

                  <ConsentRow
                    label={t.analytics}
                    checked={analytics}
                    onChange={setAnalytics}
                  />

                  <ConsentRow
                    label={t.preferences}
                    checked={preferences}
                    onChange={setPreferences}
                  />

                  <ConsentRow
                    label={t.marketing}
                    checked={marketing}
                    onChange={setMarketing}
                  />
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={saveChoices}
                    className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
                  >
                    {t.save}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function ConsentRow({
  label,
  description,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange?: (value: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4">
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-sm font-semibold text-white">
          {label}
        </span>

        {description && (
          <span className="text-xs text-white/45">
            {description}
          </span>
        )}
      </span>

      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
        className="h-5 w-5 accent-cyan-400"
      />
    </label>
  );
}