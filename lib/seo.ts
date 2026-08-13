import type { SupportedLanguage } from "@/lib/privacyConsent";

export type SeoTranslation = {
  title: string;
  description: string;
  keywords: string;
};

/**
 * SEO text is intentionally limited to the meaning already presented by the
 * product UI: interactive games/experiences, quizzes, AI, QR and IVR.
 * It does not introduce new product claims or features.
 */
export const seo: Record<SupportedLanguage, SeoTranslation> = {
  he: {
    title: "MegaClick — יצירת משחקים וחידונים אינטראקטיביים",
    description:
      "צרו משחקים, חידונים וחוויות אינטראקטיביות עם AI, קודי QR ו-IVR. בנו חוויות מרתקות ואפשרו למשתתפים להצטרף מכל מכשיר.",
    keywords:
      "MegaClick, יצירת חידונים, חידונים אינטראקטיביים, משחקים אינטראקטיביים, משחקי AI, משחקי QR, משחקי IVR, למידה אינטראקטיבית",
  },
  en: {
    title: "MegaClick — Interactive Quiz & Game Creation",
    description:
      "Create interactive games, quizzes and experiences with AI, QR codes and IVR. Build engaging experiences and let participants join from any device.",
    keywords:
      "MegaClick, quiz creation, interactive quizzes, interactive games, quiz platform, AI quiz, QR games, IVR games, interactive learning",
  },
  es: {
    title: "MegaClick — Creación de juegos y cuestionarios interactivos",
    description:
      "Crea juegos, cuestionarios y experiencias interactivas con IA, códigos QR e IVR. Diseña experiencias atractivas y permite que los participantes se unan desde cualquier dispositivo.",
    keywords:
      "MegaClick, creación de cuestionarios, cuestionarios interactivos, juegos interactivos, plataforma de cuestionarios, juegos con IA, juegos QR, juegos IVR",
  },
  fr: {
    title: "MegaClick — Création de jeux et quiz interactifs",
    description:
      "Créez des jeux, quiz et expériences interactifs avec l’IA, les codes QR et l’IVR. Concevez des expériences engageantes accessibles depuis n’importe quel appareil.",
    keywords:
      "MegaClick, création de quiz, quiz interactifs, jeux interactifs, plateforme de quiz, jeux IA, jeux QR, jeux IVR",
  },
  de: {
    title: "MegaClick — Interaktive Spiele und Quiz erstellen",
    description:
      "Erstellen Sie interaktive Spiele, Quiz und Erlebnisse mit KI, QR-Codes und IVR. Gestalten Sie ansprechende Erlebnisse und lassen Sie Teilnehmer von jedem Gerät aus teilnehmen.",
    keywords:
      "MegaClick, Quiz erstellen, interaktive Quiz, interaktive Spiele, Quiz-Plattform, KI-Spiele, QR-Spiele, IVR-Spiele",
  },
  ar: {
    title: "MegaClick — إنشاء ألعاب واختبارات تفاعلية",
    description:
      "أنشئ ألعابًا واختبارات وتجارب تفاعلية باستخدام الذكاء الاصطناعي ورموز QR وIVR، واسمح للمشاركين بالانضمام من أي جهاز.",
    keywords:
      "MegaClick, إنشاء اختبارات, اختبارات تفاعلية, ألعاب تفاعلية, منصة اختبارات, ألعاب الذكاء الاصطناعي, ألعاب QR, ألعاب IVR",
  },
  zh: {
    title: "MegaClick — 创建互动游戏与在线测验",
    description:
      "使用 AI、二维码和 IVR 创建互动游戏、测验与体验，打造引人入胜的内容，让参与者从任何设备加入。",
    keywords:
      "MegaClick, 创建测验, 在线测验, 互动测验, 互动游戏, AI游戏, 二维码游戏, IVR游戏",
  },
  ja: {
    title: "MegaClick — インタラクティブなクイズとゲームを作成",
    description:
      "AI、QRコード、IVRを使ってインタラクティブなゲーム、クイズ、体験を作成。魅力的な体験を構築し、どのデバイスからでも参加できるようにします。",
    keywords:
      "MegaClick, クイズ作成, インタラクティブクイズ, インタラクティブゲーム, クイズプラットフォーム, AIゲーム, QRゲーム, IVR",
  },
  ko: {
    title: "MegaClick — 인터랙티브 퀴즈와 게임 만들기",
    description:
      "AI, QR 코드, IVR을 사용해 인터랙티브 게임, 퀴즈 및 경험을 만들고, 참가자가 어떤 기기에서든 참여할 수 있도록 하세요.",
    keywords:
      "MegaClick, 퀴즈 만들기, 인터랙티브 퀴즈, 인터랙티브 게임, 퀴즈 플랫폼, AI 게임, QR 게임, IVR 게임",
  },
  pt: {
    title: "MegaClick — Criação de jogos e quizzes interativos",
    description:
      "Crie jogos, quizzes e experiências interativas com IA, códigos QR e IVR. Desenvolva experiências envolventes e permita que os participantes participem de qualquer dispositivo.",
    keywords:
      "MegaClick, criação de quizzes, quizzes interativos, jogos interativos, plataforma de quizzes, jogos com IA, jogos QR, jogos IVR",
  },
  it: {
    title: "MegaClick — Creazione di quiz e giochi interattivi",
    description:
      "Crea giochi, quiz ed esperienze interattive con IA, codici QR e IVR. Realizza esperienze coinvolgenti e consenti ai partecipanti di partecipare da qualsiasi dispositivo.",
    keywords:
      "MegaClick, creazione quiz, quiz interattivi, giochi interattivi, piattaforma quiz, giochi IA, giochi QR, giochi IVR",
  },
  ru: {
    title: "MegaClick — Создание интерактивных игр и викторин",
    description:
      "Создавайте интерактивные игры, викторины и впечатления с помощью ИИ, QR-кодов и IVR. Участники могут подключаться с любого устройства.",
    keywords:
      "MegaClick, создание викторин, интерактивные викторины, интерактивные игры, платформа викторин, игры с ИИ, QR-игры, IVR-игры",
  },
  hi: {
    title: "MegaClick — इंटरैक्टिव क्विज़ और गेम बनाएं",
    description:
      "AI, QR कोड और IVR के साथ इंटरैक्टिव गेम, क्विज़ और अनुभव बनाएं। आकर्षक अनुभव तैयार करें और प्रतिभागियों को किसी भी डिवाइस से जुड़ने दें।",
    keywords:
      "MegaClick, क्विज़ बनाना, इंटरैक्टिव क्विज़, इंटरैक्टिव गेम्स, क्विज़ प्लेटफ़ॉर्म, AI गेम्स, QR गेम्स, IVR गेम्स",
  },
  tr: {
    title: "MegaClick — Etkileşimli Quiz ve Oyun Oluşturma",
    description:
      "Yapay zekâ, QR kodları ve IVR ile etkileşimli oyunlar, quizler ve deneyimler oluşturun. Katılımcıların herhangi bir cihazdan katılmasını sağlayın.",
    keywords:
      "MegaClick, quiz oluşturma, etkileşimli quiz, etkileşimli oyunlar, quiz platformu, yapay zekâ oyunları, QR oyunları, IVR oyunları",
  },
  nl: {
    title: "MegaClick — Interactieve quizzen en games maken",
    description:
      "Maak interactieve games, quizzen en ervaringen met AI, QR-codes en IVR. Bouw boeiende ervaringen en laat deelnemers vanaf elk apparaat deelnemen.",
    keywords:
      "MegaClick, quiz maken, interactieve quiz, interactieve games, quizplatform, AI-games, QR-games, IVR-games",
  },
  pl: {
    title: "MegaClick — Tworzenie interaktywnych quizów i gier",
    description:
      "Twórz interaktywne gry, quizy i doświadczenia z AI, kodami QR i IVR. Buduj angażujące doświadczenia i pozwól uczestnikom dołączać z dowolnego urządzenia.",
    keywords:
      "MegaClick, tworzenie quizów, interaktywne quizy, gry interaktywne, platforma quizów, gry AI, gry QR, gry IVR",
  },
  sv: {
    title: "MegaClick — Skapa interaktiva quiz och spel",
    description:
      "Skapa interaktiva spel, quiz och upplevelser med AI, QR-koder och IVR. Bygg engagerande upplevelser och låt deltagare delta från valfri enhet.",
    keywords:
      "MegaClick, skapa quiz, interaktiva quiz, interaktiva spel, quizplattform, AI-spel, QR-spel, IVR-spel",
  },
  da: {
    title: "MegaClick — Opret interaktive quizzer og spil",
    description:
      "Skab interaktive spil, quizzer og oplevelser med AI, QR-koder og IVR. Byg engagerende oplevelser, som deltagere kan deltage i fra enhver enhed.",
    keywords:
      "MegaClick, opret quiz, interaktive quizzer, interaktive spil, quizplatform, AI-spil, QR-spil, IVR-spil",
  },
  no: {
    title: "MegaClick — Lag interaktive quizzer og spill",
    description:
      "Lag interaktive spill, quizzer og opplevelser med AI, QR-koder og IVR. Bygg engasjerende opplevelser og la deltakere delta fra hvilken som helst enhet.",
    keywords:
      "MegaClick, lage quiz, interaktive quizzer, interaktive spill, quizplattform, AI-spill, QR-spill, IVR-spill",
  },
  th: {
    title: "MegaClick — สร้างแบบทดสอบและเกมแบบโต้ตอบ",
    description:
      "สร้างเกม แบบทดสอบ และประสบการณ์แบบโต้ตอบด้วย AI, QR Code และ IVR พร้อมให้ผู้เข้าร่วมเข้าร่วมได้จากทุกอุปกรณ์",
    keywords:
      "MegaClick, สร้างแบบทดสอบ, แบบทดสอบแบบโต้ตอบ, เกมแบบโต้ตอบ, แพลตฟอร์มแบบทดสอบ, เกม AI, เกม QR, เกม IVR",
  },
};
