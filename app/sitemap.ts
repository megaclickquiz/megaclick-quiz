import type { MetadataRoute } from "next";
import { supportedLanguages } from "@/lib/languages";
import { localizedUrl } from "@/lib/site";

const publicRoutes = [
  "",
  "/demo",
  "/coming-soon",
  "/legal/terms",
  "/legal/privacy",
  "/legal/cookies",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return supportedLanguages.flatMap((language) =>
    publicRoutes.map((path) => ({
      url: localizedUrl(language, path),
    }))
  );
}
