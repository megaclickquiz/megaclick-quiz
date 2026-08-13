import type { MetadataRoute } from "next";
import { supportedLanguages } from "@/lib/languages";
import { localizedUrl } from "@/lib/site";

/**
 * Keep the sitemap focused on public, useful product pages that we actually
 * want discovered through Search. Legal pages remain crawlable and linked
 * from the site, but they do not need sitemap priority for product discovery.
 *
 * `changeFrequency` and `priority` are intentionally omitted: Google ignores
 * those fields. We also omit `lastModified` because this project does not
 * have a trustworthy per-page last-significant-update timestamp.
 */
const publicRoutes = ["", "/demo"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return supportedLanguages.flatMap((language) =>
    publicRoutes.map((path) => ({
      url: localizedUrl(language, path),
    }))
  );
}
