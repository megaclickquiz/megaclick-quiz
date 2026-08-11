import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const langs = ["he","en","es","fr","de","ar","zh","ja","ko","pt","it","ru","hi","tr","nl","pl","sv","da","no","th"];
const required = [
  "app/[lang]/layout.tsx",
  "app/[lang]/page.tsx",
  "app/[lang]/demo/layout.tsx",
  "app/[lang]/demo/page.tsx",
  "app/[lang]/coming-soon/layout.tsx",
  "app/[lang]/coming-soon/page.tsx",
  "app/[lang]/legal/terms/layout.tsx",
  "app/[lang]/legal/terms/page.tsx",
  "app/[lang]/legal/privacy/layout.tsx",
  "app/[lang]/legal/privacy/page.tsx",
  "app/[lang]/legal/cookies/layout.tsx",
  "app/[lang]/legal/cookies/page.tsx",
  "lib/legal/content.ts",
  "lib/seo.ts",
  "app/sitemap.ts",
  "app/robots.ts",
  "middleware.ts",
];

const missing = required.filter((file) => !fs.existsSync(path.join(root, file)));
if (missing.length) {
  console.error("Missing required files:", missing);
  process.exit(1);
}

const analyticsLoader = fs.readFileSync(
  path.join(root, "components/AnalyticsLoader.tsx"),
  "utf8"
);
if (!analyticsLoader.includes("export function AnalyticsLoader") || !analyticsLoader.includes("export default AnalyticsLoader")) {
  throw new Error("AnalyticsLoader must expose both named and default exports.");
}

const nextConfig = fs.readFileSync(
  path.join(root, "next.config.js"),
  "utf8"
);
if (nextConfig.includes("ignoreBuildErrors") || nextConfig.includes("ignoreDuringBuilds")) {
  throw new Error("Production build must not ignore TypeScript or ESLint errors.");
}

const consentSource = fs.readFileSync(
  path.join(root, "lib/privacyConsent.ts"),
  "utf8"
);
const consentVersionMatch = consentSource.match(/CONSENT_VERSION\s*=\s*[\"]([^\"]+)[\"]/);
if (!consentVersionMatch) throw new Error("Unable to read CONSENT_VERSION.");
const consentVersion = consentVersionMatch[1];
const sql = fs.readFileSync(
  path.join(root, "supabase/MEGACLICK_FINAL.sql"),
  "utf8"
);
if (!sql.includes(`expected_consent_version text := '${consentVersion}'`)) {
  throw new Error("Supabase SQL consent version does not match the client consent version.");
}

const sitemap = fs.readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
if (!sitemap.includes("SUPPORTED_LANGUAGES")) throw new Error("Sitemap is not language-aware.");

console.log(`Production structure OK: ${langs.length} supported languages.`);
console.log("Required localized routes, SEO helper, sitemap, robots and middleware are present.");
