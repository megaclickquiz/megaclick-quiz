const fs = require("fs");
const path = require("path");

const root = process.cwd();
const languages = [
  "he","en","es","fr","de","ar","zh","ja","ko","pt",
  "it","ru","hi","tr","nl","pl","sv","da","no","th",
];

const errors = [];
const forbiddenStrings = ["https://megaclick.co.il/demo"];
const requiredFiles = [
  "app/robots.ts",
  "app/sitemap.ts",
  "lib/metadata.ts",
  "lib/seo.ts",
  "app/[lang]/layout.tsx",
  "app/[lang]/page.tsx",
  "components/AnalyticsLoader.tsx",
];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    errors.push(`Missing ${file}`);
  }
}

const seo = fs.readFileSync(path.join(root, "lib/seo.ts"), "utf8");
for (const lang of languages) {
  const marker = new RegExp(`\\n\\s*${lang}:\\s*\\{`);
  if (!marker.test(seo)) errors.push(`Missing SEO entry for ${lang}`);
}

const metadata = fs.readFileSync(path.join(root, "lib/metadata.ts"), "utf8");
for (const needle of ["canonical", "x-default", "alternates", "openGraph", "twitter"]) {
  if (!metadata.includes(needle)) errors.push(`SEO metadata missing ${needle}`);
}

const sitemap = fs.readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
for (const needle of ["he", "en", "ar", "/demo", "/coming-soon", "/legal/privacy"]) {
  if (!sitemap.includes(needle)) errors.push(`Sitemap missing ${needle}`);
}

for (const file of fs.readdirSync(path.join(root, "lib", "translations"))) {
  if (!file.endsWith(".ts") || file === "index.ts") continue;
  const source = fs.readFileSync(path.join(root, "lib", "translations", file), "utf8");
  for (const forbidden of forbiddenStrings) {
    if (source.includes(forbidden)) errors.push(`${file}: stale domain ${forbidden}`);
  }
}

if (errors.length) {
  console.error("SEO validation failed:");
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`SEO validation passed for ${languages.length} languages.`);
