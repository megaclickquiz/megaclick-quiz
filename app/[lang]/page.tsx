import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import AISection from "@/components/AISection";
import IVRSection from "@/components/IVRSection";
import DemoSection from "@/components/DemoSection";
import FAQSection from "@/components/FAQSection";
import AboutSection from "@/components/AboutSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

import { seo } from "@/lib/seo";
import { translations } from "@/lib/translations";
import { supportedLanguages } from "@/lib/languages";
import type { SupportedLanguage } from "@/lib/privacyConsent";
import { graphForHome } from "@/lib/structuredData";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return supportedLanguages.map((lang) => ({ lang }));
}

export default async function Home(props: { params: Promise<{ lang: string }> }) {
  const params = await props.params;
  if (!supportedLanguages.includes(params.lang as SupportedLanguage)) {
    notFound();
  }

  const language = params.lang as SupportedLanguage;
  const localizedSeo = seo[language];
  const current = translations[language];

  const structuredData = graphForHome(
    language,
    localizedSeo.title,
    localizedSeo.description,
    current.faq.items
  );

  return (
    <>
      <JsonLd data={structuredData} />

      <main>
        <Navbar />
        <Hero />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <Features />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <AISection />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <IVRSection />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <DemoSection />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <FAQSection />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <AboutSection />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <FinalCTA />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <Footer />
      </main>
    </>
  );
}
