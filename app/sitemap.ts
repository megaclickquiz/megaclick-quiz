import type { MetadataRoute } from "next";

import {
  SUPPORTED_LANGUAGES,
} from "@/lib/i18n";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = [
    {
      path: "",
      changeFrequency:
        "weekly" as const,
      priority: 1,
    },

    {
      path: "/demo",
      changeFrequency:
        "weekly" as const,
      priority: 0.8,
    },

    {
      path: "/coming-soon",
      changeFrequency:
        "weekly" as const,
      priority: 0.8,
    },

    {
      path: "/legal/terms",
      changeFrequency:
        "yearly" as const,
      priority: 0.3,
    },

    {
      path: "/legal/privacy",
      changeFrequency:
        "yearly" as const,
      priority: 0.3,
    },

    {
      path: "/legal/cookies",
      changeFrequency:
        "yearly" as const,
      priority: 0.2,
    },
  ];

  return SUPPORTED_LANGUAGES.flatMap(
    (language) =>
      pages.map((page) => ({
        url:
          `${SITE_URL}/${language}${page.path}`,
        lastModified: now,
        changeFrequency:
          page.changeFrequency,
        priority:
          page.priority,
      }))
  );
}
