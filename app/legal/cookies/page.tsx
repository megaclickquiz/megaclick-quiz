"use client";

import Link from "next/link";

const sections = [
  {
    title: "1. What Are Cookies?",
    paragraphs: [
      "Cookies are small text files or similar identifiers that may be stored on your browser or device when you visit a website.",
      "They can help websites remember information, maintain functionality, understand how visitors use the website, and provide certain features.",
    ],
  },
  {
    title: "2. How MegaClick Uses Cookies",
    paragraphs: [
      "MegaClick may use cookies and similar technologies for several purposes, including operating the website, remembering preferences, measuring website usage, improving performance, and understanding how visitors interact with the service.",
      "The technologies used may change as MegaClick develops.",
    ],
  },
  {
    title: "3. Necessary Technologies",
    paragraphs: [
      "Some cookies or similar technologies may be necessary for the website to operate correctly.",
      "These technologies can support functions such as security, session management, basic website functionality, consent preferences, and other features that cannot reasonably operate without them.",
      "Where applicable law permits necessary technologies to be used without consent, they may remain active even when optional technologies are declined.",
    ],
  },
  {
    title: "4. Analytics and Measurement",
    paragraphs: [
      "MegaClick may use analytics and measurement technologies to understand how visitors use the website and to improve the service.",
      "Depending on the configuration, these technologies may collect information such as pages viewed, interactions, browser information, device information, approximate geographic information, referral information and identifiers associated with cookies or similar technologies.",
      "Where consent is required by applicable law, optional analytics technologies will not be activated until the relevant consent is provided.",
    ],
  },
  {
    title: "5. Google Analytics",
    paragraphs: [
      "MegaClick may use Google Analytics to measure website usage and understand how visitors interact with the website.",
      "Google Analytics may use cookies or similar technologies and may process information according to Google's applicable policies and the configuration implemented by MegaClick.",
      "MegaClick may change, disable or replace analytics providers as the website develops.",
    ],
  },
  {
    title: "6. Your Cookie Choices",
    paragraphs: [
      "When required by applicable law, MegaClick will provide a mechanism allowing you to choose whether to accept optional categories of cookies or similar technologies.",
      "You may be able to accept all optional technologies, reject optional technologies, or manage individual categories depending on the consent interface available to you.",
      "Changing your browser settings may also affect cookies, although disabling certain cookies may affect website functionality.",
    ],
  },
  {
    title: "7. Consent",
    paragraphs: [
      "Where consent is required, MegaClick will request consent before placing or accessing optional cookies or similar technologies covered by that requirement.",
      "A record of your consent choices may itself need to be stored so that the website can remember your decision and respect it on subsequent visits.",
      "Withdrawing consent does not necessarily make previously collected information disappear automatically. Previously collected information may continue to be retained where there is a lawful basis or legal obligation to retain it.",
    ],
  },
  {
    title: "8. Third-Party Technologies",
    paragraphs: [
      "Some technologies used on the website may be provided by third parties.",
      "Third-party providers may process information according to their own privacy policies and terms.",
      "The providers and technologies used by MegaClick may change over time.",
    ],
  },
  {
    title: "9. Local Storage and Similar Technologies",
    paragraphs: [
      "MegaClick may use browser local storage, session storage or similar technologies in addition to traditional cookies.",
      "These technologies may be used to remember preferences, support website functionality or maintain consent-related information.",
      "Where applicable law treats these technologies in the same manner as cookies, MegaClick will apply the relevant consent requirements.",
    ],
  },
  {
    title: "10. Browser Controls",
    paragraphs: [
      "Most modern browsers provide controls for viewing, deleting or blocking cookies.",
      "If you disable cookies through your browser, some parts of MegaClick may not work as intended.",
      "Browser-based controls do not necessarily replace the consent controls provided by MegaClick where those controls are required by applicable law.",
    ],
  },
  {
    title: "11. Data Protection",
    paragraphs: [
      "Information collected through cookies and similar technologies may constitute personal information depending on the circumstances and applicable law.",
      "Our handling of such information is described in the MegaClick Privacy Policy.",
    ],
  },
  {
    title: "12. Retention",
    paragraphs: [
      "Different cookies and technologies may remain on your device for different periods.",
      "Some are temporary and disappear when your browser session ends, while others may remain until they expire or are deleted.",
      "Retention periods for information collected through third-party services may also be determined by those services and their configurations.",
    ],
  },
  {
    title: "13. Changes to This Cookies Policy",
    paragraphs: [
      "MegaClick may update this Cookies Policy when the website, technologies, services or applicable legal requirements change.",
      "The updated version will be published on this page and may include an updated date.",
    ],
  },
  {
    title: "14. More Information",
    paragraphs: [
      "For information about how MegaClick handles personal information more generally, please see our Privacy Policy.",
      "For information about the rules governing your use of the website, please see our Terms of Service.",
    ],
  },
];

export default function CookiesPage() {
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
              Cookies Policy
            </h1>

            <p className="mt-4 text-sm text-white/50">
              Last updated: August 2026
            </p>

            <p className="mt-6 max-w-4xl text-base leading-8 text-white/70 sm:text-lg">
              This Cookies Policy explains how MegaClick may use cookies and
              similar technologies when you visit or interact with the website.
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
              className="rounded-xl px-4 py-2 text-sm text-white/65 transition hover:bg-white/[0.06] hover:text-white"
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
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900"
            >
              Cookies
            </Link>
          </div>
        </nav>

        {/* Policy sections */}
        <div className="space-y-5">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-lg backdrop-blur-xl sm:p-8"
            >
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {section.title}
              </h2>

              <div className="mt-5 space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Related policies */}
        <section className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          <h2 className="text-xl font-semibold sm:text-2xl">
            Related policies
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
            For more information about how MegaClick handles personal
            information and how the website may be used, please review the
            Privacy Policy and Terms of Service.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/legal/terms"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/75 transition hover:bg-white/[0.08] hover:text-white"
            >
              Terms of Service
            </Link>

            <Link
              href="/legal/privacy"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/75 transition hover:bg-white/[0.08] hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/90"
            >
              Back to MegaClick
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