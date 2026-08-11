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

const sitemap = fs.readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
if (!sitemap.includes("SUPPORTED_LANGUAGES")) throw new Error("Sitemap is not language-aware.");

console.log(`Production structure OK: ${langs.length} supported languages.`);
console.log("Required localized routes, SEO helper, sitemap, robots and middleware are present.");
