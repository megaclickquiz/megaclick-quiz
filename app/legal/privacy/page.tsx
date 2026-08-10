"use client";

import Link from "next/link";

const sections = [
  {
    title: "1. Introduction",
    paragraphs: [
      "MegaClick respects your privacy and is committed to handling personal information responsibly.",
      "This Privacy Policy explains what information we may collect when you use the MegaClick website, why we collect it, how we may use it, and the choices available to you.",
      "MegaClick is currently under development. The information and features described in this policy may change as the website and services develop.",
    ],
  },
  {
    title: "2. Information We Collect",
    paragraphs: [
      "The information we collect depends on how you interact with the website.",
    ],
    bullets: [
      "Email addresses that you voluntarily submit through a waiting list, survey or other form.",
      "Answers and feedback that you voluntarily provide through surveys.",
      "Language or language preference information used to provide the website in an appropriate language.",
      "Technical information that may be made available to us through your browser or device when permitted, such as browser type, device information, approximate location and IP-related information.",
      "Information relating to your interaction with the website, such as pages viewed, events and general usage information, where permitted by applicable law and your consent where required.",
    ],
  },
  {
    title: "3. Survey Information",
    paragraphs: [
      "MegaClick may ask visitors to participate in surveys concerning the website, planned features, demonstrations, user preferences, pricing or other aspects of the service.",
      "Survey responses are voluntarily provided by you. We may use these responses to understand user needs, improve the website, evaluate potential features and make product or business decisions.",
      "We do not require you to provide information that is unnecessary for a survey. Please avoid submitting passwords, financial information, government identification numbers or other highly sensitive information unless specifically requested through an appropriate secure process.",
    ],
  },
  {
    title: "4. Email Addresses",
    paragraphs: [
      "If you provide your email address, we may store it together with information associated with the form or survey through which you provided it.",
      "We may use your email address to send you updates you requested, communicate regarding the relevant survey or waiting list, and administer the relevant service.",
      "We may also use information associated with an email submission to understand demand for the service and improve the website.",
      "We will not treat your submission as permission to send unrelated marketing communications where applicable law requires separate consent.",
    ],
  },
  {
    title: "5. How We Use Information",
    paragraphs: [
      "Depending on the circumstances and applicable law, MegaClick may use information for purposes including:",
    ],
    bullets: [
      "Providing and operating the website.",
      "Processing survey and waiting-list submissions.",
      "Responding to requests and communications.",
      "Understanding how visitors use the website.",
      "Improving the website, features and user experience.",
      "Testing and developing planned services.",
      "Detecting abuse, fraud, security incidents and technical problems.",
      "Maintaining the security and integrity of the website.",
      "Complying with applicable legal obligations.",
      "Using analytics and measurement technologies where permitted.",
    ],
  },
  {
    title: "6. Cookies and Similar Technologies",
    paragraphs: [
      "MegaClick may use cookies, local storage and similar technologies.",
      "Some technologies may be necessary for the website to function. Others may be used for preferences, analytics, measurement or other purposes.",
      "Where applicable law requires consent before non-essential cookies or similar technologies are used, we will request consent through our cookie consent mechanism before activating those technologies.",
      "You can review and manage available cookie choices through the cookie controls provided on the website.",
      "For additional information, please read our Cookies Policy.",
    ],
  },
  {
    title: "7. Analytics",
    paragraphs: [
      "MegaClick may use analytics services to understand website usage, measure performance and improve the service.",
      "Depending on the configuration and applicable law, analytics services may process information such as page views, events, browser information, device information, approximate geographic information and identifiers associated with cookies or similar technologies.",
      "Non-essential analytics technologies will be used subject to the consent requirements applicable to the visitor.",
      "Analytics settings may change as the website develops.",
    ],
  },
  {
    title: "8. Google Services",
    paragraphs: [
      "MegaClick may use Google services such as Google Analytics and Google Search Console to understand website performance and usage.",
      "These services may process information in accordance with their own policies and the configuration implemented by MegaClick.",
      "MegaClick may adjust, disable or replace third-party analytics services as the website develops.",
    ],
  },
  {
    title: "9. Third-Party Service Providers",
    paragraphs: [
      "MegaClick may use third-party providers to host, operate, secure, analyze or support the website.",
      "For example, our infrastructure may involve hosting, database, analytics, email, AI or other technical service providers.",
      "These providers may process information on our behalf where necessary to provide their services, subject to applicable contractual, technical and legal safeguards.",
    ],
  },
  {
    title: "10. Supabase and Data Storage",
    paragraphs: [
      "MegaClick may use Supabase or similar infrastructure to store information submitted through website forms and surveys.",
      "Information stored in these systems may include email addresses, survey responses, timestamps and other fields necessary for the operation of the relevant feature.",
      "Access to stored information is restricted through technical and database security controls appropriate to the service.",
    ],
  },
  {
    title: "11. Data Retention",
    paragraphs: [
      "We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, unless a longer period is required or permitted by law.",
      "Retention periods may depend on the type of information, the purpose of processing, operational requirements, legal obligations and security considerations.",
      "Analytics and third-party services may have separate retention settings and policies.",
    ],
  },
  {
    title: "12. Data Security",
    paragraphs: [
      "MegaClick uses reasonable technical and organizational measures designed to protect information against unauthorized access, loss, misuse, alteration or disclosure.",
      "However, no Internet transmission, website, database or storage system can be guaranteed to be completely secure.",
      "You should avoid submitting sensitive information that is not necessary for the relevant feature.",
    ],
  },
  {
    title: "13. Data Sharing",
    paragraphs: [
      "MegaClick does not sell your personal information merely because you use the website.",
      "Information may be disclosed to service providers and other parties where reasonably necessary to operate the website, provide requested services, protect the website, comply with legal obligations or otherwise as permitted by applicable law.",
      "We may also disclose information where necessary to protect the rights, safety or property of MegaClick, its users or others.",
    ],
  },
  {
    title: "14. International Data Transfers",
    paragraphs: [
      "MegaClick and its service providers may process or store information in countries other than the country in which you live.",
      "Where applicable law requires safeguards for international transfers of personal information, appropriate mechanisms will be used to the extent required.",
    ],
  },
  {
    title: "15. Your Privacy Rights",
    paragraphs: [
      "Depending on where you live and which laws apply to you, you may have rights concerning your personal information.",
      "These may include rights to access, correct, delete, restrict or object to certain processing, receive a copy of certain information, withdraw consent where processing is based on consent, or lodge a complaint with a relevant supervisory authority.",
      "The availability and scope of these rights depend on applicable law and relevant exceptions.",
    ],
  },
  {
    title: "16. Requests Concerning Your Information",
    paragraphs: [
      "If you want to ask about personal information that MegaClick may hold about you, or request correction or deletion where applicable, please contact us using the contact information published on the website.",
      "We may need to verify your identity before completing certain requests in order to protect personal information from unauthorized disclosure.",
    ],
  },
  {
    title: "17. Children",
    paragraphs: [
      "MegaClick does not knowingly seek to collect personal information from children in circumstances where doing so would violate applicable law.",
      "Where a particular feature has an age restriction, users who do not meet the applicable age requirement should not use that feature.",
      "If you believe that a child has provided personal information to MegaClick improperly, please contact us.",
    ],
  },
  {
    title: "18. Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes to the website, services, technologies, legal requirements or business practices.",
      "When we make changes, we may update the date displayed on this page and provide additional notice where required by law.",
    ],
  },
  {
    title: "19. Relationship With Other Policies",
    paragraphs: [
      "This Privacy Policy should be read together with the MegaClick Terms of Service and Cookies Policy.",
      "Those documents may contain additional information about your use of the website and the technologies used to operate it.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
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
              Privacy Policy
            </h1>

            <p className="mt-4 text-sm text-white/50">
              Last updated: August 2026
            </p>

            <p className="mt-6 max-w-4xl text-base leading-8 text-white/70 sm:text-lg">
              This Privacy Policy explains how MegaClick may collect, use,
              store and protect information when you use the website, submit a
              survey, join a waiting list or otherwise interact with MegaClick.
            </p>
          </div>
        </div>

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
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900"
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

              {section.bullets && (
                <ul className="mt-5 space-y-3 pl-5">
                  {section.bullets.map((bullet, index) => (
                    <li
                      key={index}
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

        <section className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          <h2 className="text-xl font-semibold sm:text-2xl">
            Questions about privacy?
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
            If you have a privacy question or would like to make a request
            concerning your personal information, please contact MegaClick
            through the contact information published on the website.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/90"
            >
              Back to MegaClick
            </Link>

            <Link
              href="/legal/terms"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/75 transition hover:bg-white/[0.08] hover:text-white"
            >
              Terms of Service
            </Link>

            <Link
              href="/legal/cookies"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/75 transition hover:bg-white/[0.08] hover:text-white"
            >
              Cookies Policy
            </Link>
          </div>
        </section>

        <footer className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} MegaClick. All rights reserved.
        </footer>
      </div>
    </main>
  );
}