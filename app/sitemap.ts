import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://megaclick-quiz.vercel.app";
const languages = [
  "he", "en", "es", "fr", "de", "ar", "zh", "ja", "ko",
  "pt", "it", "ru", "hi", "tr", "nl", "pl", "sv", "da", "no", "th",
] as const;

const routes = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/demo", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/coming-soon", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/legal/terms", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/legal/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/legal/cookies", priority: 0.2, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return languages.flatMap((language) =>
    routes.map((route) => ({
      url: `${SITE_URL}/${language}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    }))
  );
}
