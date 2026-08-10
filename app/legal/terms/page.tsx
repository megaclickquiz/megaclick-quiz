"use client";

import Link from "next/link";
import { useMemo } from "react";
import termsContent from "@/lib/legal/terms";

export default function TermsPage() {
  const content = useMemo(() => termsContent, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/60 transition hover:text-white"
          >
            <span aria-hidden="true">←</span>
            MegaClick
          </Link>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl sm:p-10">
            <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-white/70">
              Legal
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              {content.title}
            </h1>

            <p className="mt-4 text-sm text-white/50">
              {content.lastUpdated}
            </p>

            <p className="mt-6 max-w-4xl text-base leading-8 text-white/70 sm:text-lg">
              {content.intro}
            </p>
          </div>
        </div>

        {/* Legal navigation */}
        <nav
          aria-label="Legal pages"
          className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
        >
          <div className="flex flex-wrap gap-2">
            <Link
              href="/legal/terms"
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900"
            >
              Terms
            </Link>

            <Link
              href="/legal/privacy"
              className="rounded-xl px-4 py-2 text-sm text-white/65 transition hover:bg-white/[0.06] hover:text-white"
            >
              Privacy
            </Link>

            <Link
              href="/legal/cookies"
              className="rounded-xl px-4 py-2 text-sm text-white/65 transition hover:bg-white/[0.06] hover:text-white"
            >
              Cookies
            </Link>
          </div>
        </nav>

        {/* Terms */}
        <div className="space-y-5">
          {content.sections.map((section, index) => (
            <section
              key={`${section.title}-${index}`}
              className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-lg backdrop-blur-xl sm:p-8"
            >
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {section.title}
              </h2>

              <div className="mt-5 space-y-4">
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    key={`${section.title}-paragraph-${paragraphIndex}`}
                    className="text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-5 space-y-3 pl-5">
                  {section.bullets.map((bullet, bulletIndex) => (
                    <li
                      key={`${section.title}-bullet-${bulletIndex}`}
                      className="list-disc pl-2 text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Contact */}
        <section className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          <h2 className="text-xl font-semibold sm:text-2xl">
            {content.contactTitle}
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
            {content.contactText}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/90"
            >
              Back to MegaClick
            </Link>

            <Link
              href="/legal/privacy"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/75 transition hover:bg-white/[0.08] hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/legal/cookies"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/75 transition hover:bg-white/[0.08] hover:text-white"
            >
              Cookies Policy
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} MegaClick. All rights reserved.
        </footer>
      </div>
    </main>
  );
}