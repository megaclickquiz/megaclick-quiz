const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const languages = ["he","en","es","fr","de","ar","zh","ja","ko","pt","it","ru","hi","tr","nl","pl","sv","da","no","th"];
const required = [
  "app/[lang]/page.tsx",
  "app/[lang]/layout.tsx",
  "app/[lang]/demo/page.tsx",
  "app/[lang]/coming-soon/page.tsx",
  "app/[lang]/legal/terms/page.tsx",
  "app/[lang]/legal/privacy/page.tsx",
  "app/[lang]/legal/cookies/page.tsx",
  "app/sitemap.ts",
  "app/robots.ts",
  "middleware.ts",
  "lib/site.ts",
  "lib/translations/index.ts",
  "lib/legal/content.ts",
];

function fail(message) {
  console.error(`\n❌ ${message}\n`);
  process.exit(1);
}

for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) {
    fail(`Missing required file: ${file}`);
  }
}

const nextConfig = fs.readFileSync(
  path.join(root, "next.config.js"),
  "utf8"
);

if (/ignoreBuildErrors:\s*true/.test(nextConfig)) {
  fail("next.config.js must not ignore TypeScript build errors.");
}

if (/ignoreDuringBuilds:\s*true/.test(nextConfig)) {
  fail("next.config.js must not ignore ESLint build errors.");
}

const indexFile = fs.readFileSync(
  path.join(root, "lib/translations/index.ts"),
  "utf8"
);

for (const lang of languages) {
  const file = path.join(
    root,
    "lib/translations",
    `${lang}.ts`
  );

  if (!fs.existsSync(file)) {
    fail(`Missing translation file: ${lang}.ts`);
  }

  if (!indexFile.includes(`import { ${lang} }`)) {
    fail(`Language ${lang} is not registered.`);
  }
}

function getNamedObject(filePath, variableName) {
  const text = fs.readFileSync(filePath, "utf8");
  const source = ts.createSourceFile(
    filePath,
    text,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  );

  let object = null;

  function visit(node) {
    if (
      ts.isVariableDeclaration(node) &&
      node.name.getText(source) === variableName &&
      node.initializer &&
      ts.isObjectLiteralExpression(node.initializer)
    ) {
      object = node.initializer;
    }
    ts.forEachChild(node, visit);
  }

  visit(source);

  if (!object) {
    fail(`Could not locate translation object '${variableName}' in ${filePath}`);
  }

  function serialize(value) {
    const result = {};

    for (const property of value.properties) {
      if (!ts.isPropertyAssignment(property)) continue;

      const key = property.name
        .getText(source)
        .replace(/^['"]|['"]$/g, "");

      const initializer = property.initializer;

      if (ts.isObjectLiteralExpression(initializer)) {
        result[key] = serialize(initializer);
      } else if (ts.isArrayLiteralExpression(initializer)) {
        result[key] = "__array__";
      } else {
        result[key] = "__value__";
      }
    }

    return result;
  }

  return serialize(object);
}

function diffStructure(reference, current, prefix = "") {
  const missing = [];
  const extra = [];

  for (const key of Object.keys(reference)) {
    const full = prefix ? `${prefix}.${key}` : key;

    if (!(key in current)) {
      missing.push(full);
      continue;
    }

    if (
      reference[key] === "__value__" ||
      reference[key] === "__array__"
    ) {
      if (reference[key] !== current[key]) {
        missing.push(full);
      }
      continue;
    }

    if (
      typeof current[key] !== "object" ||
      current[key] === null
    ) {
      missing.push(full);
      continue;
    }

    const nested = diffStructure(
      reference[key],
      current[key],
      full
    );

    missing.push(...nested.missing);
    extra.push(...nested.extra);
  }

  for (const key of Object.keys(current)) {
    if (!(key in reference)) {
      extra.push(prefix ? `${prefix}.${key}` : key);
    }
  }

  return { missing, extra };
}

const reference = getNamedObject(
  path.join(root, "lib/translations/en.ts"),
  "en"
);

for (const lang of languages) {
  const current = getNamedObject(
    path.join(root, "lib/translations", `${lang}.ts`),
    lang
  );

  const diff = diffStructure(reference, current);

  if (diff.missing.length || diff.extra.length) {
    fail(
      `Translation structure mismatch in ${lang}. Missing: ${diff.missing.join(", ") || "none"}. Extra: ${diff.extra.join(", ") || "none"}.`
    );
  }
}

// Legal content: all languages must expose 23 translated sections and no body may be duplicated.
const legalPath = path.join(root, "lib/legal/content.ts");
const legalText = fs.readFileSync(legalPath, "utf8");
const languageMarkers = [
  ...legalText.matchAll(/^  ([a-z]{2}): \{/gm),
].map((match) => match[1]);

for (const lang of languages) {
  if (!languageMarkers.includes(lang)) {
    fail(`Legal content missing language: ${lang}`);
  }
}

for (const [index, lang] of languageMarkers.entries()) {
  const start = legalText.indexOf(`  ${lang}: {`);
  const next = languageMarkers[index + 1];
  const end = next
    ? legalText.indexOf(`  ${next}: {`, start + 1)
    : legalText.length;
  const chunk = legalText.slice(start, end);
  const bodies = [...chunk.matchAll(/body:\s*"((?:\\.|[^"\\])*)"/g)].map(
    (match) => match[1]
  );

  if (bodies.length !== 23) {
    fail(`Legal content for ${lang} has ${bodies.length} sections; expected 23.`);
  }

  if (new Set(bodies).size !== bodies.length) {
    fail(`Legal content for ${lang} contains duplicated section text.`);
  }
}

// Catch hard-coded localized path construction.
const offenders = [];
const roots = ["app", "components", "lib"];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git"].includes(entry.name)) continue;

    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walk(full);
      continue;
    }

    if (/\.(ts|tsx)$/.test(entry.name)) {
      const content = fs.readFileSync(full, "utf8");

      if (/`\/\$\{language\}\//.test(content)) {
        offenders.push(path.relative(root, full));
      }
    }
  }
}

for (const base of roots) walk(path.join(root, base));

if (offenders.length) {
  fail(
    `Hard-coded localized paths remain: ${offenders.join(", ")}. Use localizedPath().`
  );
}

console.log(
  `✅ Production checks passed: ${languages.length} languages, translation structures, 23 legal sections per language, and localized routing.`
);
