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
import { localizedPath } from "@/lib/i18n";

export default function ConsentGate({
  children,
}: {
  children: ReactNode;
}) {
  const { language } = useLanguage();

  const currentLanguage =
    translations[language]
      ? language
      : "en";

  const t =
    translations[currentLanguage].consent;

  const [consent, setConsent] =
    useState<ConsentPreferences | null>(null);

  const [ready, setReady] =
    useState(false);

  const [manage, setManage] =
    useState(false);

  const [analytics, setAnalytics] =
    useState(false);

  const [preferences, setPreferences] =
    useState(false);

  const [marketing, setMarketing] =
    useState(false);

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

    window.addEventListener(
      "megaclick-consent-updated",
      sync
    );

    return () => {
      window.removeEventListener(
        "megaclick-consent-updated",
        sync
      );
    };
  }, []);

  function applyConsent(
    values: Omit<
      ConsentPreferences,
      "essential"
    >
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
    } else {
      setAnalytics(false);
      setPreferences(false);
      setMarketing(false);
    }

    setManage(true);
  }

  function closeSettings() {
    setManage(false);
  }

  if (!ready) {
    return null;
  }

  return (
    <>
      {children}

      {consent && (
        <button
          type="button"
          onClick={openSettings}
          className="
            fixed
            bottom-4
            left-4
            z-[9998]
            rounded-full
            border
            border-white/15
            bg-slate-900/95
            px-4
            py-2
            text-xs
            font-semibold
            text-white
            shadow-xl
            backdrop-blur-xl
            transition
            hover:bg-slate-800
          "
          aria-label={t.settings}
        >
          {t.settings}
        </button>
      )}

      {!consent && (
        <div
          className="
            fixed
            inset-x-0
            bottom-0
            z-[99999]
            border-t
            border-white/10
            bg-slate-950/95
            text-white
            shadow-[0_-20px_60px_rgba(0,0,0,0.35)]
            backdrop-blur-2xl
          "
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
                    href={localizedPath(
                      currentLanguage,
                      "/legal/terms"
                    )}
                    className="text-cyan-300 hover:underline"
                  >
                    {t.terms}
                  </Link>

                  <Link
                    href={localizedPath(
                      currentLanguage,
                      "/legal/privacy"
                    )}
                    className="text-cyan-300 hover:underline"
                  >
                    {t.privacy}
                  </Link>

                  <Link
                    href={localizedPath(
                      currentLanguage,
                      "/legal/cookies"
                    )}
                    className="text-cyan-300 hover:underline"
                  >
                    {t.cookies}
                  </Link>
                </div>
              </div>

              <div
                className="
                  flex
                  w-full
                  flex-col
                  gap-2
                  sm:flex-row
                  lg:w-auto
                  lg:min-w-[460px]
                "
              >
                <button
                  type="button"
                  onClick={acceptAll}
                  className="
                    rounded-xl
                    bg-cyan-500
                    px-4
                    py-3
                    text-sm
                    font-bold
                    text-slate-950
                    transition
                    hover:bg-cyan-400
                  "
                >
                  {t.acceptAll}
                </button>

                <button
                  type="button"
                  onClick={rejectOptional}
                  className="
                    rounded-xl
                    border
                    border-white/15
                    bg-white/[0.05]
                    px-4
                    py-3
                    text-sm
                    font-semibold
                    transition
                    hover:bg-white/[0.09]
                  "
                >
                  {t.rejectOptional}
                </button>

                <button
                  type="button"
                  onClick={openSettings}
                  className="
                    rounded-xl
                    border
                    border-white/15
                    px-4
                    py-3
                    text-sm
                    font-semibold
                    transition
                    hover:bg-white/[0.09]
                  "
                >
                  {t.manage}
                </button>
              </div>
            </div>

            {manage && (
              <ConsentSettings
                t={t}
                analytics={analytics}
                preferences={preferences}
                marketing={marketing}
                setAnalytics={setAnalytics}
                setPreferences={setPreferences}
                setMarketing={setMarketing}
                onSave={saveChoices}
                onClose={closeSettings}
              />
            )}
          </div>
        </div>
      )}

      {consent && manage && (
        <div
          className="
            fixed
            inset-0
            z-[99998]
            flex
            items-end
            justify-center
            bg-black/50
            p-4
            backdrop-blur-sm
            sm:items-center
          "
          role="dialog"
          aria-modal="true"
          aria-label={t.settings}
        >
          <div
            className="
              w-full
              max-w-3xl
              rounded-3xl
              border
              border-white/10
              bg-slate-950
              p-5
              text-white
              shadow-2xl
              sm:p-7
            "
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black text-cyan-300">
                  MegaClick
                </p>

                <h2 className="mt-1 text-xl font-black sm:text-2xl">
                  {t.settings}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeSettings}
                className="
                  rounded-full
                  border
                  border-white/10
                  px-3
                  py-2
                  text-sm
                  text-white/70
                  transition
                  hover:bg-white/10
                  hover:text-white
                "
                aria-label={t.close}
              >
                ×
              </button>
            </div>

            <ConsentSettings
              t={t}
              analytics={analytics}
              preferences={preferences}
              marketing={marketing}
              setAnalytics={setAnalytics}
              setPreferences={setPreferences}
              setMarketing={setMarketing}
              onSave={saveChoices}
              onClose={closeSettings}
            />
          </div>
        </div>
      )}
    </>
  );
}

function ConsentSettings({
  t,
  analytics,
  preferences,
  marketing,
  setAnalytics,
  setPreferences,
  setMarketing,
  onSave,
  onClose,
}: {
  t: {
    essential: string;
    alwaysActive: string;
    analytics: string;
    preferences: string;
    marketing: string;
    save: string;
    cancel: string;
    close: string;
  };
  analytics: boolean;
  preferences: boolean;
  marketing: boolean;
  setAnalytics: (value: boolean) => void;
  setPreferences: (value: boolean) => void;
  setMarketing: (value: boolean) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  return (
    <div className="mt-4">
      <div className="grid gap-3 md:grid-cols-2">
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

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          className="
            rounded-xl
            border
            border-white/15
            px-5
            py-2.5
            text-sm
            font-semibold
            text-white
            transition
            hover:bg-white/[0.08]
          "
        >
          {t.cancel}
        </button>

        <button
          type="button"
          onClick={onSave}
          className="
            rounded-xl
            bg-cyan-500
            px-5
            py-2.5
            text-sm
            font-bold
            text-slate-950
            transition
            hover:bg-cyan-400
          "
        >
          {t.save}
        </button>
      </div>
    </div>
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
        onChange={(event) =>
          onChange?.(event.target.checked)
        }
        className="h-5 w-5 accent-cyan-400"
      />
    </label>
  );
}
