const fs = require("fs");
const path = require("path");

const translationsDir = path.join(process.cwd(), "lib", "translations");
const files = fs.readdirSync(translationsDir)
  .filter((name) => name.endsWith(".ts") && name !== "index.ts")
  .sort();

function extractObjectKeys(source, objectName) {
  const marker = new RegExp(`(?:^|\\n)\\s*["']?${objectName}["']?\s*:\\s*\\{`, "m");
  const match = marker.exec(source);
  if (!match) throw new Error(`Missing ${objectName}`);

  const start = match.index + match[0].lastIndexOf("{");
  let depth = 0;
  let end = -1;

  for (let i = start; i < source.length; i += 1) {
    if (source[i] === "{") depth += 1;
    if (source[i] === "}") {
      depth -= 1;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }

  if (end === -1) throw new Error(`Could not parse ${objectName}`);

  const block = source.slice(start + 1, end);
  const keys = [];
  for (const line of block.split(/\r?\n/)) {
    const keyMatch = line.match(/^\s{4}["']?([A-Za-z0-9_]+)["']?\s*:/);
    if (keyMatch) keys.push(keyMatch[1]);
  }
  return new Set(keys);
}

const expected = [
  "badge",
  "title1",
  "highlight",
  "description",
  "emailPlaceholder",
  "notifyButton",
  "loading",
  "successTitle",
  "successText",
  "emptyEmail",
  "invalidEmail",
  "duplicate",
  "error",
  "surveyInviteTitle",
  "surveyInviteText",
  "surveyButton",
  "surveyTitle",
  "surveySubtitle",
  "wantedDemoQuestion",
  "demoLengthQuestion",
  "convincingQuestion",
  "simplicityQuestion",
  "firstFeatureQuestion",
  "commentsQuestion",
  "commentsPlaceholder",
  "selectOption",
  "demoAI",
  "demoLiveGame",
  "demoIVR",
  "demoFullPlatform",
  "lessThan2",
  "between2and5",
  "between5and10",
  "moreThan10",
  "seeGameCreation",
  "seeRealPlayers",
  "seeScoreboard",
  "seeEverything",
  "veryImportant",
  "important",
  "notImportant",
  "featureAI",
  "featureQR",
  "featureIVR",
  "featureDocuments",
  "featureManual",
  "sendSurvey",
  "surveyThanksTitle",
  "surveyThanksText",
  "features"
];

const expectedSet = new Set(expected);
const errors = [];

for (const file of files) {
  const source = fs.readFileSync(path.join(translationsDir, file), "utf8");
  const keys = extractObjectKeys(source, "demoComingSoon");
  const missing = expected.filter((key) => !keys.has(key));
  const extra = [...keys].filter((key) => !expectedSet.has(key));
  if (missing.length || extra.length) {
    errors.push(`${file}: missing=[${missing.join(", ")}] extra=[${extra.join(", ")}]`);
  }

  const heroMatch = source.match(/["']?hero["']?\s*:\s*\{([\s\S]*?)\n\s*\}\s*,\s*["']?features["']?\s*:/);
  if (!heroMatch || !/["']?ctaSecondary["']?\s*:/.test(heroMatch[1])) {
    errors.push(`${file}: hero.ctaSecondary is missing`);
  }
}

if (errors.length) {
  console.error("Translation consistency check failed:");
  console.error(errors.join("\\n"));
  process.exit(1);
}

console.log(`Translation consistency check passed for ${files.length} languages.`);
