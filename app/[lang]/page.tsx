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
import { seo } from "@/lib/seo";
import { translations } from "@/lib/translations";
import { supportedLanguages } from "@/lib/languages";
import type { SupportedLanguage } from "@/lib/privacyConsent";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

export function generateStaticParams() {
  return supportedLanguages.map((lang) => ({ lang }));
}

export default function Home({ params }: { params: { lang: string } }) {
  const language = params.lang as SupportedLanguage;
  const localizedSeo = seo[language];
  const current = translations[language];
  const pageUrl = `${SITE_URL}/${language}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "MegaClick",
        url: SITE_URL,
        logo: `${SITE_URL}/images/megaclick-logo.png`,
        email: "megaclick.quiz@gmail.com",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "MegaClick",
        url: SITE_URL,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        description: localizedSeo.description,
        inLanguage: language,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}/#webpage`,
        url: pageUrl,
        name: localizedSeo.title,
        description: localizedSeo.description,
        inLanguage: language,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}/#faq`,
        url: `${pageUrl}#faq`,
        inLanguage: language,
        mainEntity: current.faq.items.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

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
