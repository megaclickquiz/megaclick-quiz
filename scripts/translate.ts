import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

const ROOT = process.cwd();

const TRANSLATIONS_DIR = path.join(ROOT, "lib", "translations");

const SOURCE_FILE = path.join(
  TRANSLATIONS_DIR,
  "en.ts"
);

const LANGUAGES = [
  {
    code: "ar",
    name: "Arabic",
  },
  {
    code: "da",
    name: "Danish",
  },
  {
    code: "de",
    name: "German",
  },
  {
    code: "es",
    name: "Spanish",
  },
  {
    code: "fr",
    name: "French",
  },
  {
    code: "he",
    name: "Hebrew",
  },
  {
    code: "hi",
    name: "Hindi",
  },
  {
    code: "it",
    name: "Italian",
  },
  {
    code: "ja",
    name: "Japanese",
  },
  {
    code: "ko",
    name: "Korean",
  },
  {
    code: "nl",
    name: "Dutch",
  },
  {
    code: "no",
    name: "Norwegian",
  },
  {
    code: "pl",
    name: "Polish",
  },
  {
    code: "pt",
    name: "Portuguese",
  },
  {
    code: "ru",
    name: "Russian",
  },
  {
    code: "sv",
    name: "Swedish",
  },
  {
    code: "tr",
    name: "Turkish",
  },
  {
    code: "zh",
    name: "Chinese",
  },
];

function readEnglishSource() {
  return fs.readFileSync(
    SOURCE_FILE,
    "utf8"
  );
}

function cleanCodeBlock(text: string) {
  return text
    .replace(/^```(?:ts|typescript)?/i, "")
    .replace(/```$/i, "")
    .trim();
}

async function askGemini(
  prompt: string
): Promise<string> {
  const response = await ai.models.generateContent({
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
You are a professional localization engineer.

Translate the following TypeScript translation file into ${language}.

Rules:

- Keep EXACTLY the same object structure.
- Keep EXACTLY the same keys.
- Keep all arrays.
- Translate naturally for native speakers.
- Translate by meaning, never word-by-word.
- Preserve punctuation.
- Keep emoji.
- Do NOT remove commas.
- Do NOT change quotes style unnecessarily.
- Do NOT rename variables.
- Do NOT translate:
MegaClick
AI
IVR
QR
Word
PDF
Next.js

Return ONLY valid TypeScript.

The export name MUST be:

export const ${code}: Translation = ...

At the bottom write exactly:

export default ${code};

Source:

${englishSource}
`;

  const translated = await askGemini(prompt);

  return translated;
}
async function main() {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error(
        "Missing GEMINI_API_KEY"
      );
    }
  
    const englishSource =
      readEnglishSource();
  
    for (const lang of LANGUAGES) {
      const file = path.join(
        TRANSLATIONS_DIR,
        `${lang.code}.ts`
      );
  
      if (fs.existsSync(file)) {
        console.log(
          `⏭️ ${lang.code}.ts already exists`
        );
        continue;
      }
  
      try {
        const result =
          await translateLanguage(
            lang.code,
            lang.name,
            englishSource
          );
  
        fs.writeFileSync(
          file,
          result,
          "utf8"
        );
  
        console.log(
          `✅ Saved ${lang.code}.ts`
        );
      } catch (err) {
        console.error(
          `❌ Failed ${lang.code}`,
          err
        );
      }
    }
  
    console.log(
      "\n🎉 Finished translating all languages."
    );
  }
  
  main();