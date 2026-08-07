import fs from 'fs';
import path from 'path';
import { GoogleGenerativeAI } from '@google/generative-ai';
// מייבא את קובץ האנגלית שלך ישירות
import { en } from '../lib/translations/en';

// רשימת כל השפות והשמות המקוריים שלהן ליצירת index.ts בדיוק במבנה שלך
const ALL_LANGUAGES = [
  { code: 'he', name: 'עברית' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'ar', name: 'العربية' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'pt', name: 'Português' },
  { code: 'it', name: 'Italiano' },
  { code: 'ru', name: 'Русский' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'pl', name: 'Polski' },
  { code: 'sv', name: 'Svenska' },
  { code: 'da', name: 'Dansk' },
  { code: 'no', name: 'Norsk' },
  { code: 'th', name: 'ไทย' }
];

// מילים שאסור לתרגם
const PROTECTED_TERMS = "MegaClick, AI, IVR, QR, PDF, Word, Next.js";

// מפתח ה-API
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("❌ Error: GEMINI_API_KEY is not defined in .env.local");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// פונקציית השהיה (כדי לא לעבור את המגבלה של ה-Free Tier)
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function translateToLanguage(langCode: string, langName: string) {
  const prompt = `
You are an expert native marketing translator.
Translate all string values in the provided JSON object from English into "${langName}" (Language code: "${langCode}").

CRITICAL RULES:
1. Maintain the EXACT JSON keys, object structure, and array order.
2. Translate ONLY the string values.
3. Produce natural, high-converting, native marketing copy. Do NOT use robotic word-for-word translation.
4. DO NOT translate these terms under any circumstances: ${PROTECTED_TERMS}. Keep them exactly as written.
5. Return ONLY a valid JSON object without markdown wrappers or codeblocks if possible.

JSON to translate:
${JSON.stringify(en, null, 2)}
`;

  const result = await model.generateContent(prompt);
  let responseText = result.response.text().trim();

  // ניקוי עטיפות markdown במידה והמודל החזיר
  if (responseText.startsWith('```')) {
    responseText = responseText.replace(/^```(json)?/, '').replace(/```$/, '').trim();
  }

  return JSON.parse(responseText);
}

function generateIndexFile(dirPath: string) {
  const imports = ALL_LANGUAGES.map(l => 
    l.code === 'en' 
      ? `import en, { Translation } from './en';` 
      : `import ${l.code} from './${l.code}';`
  ).join('\n');

  const langArray = JSON.stringify(ALL_LANGUAGES, null, 2);
  const translationsMap = ALL_LANGUAGES.map(l => `  ${l.code}`).join(',\n');

  const indexContent = `${imports}

export const languages = ${langArray};

export const translations: Record<string, Translation> = {
${translationsMap}
};

export default translations;
`;

  fs.writeFileSync(path.join(dirPath, 'index.ts'), indexContent, 'utf8');
  console.log('✅ Generated lib/translations/index.ts successfully!');
}

async function main() {
  const translationsDir = path.join(process.cwd(), 'lib/translations');

  // השפות לתרגום (כל השפות חוץ מ-en)
  const targetLangs = ALL_LANGUAGES.filter(l => l.code !== 'en');

  console.log(`🚀 Starting translation of en.ts into ${targetLangs.length} languages...\n`);

  for (const lang of targetLangs) {
    console.log(`⏳ Translating to ${lang.name} (${lang.code})...`);
    try {
      const translatedObj = await translateToLanguage(lang.code, lang.name);

      // יצירת תוכן קובץ ה-TS החדש
      const fileContent = `export const ${lang.code} = ${JSON.stringify(translatedObj, null, 2)};\n\nexport type Translation = typeof ${lang.code};\nexport default ${lang.code};\n`;

      const filePath = path.join(translationsDir, `${lang.code}.ts`);
      
      // דריסה מלאה של הקובץ הישן ושמירה
      fs.writeFileSync(filePath, fileContent, 'utf8');
      console.log(`✅ Saved ${lang.code}.ts`);

      // השהיה של 4.5 שניות בין שפה לשפה כדי לעמוד במגבלת ה-15 בקשות בדקה של גוגל בחינם
      await sleep(4500);

    } catch (error) {
      console.error(`❌ Failed translating ${lang.code}:`, error);
    }
  }

  // יצירת קובץ index.ts בסוף התהליך
  generateIndexFile(translationsDir);

  console.log('\n🎉 All translations completed successfully!');
}

main();