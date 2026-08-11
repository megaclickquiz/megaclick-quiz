"use client";

import Link from "next/link";

import { useLanguage } from "@/components/LanguageProvider";

import { legalDocuments } from "@/lib/legal/content";
import { translations } from "@/lib/translations";

import { localizedPath } from "@/lib/i18n";

type Props = {
  kind: "terms" | "privacy" | "cookies";
};

export default function LegalDocumentPage({
  kind,
}: Props) {
  const { language } =
    useLanguage();

  const localized =
    legalDocuments[language] ??
    legalDocuments.en;

  const document =
    localized[kind];

  const ui =
    translations[language]?.consent ??
    translations.en.consent;

  const nav = [
    [
      "terms",
      localized.terms.title,
      "/legal/terms",
    ],
    [
      "privacy",
      localized.privacy.title,
      "/legal/privacy",
    ],
    [
      "cookies",
      localized.cookies.title,
      "/legal/cookies",
    ],
  ] as const;

  return (
    <main
      dir={
        language === "he" ||
        language === "ar"
          ? "rtl"
          : "ltr"
      }
      className="min-h-screen bg-slate-950 px-5 py-14 text-white sm:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm">
          <Link
            href={localizedPath(
              language,
              "/"
            )}
            className="text-cyan-300 hover:underline"
          >
            MegaClick
          </Link>

          <span className="text-white/30">
            /
          </span>

          <span className="text-white/60">
            {document.title}
          </span>
        </div>

        <article className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl sm:p-10">
          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
            {document.title}
          </h1>

          <p className="mt-3 text-xs text-white/40">
            {document.updated}
          </p>

          <p className="mt-8 text-base leading-8 text-white/75">
            {document.intro}
          </p>

          <div className="mt-10 space-y-8">
            {document.sections.map(
              (section) => (
                <section
                  key={section.title}
                  className="border-t border-white/10 pt-7"
                >
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    {section.title}
                  </h2>

                  <p className="mt-3 leading-8 text-white/70">
                    {section.body}
                  </p>
                </section>
              )
            )}
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-sm leading-7 text-white/50">
            MegaClick
          </div>
        </article>

        <nav className="mt-6 flex flex-wrap gap-3 text-sm">
          {nav.map(
            ([key, label, href]) => (
              <Link
                key={key}
                href={localizedPath(
                  language,
                  href
                )}
                className={`rounded-full border px-4 py-2 transition ${
                  key === kind
                    ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                    : "border-white/10 text-white/60 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {label}
              </Link>
            )
          )}
        </nav>

        <div className="sr-only">
          {ui.terms}{" "}
          {ui.privacy}{" "}
          {ui.cookies}
        </div>
      </div>
    </main>
  );
}
