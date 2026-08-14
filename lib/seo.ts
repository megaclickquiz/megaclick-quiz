import type { SupportedLanguage } from "@/lib/privacyConsent";

export type SeoTranslation = {
  title: string;
  description: string;
  keywords: string;
};

export const seo: Record<SupportedLanguage, SeoTranslation> = {
  he: {
    title: 'MegaClick — יצירת חידונים ומשחקים אינטראקטיביים',
    description: 'צרו חידונים ומשחקים אינטראקטיביים עם MegaClick. שלבו כלי AI, קודי QR ו-IVR כדי להזמין משתתפים לחוויה מכל מכשיר.',
    keywords: 'MegaClick, יצירת חידון, יצירת חידונים, יוצר חידונים, חידונים אינטראקטיביים, משחקים אינטראקטיביים, משחק חידון, חידון אונליין',
  },
  en: {
    title: 'MegaClick — Create Interactive Quizzes & Games',
    description: 'Create interactive quizzes and games with MegaClick. Use AI tools, QR codes and IVR to build engaging experiences that participants can join from any device.',
    keywords: 'MegaClick, quiz maker, create a quiz, online quiz maker, interactive quiz, interactive quiz maker, quiz creation, interactive games',
  },
  es: {
    title: 'MegaClick — Crea cuestionarios y juegos interactivos',
    description: 'Crea cuestionarios y juegos interactivos con MegaClick. Usa herramientas de IA, códigos QR e IVR para crear experiencias atractivas a las que los participantes pueden unirse desde cualquier dispositivo.',
    keywords: 'MegaClick, crear cuestionarios, creador de cuestionarios, cuestionarios interactivos, crear un quiz online, juegos interactivos, quiz online',
  },
  fr: {
    title: 'MegaClick — Créez des quiz et jeux interactifs',
    description: 'Créez des quiz et des jeux interactifs avec MegaClick. Utilisez des outils d’IA, des codes QR et l’IVR pour proposer des expériences auxquelles les participants peuvent accéder depuis n’importe quel appareil.',
    keywords: 'MegaClick, création de quiz, créateur de quiz, quiz interactif, créer un quiz en ligne, jeux interactifs, quiz en ligne',
  },
  de: {
    title: 'MegaClick — Interaktive Quiz und Spiele erstellen',
    description: 'Erstellen Sie mit MegaClick interaktive Quiz und Spiele. Nutzen Sie KI-Tools, QR-Codes und IVR, um ansprechende Erlebnisse zu gestalten, an denen Teilnehmer mit jedem Gerät teilnehmen können.',
    keywords: 'MegaClick, Quiz erstellen, Quiz Creator, interaktives Quiz, Online-Quiz erstellen, interaktive Spiele, Quiz online',
  },
  ar: {
    title: 'MegaClick — إنشاء اختبارات وألعاب تفاعلية',
    description: 'أنشئ اختبارات وألعابًا تفاعلية باستخدام MegaClick. استخدم أدوات الذكاء الاصطناعي ورموز QR وIVR لبناء تجارب جذابة يمكن للمشاركين الانضمام إليها من أي جهاز.',
    keywords: 'MegaClick, إنشاء اختبار, منشئ اختبارات, اختبارات تفاعلية, إنشاء اختبار أونلاين, ألعاب تفاعلية, اختبار تفاعلي',
  },
  zh: {
    title: 'MegaClick — 创建互动测验与游戏',
    description: '使用 MegaClick 创建互动测验和游戏。借助 AI 工具、二维码和 IVR 打造有趣的互动体验，让参与者可以通过任意设备加入。',
    keywords: 'MegaClick, 创建测验, 测验制作器, 在线测验, 互动测验, 创建游戏, 互动游戏',
  },
  ja: {
    title: 'MegaClick — インタラクティブなクイズとゲームを作成',
    description: 'MegaClickでインタラクティブなクイズやゲームを作成できます。AIツール、QRコード、IVRを活用して、どのデバイスからでも参加できる体験を作りましょう。',
    keywords: 'MegaClick, クイズ作成, クイズメーカー, オンラインクイズ, インタラクティブクイズ, ゲーム作成, インタラクティブゲーム',
  },
  ko: {
    title: 'MegaClick — 인터랙티브 퀴즈와 게임 만들기',
    description: 'MegaClick으로 인터랙티브 퀴즈와 게임을 만들어 보세요. AI 도구, QR 코드, IVR을 활용해 어떤 기기에서든 참여할 수 있는 매력적인 경험을 만들 수 있습니다.',
    keywords: 'MegaClick, 퀴즈 만들기, 퀴즈 메이커, 온라인 퀴즈, 인터랙티브 퀴즈, 게임 만들기, 인터랙티브 게임',
  },
  pt: {
    title: 'MegaClick — Crie quizzes e jogos interativos',
    description: 'Crie quizzes e jogos interativos com a MegaClick. Use ferramentas de IA, códigos QR e IVR para criar experiências envolventes das quais os participantes podem participar em qualquer dispositivo.',
    keywords: 'MegaClick, criar quiz, criador de quizzes, quiz online, quiz interativo, criar jogos, jogos interativos',
  },
  it: {
    title: 'MegaClick — Crea quiz e giochi interattivi',
    description: 'Crea quiz e giochi interattivi con MegaClick. Usa strumenti di IA, codici QR e IVR per creare esperienze coinvolgenti a cui i partecipanti possono accedere da qualsiasi dispositivo.',
    keywords: 'MegaClick, creare quiz, creatore di quiz, quiz online, quiz interattivo, creare giochi, giochi interattivi',
  },
  ru: {
    title: 'MegaClick — Создавайте интерактивные викторины и игры',
    description: 'Создавайте интерактивные викторины и игры с MegaClick. Используйте инструменты ИИ, QR-коды и IVR, чтобы создавать увлекательные форматы, к которым участники могут подключаться с любого устройства.',
    keywords: 'MegaClick, создание викторины, конструктор викторин, онлайн-викторина, интерактивная викторина, создание игр, интерактивные игры',
  },
  hi: {
    title: 'MegaClick — इंटरैक्टिव क्विज़ और गेम बनाएं',
    description: 'MegaClick के साथ इंटरैक्टिव क्विज़ और गेम बनाएं। AI टूल, QR कोड और IVR का उपयोग करके ऐसे आकर्षक अनुभव तैयार करें जिनमें प्रतिभागी किसी भी डिवाइस से शामिल हो सकें।',
    keywords: 'MegaClick, क्विज़ बनाना, क्विज़ मेकर, ऑनलाइन क्विज़, इंटरैक्टिव क्विज़, गेम बनाना, इंटरैक्टिव गेम',
  },
  tr: {
    title: 'MegaClick — Etkileşimli Quiz ve Oyunlar Oluşturun',
    description: 'MegaClick ile etkileşimli quizler ve oyunlar oluşturun. Yapay zekâ araçları, QR kodları ve IVR ile katılımcıların her cihazdan katılabileceği ilgi çekici deneyimler hazırlayın.',
    keywords: 'MegaClick, quiz oluşturma, quiz oluşturucu, online quiz, etkileşimli quiz, oyun oluşturma, etkileşimli oyunlar',
  },
  nl: {
    title: 'MegaClick — Interactieve quizzen en games maken',
    description: 'Maak interactieve quizzen en games met MegaClick. Gebruik AI-tools, QR-codes en IVR om boeiende ervaringen te maken waaraan deelnemers vanaf elk apparaat kunnen meedoen.',
    keywords: 'MegaClick, quiz maken, quizmaker, online quiz, interactieve quiz, spel maken, interactieve games',
  },
  pl: {
    title: 'MegaClick — Twórz interaktywne quizy i gry',
    description: 'Twórz interaktywne quizy i gry z MegaClick. Korzystaj z narzędzi AI, kodów QR i IVR, aby tworzyć angażujące doświadczenia, do których uczestnicy mogą dołączać z dowolnego urządzenia.',
    keywords: 'MegaClick, tworzenie quizów, kreator quizów, quiz online, interaktywny quiz, tworzenie gier, gry interaktywne',
  },
  sv: {
    title: 'MegaClick — Skapa interaktiva quiz och spel',
    description: 'Skapa interaktiva quiz och spel med MegaClick. Använd AI-verktyg, QR-koder och IVR för att bygga engagerande upplevelser som deltagare kan ansluta till från valfri enhet.',
    keywords: 'MegaClick, skapa quiz, quizskapare, onlinequiz, interaktivt quiz, skapa spel, interaktiva spel',
  },
  da: {
    title: 'MegaClick — Opret interaktive quizzer og spil',
    description: 'Opret interaktive quizzer og spil med MegaClick. Brug AI-værktøjer, QR-koder og IVR til at skabe engagerende oplevelser, som deltagere kan deltage i fra enhver enhed.',
    keywords: 'MegaClick, opret quiz, quizmaker, online quiz, interaktiv quiz, opret spil, interaktive spil',
  },
  no: {
    title: 'MegaClick — Lag interaktive quizzer og spill',
    description: 'Lag interaktive quizzer og spill med MegaClick. Bruk AI-verktøy, QR-koder og IVR for å skape engasjerende opplevelser som deltakere kan bli med på fra hvilken som helst enhet.',
    keywords: 'MegaClick, lag quiz, quizmaker, online quiz, interaktiv quiz, lag spill, interaktive spill',
  },
  th: {
    title: 'MegaClick — สร้างแบบทดสอบและเกมแบบโต้ตอบ',
    description: 'สร้างแบบทดสอบและเกมแบบโต้ตอบด้วย MegaClick ใช้เครื่องมือ AI, QR Code และ IVR เพื่อสร้างประสบการณ์ที่น่าสนใจ ซึ่งผู้เข้าร่วมสามารถเข้าร่วมได้จากทุกอุปกรณ์',
    keywords: 'MegaClick, สร้างแบบทดสอบ, เครื่องมือสร้างแบบทดสอบ, แบบทดสอบออนไลน์, แบบทดสอบแบบโต้ตอบ, สร้างเกม, เกมแบบโต้ตอบ',
  },
};
