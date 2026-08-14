import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

const languages = [
  "he", "en", "es", "fr", "de", "ar", "zh", "ja", "ko",
  "pt", "it", "ru", "hi", "tr", "nl", "pl", "sv", "da", "no", "th",
] as const;

const routes = [
  "",
  "/demo",
  "/coming-soon",
  "/legal/terms",
  "/legal/privacy",
  "/legal/cookies",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return languages.flatMap((language) =>
    routes.map((path) => ({
      url: `${SITE_URL}/${language}${path}`,
    }))
  );
}
