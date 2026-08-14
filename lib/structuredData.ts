import type { SupportedLanguage } from "@/lib/privacyConsent";
import { supportedLanguages } from "@/lib/languages";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "MegaClick",
    url: SITE_URL,
    logo: absoluteUrl("/images/megaclick-logo.png"),
    email: "megaclick.quiz@gmail.com",
    contactPoint: {
      "@type": "ContactPoint",
      email: "megaclick.quiz@gmail.com",
      contactType: "customer support",
      availableLanguage: supportedLanguages,
    },
  };
}

export function websiteSchema(language: SupportedLanguage, description: string) {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "MegaClick",
    url: SITE_URL,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    description,
    inLanguage: language,
  };
}

export function webpageSchema({
  language,
  path,
  name,
  description,
  breadcrumbId,
  mainEntity,
}: {
  language: SupportedLanguage;
  path: string;
  name: string;
  description: string;
  breadcrumbId?: string;
  mainEntity?: Record<string, unknown>;
}) {
  const url = absoluteUrl(`/${language}${path}`);

  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: language,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    ...(breadcrumbId
      ? {
          breadcrumb: {
            "@id": breadcrumbId,
          },
        }
      : {}),
    ...(mainEntity ? { mainEntity } : {}),
  };
}

export function breadcrumbSchema(
  language: SupportedLanguage,
  items: Array<{ name: string; path: string }>
) {
  const itemListElement = items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(`/${language}${item.path}`),
  }));

  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(`/${language}${items[items.length - 1].path}`)}#breadcrumb`,
    itemListElement,
  };
}

export function faqSchema(
  language: SupportedLanguage,
  items: Array<{ q: string; a: string }>
) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(`/${language}`)}#faq`,
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function graphForHome(
  language: SupportedLanguage,
  name: string,
  description: string,
  faqItems: Array<{ q: string; a: string }>
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      websiteSchema(language, description),
      webpageSchema({
        language,
        path: "",
        name,
        description,
        mainEntity: {
          "@id": `${SITE_URL}/#faq`,
        },
      }),
      faqSchema(language, faqItems),
    ],
  };
}

export function graphForPage({
  language,
  path,
  name,
  description,
  breadcrumbItems,
}: {
  language: SupportedLanguage;
  path: string;
  name: string;
  description: string;
  breadcrumbItems: Array<{ name: string; path: string }>;
}) {
  const breadcrumb = breadcrumbSchema(language, breadcrumbItems);

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      websiteSchema(language, description),
      breadcrumb,
      webpageSchema({
        language,
        path,
        name,
        description,
        breadcrumbId: breadcrumb["@id"],
      }),
    ],
  };
}
