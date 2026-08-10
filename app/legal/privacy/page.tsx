"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { legalContent } from "@/lib/legal/content";
import { content as policyContent } from "@/lib/legal/privacy";

export default function PrivacyPage() {
  const { language } = useLanguage();
  const labels = (legalContent[language] ?? legalContent.en).labels;
  const content = policyContent[language] ?? policyContent.en;
  const active = "privacy";

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/60 transition hover:text-white">
            <span aria-hidden="true">←</span> MegaClick
          </Link>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl sm:p-10">
            <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-white/70">{labels.legal}</div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{content.title}</h1>
            <p className="mt-4 text-sm text-white/50">{content.lastUpdated}</p>
            <p className="mt-6 max-w-4xl text-base leading-8 text-white/70 sm:text-lg">{content.intro}</p>
          </div>
        </div>
        <nav aria-label={labels.pages} className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex flex-wrap gap-2">
            {[{href:"/legal/terms",label:labels.terms,id:"terms"},{href:"/legal/privacy",label:labels.privacy,id:"privacy"},{href:"/legal/cookies",label:labels.cookies,id:"cookies"}].map((item) => (
              <Link key={item.id} href={item.href} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${active===item.id ? "bg-white text-slate-900" : "text-white/65 hover:bg-white/[0.06] hover:text-white"}`}>{item.label}</Link>
            ))}
          </div>
        </nav>
        <div className="space-y-5">
          {content.sections.map((section,index)=>(
            <section key={`${section.title}-${index}`} className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-lg backdrop-blur-xl sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{section.title}</h2>
              <div className="mt-5 space-y-4">{section.paragraphs.map((p,i)=><p key={i} className="text-sm leading-7 text-white/65 sm:text-base sm:leading-8">{p}</p>)}</div>
            </section>
          ))}
        </div>
        <section className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          <h2 className="text-xl font-semibold sm:text-2xl">{content.relatedTitle}</h2>
          <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base sm:leading-8">{content.relatedText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900">{labels.back}</Link>
            <Link href="/legal/terms" className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/75">{labels.terms}</Link>
            <Link href="/legal/privacy" className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/75">{labels.privacyPolicy}</Link>
            <Link href="/legal/cookies" className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/75">{labels.cookiesPolicy}</Link>
          </div>
        </section>
        <footer className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">© {new Date().getFullYear()} MegaClick.</footer>
      </div>
    </main>
  );
}
