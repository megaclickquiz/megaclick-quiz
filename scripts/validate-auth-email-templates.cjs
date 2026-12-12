const fs = require("node:fs");
const path = require("node:path");

const languages = [
  "he", "en", "es", "fr", "de", "ar", "zh", "ja", "ko", "pt",
  "it", "ru", "hi", "tr", "nl", "pl", "sv", "da", "no", "th"
];

const templates = [
  path.join(process.cwd(), "supabase/auth/templates/confirm-signup.html"),
  path.join(process.cwd(), "supabase/auth/templates/reset-password.html")
];

const failures = [];

for (const file of templates) {
  const name = path.relative(process.cwd(), file);
  if (!fs.existsSync(file)) {
    failures.push(`${name}: file is missing`);
    continue;
  }

  const source = fs.readFileSync(file, "utf8");
  for (const language of languages) {
    const marker = `eq .Data.preferred_language "${language}"`;
    if (!source.includes(marker)) failures.push(`${name}: missing language ${language}`);
  }

  const elseIfCount = (source.match(/\\{\\{ else if eq \.Data\.preferred_language/g) || []).length;
  if (elseIfCount !== languages.length - 1) {
    failures.push(`${name}: expected ${languages.length - 1} localized branches, found ${elseIfCount}`);
  }

  const templateStarts = (source.match(/\\{\\{ if /g) || []).length;
  const templateEnds = (source.match(/\\{\\{ end \\}\\}/g) || []).length;
  if (templateStarts !== 2 || templateEnds !== 2) {
    failures.push(`${name}: unexpected Go template block structure (${templateStarts} if / ${templateEnds} end)`);
  }

  for (const required of ["{{ .ConfirmationURL }}", "{{ .SiteURL }}", "<html", "</html>", "<body>", "</body>"]) {
    if (!source.includes(required)) failures.push(`${name}: missing required marker ${required}`);
  }
}

if (failures.length) {
  console.error("Auth email template validation failed:");
  console.error(failures.join("\\n"));
  process.exit(1);
}

console.log(`Auth email template validation passed for ${templates.length} templates and ${languages.length} languages.`);
