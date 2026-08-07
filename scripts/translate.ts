import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

console.log(process.env.GEMINI_API_KEY);
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const ROOT = process.cwd();

const TRANSLATIONS_DIR = path.join(
  ROOT,
  "lib",
  "translations"
);

const SOURCE_FILE = path.join(
  TRANSLATIONS_DIR,
  "en.ts"
);

const LANGUAGES = [
  { code: "he", name: "Hebrew", native: "עברית" },
  { code: "es", name: "Spanish", native: "Español" },
  { code: "fr", name: "French", native: "Français" },
  { code: "de", name: "German", native: "Deutsch" },
  { code: "ar", name: "Arabic", native: "العربية" },
  { code: "zh", name: "Chinese", native: "中文" },
  { code: "ja", name: "Japanese", native: "日本語" },
  { code: "ko", name: "Korean", native: "한국어" },
  { code: "pt", name: "Portuguese", native: "Português" },
  { code: "it", name: "Italian", native: "Italiano" },
  { code: "ru", name: "Russian", native: "Русский" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "tr", name: "Turkish", native: "Türkçe" },
  { code: "nl", name: "Dutch", native: "Nederlands" },
  { code: "pl", name: "Polish", native: "Polski" },
  { code: "sv", name: "Swedish", native: "Svenska" },
  { code: "da", name: "Danish", native: "Dansk" },
  { code: "no", name: "Norwegian", native: "Norsk" },
  { code: "th", name: "Thai", native: "ไทย" },
];

function sleep(ms: number) {
  return new Promise((resolve) =>
    setTimeout(resolve, ms)
  );
}

function readEnglishSource() {
  return fs.readFileSync(
    SOURCE_FILE,
    "utf8"
  );
}

function cleanCodeBlock(text: string) {
  return text
    .replace(/^```typescript/i, "")
    .replace(/^```ts/i, "")
    .replace(/^```/i, "")
    .replace(/```$/i, "")
    .trim();
}

async function askGemini(prompt: string) {
  const response =
    await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

  return cleanCodeBlock(
    response.text ?? ""
  );
}

async function translateLanguage(
  code: string,
  language: string,
  englishSource: string
) {
  console.log(`🌍 ${language}`);

  const prompt = `
You are a senior localization engineer.

Translate the following TypeScript translation file into ${language}.

Requirements:

- Keep EXACTLY the same object structure.
- Keep EXACTLY the same keys.
- Keep arrays unchanged.
- Translate naturally.
- Translate by meaning.
- Never translate word-by-word.
- Preserve marketing tone.
- Preserve punctuation.
- Preserve emoji.
- Preserve comments.
- Preserve quotes when possible.
- Do NOT rename variables.
- Do NOT change formatting unless necessary.

Never translate:

MegaClick
AI
IVR
QR
Word
PDF
Next.js

The export MUST be:

export const ${code}: Translation = ...

The last line MUST be:

export default ${code};

Return ONLY valid TypeScript.

Source:

${englishSource}
`;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const translated =
        await askGemini(prompt);

      if (
        translated.includes(
          `export const ${code}`
        )
      ) {
        return translated;
      }

      throw new Error(
        "Invalid response"
      );
    } catch (e) {
      console.log(
        `Retry ${attempt}/3`
      );

      await sleep(5000);

      if (attempt === 3) throw e;
    }
  }

  throw new Error("Failed");
}
async function saveTranslation(
    code: string,
    content: string
  ) {
    const file = path.join(
      TRANSLATIONS_DIR,
      `${code}.ts`
    );
  
    fs.writeFileSync(
      file,
      content,
      "utf8"
    );
  
    console.log(`✅ Saved ${code}.ts`);
  }
  
  function buildIndexFile() {
    const langs = [
      {
        code: "he",
        name: "עברית",
      },
      {
        code: "en",
        name: "English",
      },
      {
        code: "es",
        name: "Español",
      },
      {
        code: "fr",
        name: "Français",
      },
      {
        code: "de",
        name: "Deutsch",
      },
      {
        code: "ar",
        name: "العربية",
      },
      {
        code: "zh",
        name: "中文",
      },
      {
        code: "ja",
        name: "日本語",
      },
      {
        code: "ko",
        name: "한국어",
      },
      {
        code: "pt",
        name: "Português",
      },
      {
        code: "it",
        name: "Italiano",
      },
      {
        code: "ru",
        name: "Русский",
      },
      {
        code: "hi",
        name: "हिन्दी",
      },
      {
        code: "tr",
        name: "Türkçe",
      },
      {
        code: "nl",
        name: "Nederlands",
      },
      {
        code: "pl",
        name: "Polski",
      },
      {
        code: "sv",
        name: "Svenska",
      },
      {
        code: "da",
        name: "Dansk",
      },
      {
        code: "no",
        name: "Norsk",
      },
      {
        code: "th",
        name: "ไทย",
      },
    ];
  
    const imports = [
      `import en, { Translation } from "./en";`,
      ...langs
        .filter(
          (l) => l.code !== "en"
        )
        .map(
          (l) =>
            `import ${l.code} from "./${l.code}";`
        ),
    ].join("\n");
  
    const languageArray = langs
      .map(
        (l) =>
          `  { code: "${l.code}", name: "${l.name}" }`
      )
      .join(",\n");
  
    const translations = langs
      .map(
        (l) => `  ${l.code}`
      )
      .join(",\n");
  
    const index = `${imports}
  
  export const languages = [
  ${languageArray}
  ];
  
  export const translations: Record<string, Translation> = {
  ${translations}
  };
  
  export default translations;
  `;
  
    fs.writeFileSync(
      path.join(
        TRANSLATIONS_DIR,
        "index.ts"
      ),
      index,
      "utf8"
    );
  
    console.log(
      "✅ index.ts created"
    );
  }
  async function main() {
    console.log("");
    console.log("=================================");
    console.log(" MegaClick AI Translation Builder ");
    console.log("=================================");
    console.log("");
  
    if (!process.env.GEMINI_API_KEY) {
      throw new Error(
        "Missing GEMINI_API_KEY in .env.local"
      );
    }
  
    const englishSource = readEnglishSource();
  
    // מוחק את כל קבצי התרגום הישנים
    const files = fs.readdirSync(
      TRANSLATIONS_DIR
    );
  
    for (const file of files) {
      if (
        file.endsWith(".ts") &&
        file !== "en.ts" &&
        file !== "index.ts"
      ) {
        fs.unlinkSync(
          path.join(
            TRANSLATIONS_DIR,
            file
          )
        );
  
        console.log(`🗑 Deleted ${file}`);
      }
    }
  
    console.log("");
  
    for (const lang of LANGUAGES) {
      try {
        const translated =
          await translateLanguage(
            lang.code,
            lang.name,
            englishSource
          );
  
        await saveTranslation(
          lang.code,
          translated
        );
  
        // המתנה קטנה כדי לא להיחסם ע"י Gemini
        await sleep(1500);
      } catch (e) {
        console.error(
          `❌ Failed ${lang.code}`,
          e
        );
      }
    }
  
    buildIndexFile();
  
    console.log("");
    console.log(
      "🎉 All translations generated successfully!"
    );
  }
  
  main().catch(console.error);