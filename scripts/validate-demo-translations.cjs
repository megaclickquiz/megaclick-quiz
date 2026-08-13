const fs = require("fs");
const path = require("path");

const dir = path.join(process.cwd(), "lib", "translations");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts");
const keys = new Map();

function extractDemoBlock(source) {
  const start = Math.max(source.indexOf("demo: {"), source.indexOf('"demo": {'));
  if (start < 0) throw new Error("Missing demo block");
  let depth = 0, inString = false, escaped = false;
  let begin = source.indexOf("{", start);
  for (let i = begin; i < source.length; i++) {
    const c = source[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === '"') inString = false;
      continue;
    }
    if (c === '"') { inString = true; continue; }
    if (c === "{") depth++;
    if (c === "}") {
      depth--;
      if (depth === 0) return source.slice(begin + 1, i);
    }
  }
  throw new Error("Unclosed demo block");
}

for (const file of files) {
  const block = extractDemoBlock(fs.readFileSync(path.join(dir, file), "utf8"));
  const found = new Set();
  for (const line of block.split(/\r?\n/)) {
    const m = line.match(/^\s{4}"?([A-Za-z0-9_]+)"?:/);
    if (m) found.add(m[1]);
  }
  keys.set(file, found);
}

const reference = keys.get("en.ts");
const errors = [];
for (const [file, set] of keys) {
  const missing = [...reference].filter((k) => !set.has(k));
  const extra = [...set].filter((k) => !reference.has(k));
  if (missing.length || extra.length) {
    errors.push(`${file}: missing=[${missing.join(", ")}] extra=[${extra.join(", ")}]`);
  }
}
if (errors.length) {
  console.error("Translation consistency check failed:");
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Translation consistency check passed for ${files.length} languages.`);
