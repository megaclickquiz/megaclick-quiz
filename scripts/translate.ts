import fs from 'fs';
import path from 'path';
import translate from 'translate';
import { en } from '../lib/translations/en';

// הגדרת מנוע תרגום חינמי ללא צורך במפתח API
translate.engine = 'google';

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

// מילים שלא יתורגמו
const PROTECTED_TERMS = ["MegaClick", "AI", "IVR", "QR", "PDF", "Word", "Next.js"];

// תרגום רקורסיבי לכל ערך באובייקט
async function translateNode(node: any, targetLang: string): Promise<any> {
  if (typeof node === 'string') {
    if (!node.trim()) return node;
    
    // אם המחרוזת היא מונח מוגן, השאר אותה כפי שהיא
    if (PROTECTED_TERMS.includes(node.trim())) return node;

    try {
      const translated = await translate(node, { to: targetLang, from: 'en' });
      return translated;
    } catch {
      return node; // Fallback במידה וטקסט ספציפי נכשל
    }
  }

  if (Array.isArray(node)) {
    return Promise.all(node.map(item => translateNode(item, targetLang)));
  }

  if (typeof node === 'object' && node !== null) {
    const result: Record<string, any> = {};
    for (const [key, value] of Object.entries(node)) {
      result[key] = await translateNode(value, targetLang);
    }
    return result;
  }

  return node;
}

function generateIndexFile(dirPath: string, languages: typeof ALL_LANGUAGES) {
  const imports = languages.map(l => 
    l.code === 'en' 
      ? `import en, { Translation } from './en';` 
      : `import ${l.code} from './${l.code}';`
  ).join('\n');

  const langArray = JSON.stringify(languages, null, 2);
  const translationsMap = languages.map(l => `  ${l.code}`).join(',\n');

  const indexContent = `${imports}

export const languages = ${langArray};

export const translations: Record<string, Translation> = {
${translationsMap}
};

export default translations;
`;

  fs.writeFileSync(path.join(dirPath, 'index.ts'), indexContent, 'utf8');
}

async function main() {
  const translationsDir = path.join(process.cwd(), 'lib/translations');
  const targetLangs = ALL_LANGUAGES.filter(l => l.code !== 'en');

  console.log(`🚀 Starting direct translation into ${targetLangs.length} languages...\n`);

  for (const lang of targetLangs) {
    console.log(`⏳ Translating to ${lang.name} (${lang.code})...`);
    try {
      const translatedObj = await translateNode(en, lang.code);

      const fileContent = `export const ${lang.code} = ${JSON.stringify(translatedObj, null, 2)};\n\nexport type Translation = typeof ${lang.code};\nexport default ${lang.code};\n`;
      const filePath = path.join(translationsDir, `${lang.code}.ts`);

      fs.writeFileSync(filePath, fileContent, 'utf8');
      console.log(`✅ Saved ${lang.code}.ts`);

    } catch (error) {
      console.error(`❌ Failed translating ${lang.code}:`, error);
    }
  }

  generateIndexFile(translationsDir, ALL_LANGUAGES);
  console.log('\n🎉 All translations completed successfully!');
}

main();