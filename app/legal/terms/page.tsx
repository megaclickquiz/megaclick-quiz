"use client";

import { useEffect, useMemo, useState } from "react";

type LanguageCode =
  | "en"
  | "he"
  | "es"
  | "fr"
  | "de"
  | "it"
  | "pt"
  | "ru"
  | "ar"
  | "zh"
  | "ja"
  | "ko"
  | "nl"
  | "pl"
  | "tr"
  | "sv"
  | "da"
  | "no"
  | "fi"
  | "cs";

type Section = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type LegalContent = {
  languageName: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  intro: string;
  sections: Section[];
  importantTitle: string;
  importantText: string;
  contactTitle: string;
  contactText: string;
  privacy: string;
  cookies: string;
  home: string;
  language: string;
};

const languages: { code: LanguageCode; name: string }[] = [
  { code: "en", name: "English" },
  { code: "he", name: "עברית" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
  { code: "ru", name: "Русский" },
  { code: "ar", name: "العربية" },
  { code: "zh", name: "中文" },
  { code: "ja", name: "日本語" },
  { code: "ko", name: "한국어" },
  { code: "nl", name: "Nederlands" },
  { code: "pl", name: "Polski" },
  { code: "tr", name: "Türkçe" },
  { code: "sv", name: "Svenska" },
  { code: "da", name: "Dansk" },
  { code: "no", name: "Norsk" },
  { code: "fi", name: "Suomi" },
  { code: "cs", name: "Čeština" },
];

/*
 * The legal page is intentionally independent from the site's main
 * translation system.
 *
 * This prevents the legal pages from becoming inaccessible when:
 * - the translation system is unavailable
 * - a translation key is missing
 * - the user enters the legal page directly
 * - the user has not yet accepted the site's consent dialog
 */

const content: Record<LanguageCode, LegalContent> = {
  en: {
    languageName: "English",
    title: "Terms of Service",
    subtitle: "Terms and conditions for using MegaClick.",
    lastUpdated: "August 2026",
    intro:
      "These Terms of Service govern your access to and use of MegaClick, including our website, interactive games, demonstrations, AI-powered tools, IVR services and related features. By accessing or using MegaClick, you agree to these Terms. If you do not agree, please do not use the service.",
    importantTitle: "Important information",
    importantText:
      "MegaClick is an independently developed platform and some parts of the service may still be under development. Features, pricing, availability, supported countries, languages, limits and technical requirements may change, be restricted or be discontinued at any time.",
    contactTitle: "Contact",
    contactText:
      "For questions regarding these Terms, contact MegaClick at megaclick.quiz@gmail.com.",
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
    home: "Back to MegaClick",
    language: "Language",
    sections: [
      {
        title: "1. Acceptance of these Terms",
        paragraphs: [
          "By accessing, browsing, registering for, submitting information to, or otherwise using MegaClick, you acknowledge that you have read, understood and agree to be bound by these Terms of Service and any policies referenced by them.",
          "If you use MegaClick on behalf of another person, organization, school, business or other entity, you confirm that you have authority to accept these Terms on its behalf.",
        ],
      },
      {
        title: "2. Eligibility",
        paragraphs: [
          "You may use MegaClick only where permitted by applicable law and where the service is available. Certain features may have additional age, geographic, technical or account requirements.",
          "If you are under the age required to enter into a binding agreement in your jurisdiction, you should use MegaClick only with the involvement and permission of a parent, guardian, teacher, school or other authorized adult where required by law.",
        ],
      },
      {
        title: "3. The MegaClick service",
        paragraphs: [
          "MegaClick provides tools for creating, sharing and participating in interactive experiences and games. Depending on the current version of the service, this may include AI-assisted creation, QR-code participation, browser-based participation, multimedia content, multilingual features and telephone or IVR participation.",
          "Not every feature is available to every user. Availability may depend on country, region, telecommunications providers, browser, device, language, infrastructure, subscription or other technical or commercial conditions.",
        ],
      },
      {
        title: "4. No guarantee of availability",
        paragraphs: [
          "MegaClick is provided on an evolving basis. We do not guarantee that the service, any particular feature, game, demonstration, integration, telephone number, language, region or functionality will always be available.",
          "We may modify, suspend, restrict or discontinue any part of the service, temporarily or permanently, including without prior notice where reasonably necessary.",
        ],
        bullets: [
          "Service availability may vary by country or region.",
          "Some features may require payment.",
          "Some features may have usage limits.",
          "IVR and telephone functionality may depend on third-party telecommunications services.",
          "AI-generated content may contain errors or inaccuracies.",
          "Demonstrations may differ from the final product.",
        ],
      },
      {
        title: "5. Accounts and information",
        paragraphs: [
          "Where MegaClick provides account or registration functionality, you are responsible for providing information that is accurate to the best of your knowledge and for maintaining the security of your account credentials.",
          "You must not impersonate another person, create an account using information you are not authorized to use, or attempt to gain unauthorized access to another account or system.",
        ],
      },
      {
        title: "6. User-generated content",
        paragraphs: [
          "You may be able to create or submit questions, answers, images, videos, documents, text and other material. You remain responsible for content that you submit or make available through MegaClick.",
          "You must have the necessary rights and permissions to use content that you upload. You must not upload or distribute content that is unlawful, fraudulent, defamatory, invasive of another person's privacy, infringing of intellectual property rights, harmful, abusive or otherwise prohibited by applicable law.",
          "MegaClick may remove, restrict or disable access to content that we reasonably believe violates these Terms, applicable law or the rights of others.",
        ],
      },
      {
        title: "7. AI-generated content",
        paragraphs: [
          "MegaClick may provide AI-powered features that generate questions, answers, explanations, images or other content. AI-generated output is provided as an assistive tool and should be reviewed by the user before being relied upon.",
          "MegaClick does not guarantee that AI-generated content is accurate, complete, original, appropriate, current or suitable for a particular educational, business, legal, medical or other purpose.",
          "You are responsible for reviewing AI-generated content and deciding whether and how to use it.",
        ],
      },
      {
        title: "8. Intellectual property",
        paragraphs: [
          "The MegaClick website, software, design, branding, logos, interfaces and original platform materials are owned by MegaClick or its licensors unless otherwise stated.",
          "Except as expressly permitted by law or by MegaClick, you may not copy, reproduce, modify, distribute, sell, reverse engineer or create derivative works from the platform or its protected materials.",
          "Your rights in content that you independently create remain subject to applicable law and any specific terms that apply to that content or service.",
        ],
      },
      {
        title: "9. Prohibited use",
        paragraphs: [
          "You may not use MegaClick to violate applicable law or the rights of others, interfere with the service, bypass security or access controls, introduce malicious code, conduct unauthorized automated activity, or attempt to obtain information that you are not authorized to access.",
        ],
        bullets: [
          "Do not attack, overload or disrupt MegaClick infrastructure.",
          "Do not attempt to bypass authentication, rate limits or security controls.",
          "Do not use the service for unlawful or fraudulent activity.",
          "Do not upload malicious software or harmful code.",
          "Do not misuse personal information belonging to other people.",
        ],
      },
      {
        title: "10. Payments and pricing",
        paragraphs: [
          "Some MegaClick features or services may be offered for free while others may require payment. Pricing, plans, limits and included features may change.",
          "Where payment is required, the applicable price and terms presented at the time of purchase will apply. Unless otherwise required by applicable law, payment does not guarantee continued availability of a particular feature.",
        ],
      },
      {
        title: "11. Third-party services",
        paragraphs: [
          "MegaClick may rely on third-party providers for hosting, analytics, email delivery, telecommunications, AI processing, authentication, payments and other infrastructure.",
          "Third-party services may have their own terms and privacy policies. MegaClick is not responsible for the independent operation, availability or policies of third-party services to the extent permitted by applicable law.",
        ],
      },
      {
        title: "12. Privacy and cookies",
        paragraphs: [
          "Our collection and use of personal information is described in the MegaClick Privacy Policy.",
          "Our use of cookies and similar technologies is described in the MegaClick Cookie Policy. Where legally required, applicable consent choices will be presented to users.",
        ],
      },
      {
        title: "13. Disclaimer of warranties",
        paragraphs: [
          "To the maximum extent permitted by applicable law, MegaClick is provided on an 'as available' and 'as is' basis. We do not promise that the service will always be uninterrupted, secure, error-free, accurate or available in a particular location.",
          "Nothing in these Terms excludes a warranty, right or protection that cannot lawfully be excluded in your jurisdiction.",
        ],
      },
      {
        title: "14. Limitation of liability",
        paragraphs: [
          "To the maximum extent permitted by applicable law, MegaClick and its operators will not be liable for indirect, incidental, special, consequential or punitive losses arising from or related to your use of the service.",
          "Nothing in these Terms limits liability where such limitation is prohibited by applicable law, including liability that cannot legally be excluded or limited.",
        ],
      },
      {
        title: "15. Indemnification",
        paragraphs: [
          "To the extent permitted by applicable law, you agree to be responsible for claims, losses or reasonable expenses arising from your unlawful use of MegaClick, your violation of these Terms, or content that you submit that infringes the rights of another person.",
        ],
      },
      {
        title: "16. Suspension and termination",
        paragraphs: [
          "MegaClick may restrict or suspend access where reasonably necessary to protect the service, users, third parties, legal compliance or security.",
          "You may stop using MegaClick at any time. Provisions that by their nature should continue after termination may remain effective, including provisions concerning intellectual property, disclaimers, limitations of liability and disputes.",
        ],
      },
      {
        title: "17. Changes to these Terms",
        paragraphs: [
          "We may update these Terms as MegaClick develops, as features change, or as legal or operational requirements change. The updated version will be posted on this page with a revised update date.",
          "If you continue using MegaClick after the updated Terms become effective, your continued use may constitute acceptance of the updated Terms to the extent permitted by applicable law.",
        ],
      },
      {
        title: "18. Governing law and disputes",
        paragraphs: [
          "These Terms are intended to operate subject to the mandatory laws and consumer protections that apply to you. Nothing in these Terms is intended to remove rights that cannot legally be waived.",
          "Where permitted by law, disputes should first be raised with MegaClick so that we have a reasonable opportunity to resolve them informally.",
        ],
      },
      {
        title: "19. Severability",
        paragraphs: [
          "If any provision of these Terms is found to be unlawful or unenforceable, that provision will be limited or removed to the minimum extent necessary, while the remaining provisions will continue to apply to the extent permitted by law.",
        ],
      },
      {
        title: "20. Entire agreement",
        paragraphs: [
          "These Terms, together with the Privacy Policy, Cookie Policy and any additional terms specifically presented for a particular MegaClick service, form the applicable agreement concerning your use of that service, subject to mandatory rights under applicable law.",
        ],
      },
    ],
  },

  he: {
    languageName: "עברית",
    title: "תנאי שימוש",
    subtitle: "התנאים והכללים לשימוש ב־MegaClick.",
    lastUpdated: "אוגוסט 2026",
    intro:
      "תנאי שימוש אלה מסדירים את הגישה והשימוש ב־MegaClick, לרבות באתר, במשחקים אינטראקטיביים, בהדגמות, בכלי AI, בשירותי IVR ובתכונות קשורות. השימוש ב־MegaClick מהווה הסכמה לתנאים אלה. אם אינך מסכים להם, אין להשתמש בשירות.",
    importantTitle: "מידע חשוב",
    importantText:
      "MegaClick נמצאת בתהליך פיתוח. תכונות, מחירים, זמינות, מדינות נתמכות, שפות, מגבלות ודרישות טכניות עשויים להשתנות, להיות מוגבלים או להיפסק.",
    contactTitle: "יצירת קשר",
    contactText:
      "לשאלות בנוגע לתנאים ניתן לפנות אל MegaClick בכתובת megaclick.quiz@gmail.com.",
    privacy: "מדיניות פרטיות",
    cookies: "מדיניות עוגיות",
    home: "חזרה ל־MegaClick",
    language: "שפה",
    sections: [
      {
        title: "1. הסכמה לתנאים",
        paragraphs: [
          "בכניסה, בגלישה, בהרשמה, בשליחת מידע או בכל שימוש אחר ב־MegaClick, אתה מאשר שקראת, הבנת והסכמת להיות כפוף לתנאי שימוש אלה ולמדיניות המוזכרת בהם.",
          "אם אתה משתמש ב־MegaClick בשם אדם, ארגון, מוסד חינוכי, עסק או גוף אחר, אתה מאשר שיש לך סמכות לקבל תנאים אלה בשמו.",
        ],
      },
      {
        title: "2. זכאות לשימוש",
        paragraphs: [
          "ניתן להשתמש ב־MegaClick רק במקומות ובנסיבות שבהם השימוש מותר לפי הדין ושבהם השירות זמין. לתכונות מסוימות עשויות להיות דרישות גיל, אזור, טכנולוגיה או חשבון נוספות.",
          "אם טרם הגעת לגיל שבו ניתן להתקשר בהסכם מחייב לפי הדין החל עליך, יש להשתמש בשירות רק במעורבות ובאישור הורה, אפוטרופוס, מורה, מוסד חינוכי או מבוגר מוסמך אחר, ככל שנדרש.",
        ],
      },
      {
        title: "3. שירות MegaClick",
        paragraphs: [
          "MegaClick מספקת כלים ליצירה, שיתוף והשתתפות בחוויות ומשחקים אינטראקטיביים. בהתאם לגרסה הנוכחית, השירות עשוי לכלול יצירה בסיוע AI, הצטרפות באמצעות QR, הצטרפות מדפדפן, תוכן מולטימדיה, תכונות רב־לשוניות והשתתפות בטלפון או IVR.",
          "לא כל תכונה זמינה לכל משתמש. הזמינות עשויה להיות תלויה במדינה, באזור, בספקי תקשורת, בדפדפן, במכשיר, בשפה, בתשתית, במנוי או בתנאים טכניים או מסחריים אחרים.",
        ],
      },
      {
        title: "4. אין התחייבות לזמינות",
        paragraphs: [
          "MegaClick מסופקת כשירות מתפתח. איננו מתחייבים שהשירות, תכונה מסוימת, משחק, הדגמה, שילוב, מספר טלפון, שפה, אזור או פונקציונליות מסוימים יהיו זמינים תמיד.",
          "אנו רשאים לשנות, להגביל, להשעות או להפסיק חלקים מהשירות, באופן זמני או קבוע, לרבות ללא הודעה מוקדמת כאשר הדבר נדרש באופן סביר.",
        ],
        bullets: [
          "הזמינות עשויה להשתנות ממדינה למדינה.",
          "תכונות מסוימות עשויות להיות בתשלום.",
          "לתכונות מסוימות עשויות להיות מגבלות שימוש.",
          "שירותי IVR וטלפון עשויים להיות תלויים בספקי תקשורת חיצוניים.",
          "תוכן שנוצר באמצעות AI עלול להכיל טעויות או אי־דיוקים.",
          "הדגמות עשויות להיות שונות מהמוצר הסופי.",
        ],
      },
      {
        title: "5. חשבונות ומידע",
        paragraphs: [
          "כאשר MegaClick מאפשרת יצירת חשבון או הרשמה, עליך למסור מידע מדויק ככל הידוע לך ולשמור על אבטחת פרטי ההתחברות שלך.",
          "אין להתחזות לאדם אחר, ליצור חשבון באמצעות מידע שאינך מורשה להשתמש בו או לנסות לקבל גישה בלתי מורשית לחשבון או למערכת אחרת.",
        ],
      },
      {
        title: "6. תוכן משתמשים",
        paragraphs: [
          "ייתכן שתוכל ליצור או לשלוח שאלות, תשובות, תמונות, סרטונים, מסמכים, טקסט וחומרים אחרים. אתה אחראי לתוכן שאתה מעלה או מעמיד לרשות אחרים באמצעות MegaClick.",
          "עליך להחזיק בזכויות ובהרשאות הנדרשות לשימוש בתוכן שאתה מעלה. אין להעלות או להפיץ תוכן בלתי חוקי, מטעה, משמיץ, פוגע בפרטיות, מפר זכויות קניין רוחני, מזיק, פוגעני או אסור אחרת לפי הדין.",
          "MegaClick רשאית להסיר, להגביל או להשבית גישה לתוכן שאנו סבורים באופן סביר שמפר תנאים אלה, את הדין או זכויות של אחרים.",
        ],
      },
      {
        title: "7. תוכן שנוצר באמצעות AI",
        paragraphs: [
          "MegaClick עשויה לספק תכונות AI ליצירת שאלות, תשובות, הסברים, תמונות או תוכן אחר. התוצרים נועדו ככלי עזר ויש לבדוק אותם לפני הסתמכות עליהם.",
          "MegaClick אינה מתחייבת שתוכן שנוצר באמצעות AI יהיה מדויק, מלא, מקורי, מתאים, עדכני או מתאים למטרה חינוכית, עסקית, משפטית, רפואית או אחרת.",
          "האחריות לבדיקה ולהחלטה אם וכיצד להשתמש בתוכן שנוצר באמצעות AI היא של המשתמש.",
        ],
      },
      {
        title: "8. קניין רוחני",
        paragraphs: [
          "האתר, התוכנה, העיצוב, המיתוג, הלוגואים, הממשקים וחומרי הפלטפורמה המקוריים של MegaClick הם בבעלות MegaClick או בעלי הרישיונות שלה, אלא אם צוין אחרת.",
          "אלא אם הדבר מותר במפורש לפי הדין או על ידי MegaClick, אין להעתיק, לשכפל, לשנות, להפיץ, למכור, לבצע הנדסה לאחור או ליצור יצירות נגזרות מהפלטפורמה או מהחומרים המוגנים שלה.",
          "הזכויות בתוכן שאתה יוצר באופן עצמאי כפופות לדין ולתנאים הספציפיים החלים על אותו תוכן או שירות.",
        ],
      },
      {
        title: "9. שימושים אסורים",
        paragraphs: [
          "אין להשתמש ב־MegaClick לצורך הפרת דין או זכויות של אחרים, פגיעה בשירות, עקיפת מנגנוני אבטחה או בקרת גישה, החדרת קוד זדוני, פעילות אוטומטית בלתי מורשית או ניסיון להשיג מידע שאינך מורשה לגשת אליו.",
        ],
        bullets: [
          "אין לתקוף, להעמיס או לשבש את תשתיות MegaClick.",
          "אין לעקוף מנגנוני אימות, מגבלות קצב או בקרות אבטחה.",
          "אין להשתמש בשירות לפעילות בלתי חוקית או מרמתית.",
          "אין להעלות תוכנות זדוניות או קוד מזיק.",
          "אין לעשות שימוש לרעה במידע אישי של אנשים אחרים.",
        ],
      },
      {
        title: "10. תשלומים ומחירים",
        paragraphs: [
          "חלק מתכונות MegaClick עשויות להיות מוצעות בחינם ואחרות עשויות לדרוש תשלום. מחירים, מסלולים, מגבלות ותכונות הכלולות בהם עשויים להשתנות.",
          "כאשר נדרש תשלום, המחיר והתנאים שיוצגו במועד הרכישה יחולו. אלא אם הדין מחייב אחרת, תשלום אינו מבטיח זמינות מתמשכת של תכונה מסוימת.",
        ],
      },
      {
        title: "11. שירותי צד שלישי",
        paragraphs: [
          "MegaClick עשויה להסתמך על ספקים חיצוניים עבור אחסון, אנליטיקה, שליחת דוא״ל, תקשורת, עיבוד AI, אימות, תשלומים ותשתיות אחרות.",
          "לשירותי צד שלישי עשויים להיות תנאים ומדיניות פרטיות משלהם. MegaClick אינה אחראית, במידה המותרת בדין, לפעילות העצמאית, לזמינות או למדיניות של שירותי צד שלישי.",
        ],
      },
      {
        title: "12. פרטיות ועוגיות",
        paragraphs: [
          "האופן שבו אנו אוספים ומשתמשים במידע אישי מפורט במדיניות הפרטיות של MegaClick.",
          "השימוש שלנו בעוגיות ובטכנולוגיות דומות מפורט במדיניות העוגיות של MegaClick. כאשר הדין מחייב זאת, יוצגו למשתמש אפשרויות הסכמה מתאימות.",
        ],
      },
      {
        title: "13. הסתייגות מאחריות",
        paragraphs: [
          "במידה המרבית המותרת לפי הדין, MegaClick מסופקת על בסיס זמינותה ובמצבה כפי שהוא. איננו מתחייבים שהשירות יהיה תמיד רציף, מאובטח, נטול שגיאות, מדויק או זמין במקום מסוים.",
          "אין בתנאים אלה כדי לשלול אחריות, זכות או הגנה שלא ניתן לשלול כדין בתחום השיפוט הרלוונטי.",
        ],
      },
      {
        title: "14. הגבלת אחריות",
        paragraphs: [
          "במידה המרבית המותרת לפי הדין, MegaClick ומפעיליה לא יהיו אחראים לנזקים עקיפים, מקריים, מיוחדים, תוצאתיים או עונשיים הנובעים מהשימוש בשירות או הקשורים אליו.",
          "אין בתנאים אלה כדי להגביל אחריות כאשר הגבלה כזו אסורה לפי הדין, לרבות אחריות שלא ניתן להחריג או להגביל כדין.",
        ],
      },
      {
        title: "15. שיפוי",
        paragraphs: [
          "במידה המותרת לפי הדין, אתה מסכים לשאת באחריות לתביעות, הפסדים או הוצאות סבירות הנובעים משימוש בלתי חוקי שלך ב־MegaClick, מהפרת תנאים אלה או מתוכן שהעלית ומפר זכויות של אדם אחר.",
        ],
      },
      {
        title: "16. השעיה וסיום",
        paragraphs: [
          "MegaClick רשאית להגביל או להשעות גישה כאשר הדבר נדרש באופן סביר להגנת השירות, המשתמשים, צדדים שלישיים, עמידה בדין או אבטחה.",
          "אתה רשאי להפסיק להשתמש ב־MegaClick בכל עת. הוראות שמטבען אמורות להמשיך לאחר סיום השימוש עשויות להמשיך לחול, לרבות הוראות בדבר קניין רוחני, הסתייגויות, הגבלת אחריות ומחלוקות.",
        ],
      },
      {
        title: "17. שינויים בתנאים",
        paragraphs: [
          "אנו רשאים לעדכן תנאים אלה בהתאם להתפתחות MegaClick, לשינויים בתכונות או לשינויים בדרישות משפטיות או תפעוליות. הגרסה המעודכנת תפורסם בעמוד זה עם תאריך עדכון חדש.",
          "המשך השימוש ב־MegaClick לאחר כניסת התנאים המעודכנים לתוקף עשוי להיחשב כהסכמה לתנאים המעודכנים, במידה המותרת לפי הדין.",
        ],
      },
      {
        title: "18. דין וסכסוכים",
        paragraphs: [
          "תנאים אלה נועדו לחול בכפוף לדינים המחייבים ולהגנות הצרכניות החלות עליך. אין בתנאים אלה כדי לשלול זכויות שלא ניתן לוותר עליהן כדין.",
          "במידה שהדין מאפשר זאת, מומלץ לפנות תחילה ל־MegaClick בנוגע למחלוקת כדי לאפשר ניסיון סביר לפתור אותה באופן לא פורמלי.",
        ],
      },
      {
        title: "19. הפרדת הוראות",
        paragraphs: [
          "אם הוראה כלשהי בתנאים אלה תיקבע כבלתי חוקית או בלתי אכיפה, היא תוגבל או תוסר במידה המינימלית הנדרשת, ושאר ההוראות ימשיכו לחול במידה המותרת בדין.",
        ],
      },
      {
        title: "20. ההסכם המלא",
        paragraphs: [
          "תנאים אלה, יחד עם מדיניות הפרטיות, מדיניות העוגיות וכל תנאי נוסף המוצג עבור שירות MegaClick מסוים, מהווים את ההסכם החל ביחס לשימוש באותו שירות, בכפוף לזכויות מחייבות לפי הדין.",
        ],
      },
    ],
  },

  es: {
    languageName: "Español",
    title: "Términos de servicio",
    subtitle: "Términos y condiciones para utilizar MegaClick.",
    lastUpdated: "Agosto de 2026",
    intro:
      "Estos Términos de servicio regulan el acceso y uso de MegaClick, incluidos el sitio web, juegos interactivos, demostraciones, herramientas de IA, servicios IVR y funciones relacionadas. Al utilizar MegaClick aceptas estos Términos. Si no estás de acuerdo, no utilices el servicio.",
    importantTitle: "Información importante",
    importantText:
      "MegaClick está en desarrollo. Las funciones, precios, disponibilidad, países, idiomas, límites y requisitos técnicos pueden cambiar, restringirse o dejar de estar disponibles.",
    contactTitle: "Contacto",
    contactText:
      "Para preguntas sobre estos Términos, contacta con MegaClick en megaclick.quiz@gmail.com.",
    privacy: "Política de privacidad",
    cookies: "Política de cookies",
    home: "Volver a MegaClick",
    language: "Idioma",
    sections: [
      {
        title: "1. Aceptación de los Términos",
        paragraphs: [
          "Al acceder, navegar, registrarte, enviar información o utilizar MegaClick de cualquier otra forma, confirmas que has leído, entendido y aceptado estos Términos de servicio y las políticas mencionadas en ellos.",
          "Si utilizas MegaClick en nombre de otra persona, organización, escuela, empresa o entidad, confirmas que tienes autoridad para aceptar estos Términos en su nombre.",
        ],
      },
      {
        title: "2. Elegibilidad",
        paragraphs: [
          "Puedes utilizar MegaClick únicamente cuando esté permitido por la legislación aplicable y cuando el servicio esté disponible. Algunas funciones pueden tener requisitos adicionales de edad, ubicación, tecnología o cuenta.",
          "Si eres menor de la edad necesaria para celebrar un acuerdo vinculante en tu jurisdicción, debes utilizar MegaClick con la participación y autorización de un padre, tutor u otro adulto autorizado cuando la ley lo requiera.",
        ],
      },
      {
        title: "3. El servicio MegaClick",
        paragraphs: [
          "MegaClick proporciona herramientas para crear, compartir y participar en experiencias y juegos interactivos. Según la versión actual, puede incluir creación asistida por IA, participación mediante códigos QR, navegador, contenido multimedia, funciones multilingües y participación telefónica o IVR.",
          "No todas las funciones están disponibles para todos los usuarios. La disponibilidad puede depender del país, región, proveedores de telecomunicaciones, navegador, dispositivo, idioma, infraestructura, suscripción u otras condiciones.",
        ],
      },
      {
        title: "4. Sin garantía de disponibilidad",
        paragraphs: [
          "MegaClick se proporciona como un servicio en evolución. No garantizamos que el servicio, una función concreta, juego, demostración, integración, número telefónico, idioma, región o funcionalidad estén siempre disponibles.",
          "Podemos modificar, restringir, suspender o discontinuar cualquier parte del servicio, temporal o permanentemente, cuando sea razonablemente necesario.",
        ],
        bullets: [
          "La disponibilidad puede variar según el país o región.",
          "Algunas funciones pueden requerir pago.",
          "Algunas funciones pueden tener límites de uso.",
          "IVR y telefonía pueden depender de proveedores externos.",
          "El contenido generado por IA puede contener errores.",
          "Las demostraciones pueden diferir del producto final.",
        ],
      },
      {
        title: "5. Cuentas e información",
        paragraphs: [
          "Cuando MegaClick permita crear una cuenta o registrarse, eres responsable de proporcionar información correcta y de mantener seguras tus credenciales.",
          "No puedes suplantar a otra persona, utilizar información para la que no tienes autorización ni intentar obtener acceso no autorizado a otra cuenta o sistema.",
        ],
      },
      {
        title: "6. Contenido del usuario",
        paragraphs: [
          "Puedes crear o enviar preguntas, respuestas, imágenes, vídeos, documentos, texto y otros materiales. Eres responsable del contenido que envíes o pongas a disposición mediante MegaClick.",
          "Debes tener los derechos y permisos necesarios para utilizar el contenido que subas. No debes subir contenido ilegal, fraudulento, difamatorio, invasivo de la privacidad, infractor de derechos, dañino o prohibido por la ley.",
        ],
      },
      {
        title: "7. Contenido generado por IA",
        paragraphs: [
          "MegaClick puede ofrecer funciones de IA que generen preguntas, respuestas, explicaciones, imágenes u otro contenido. El resultado es una herramienta de asistencia y debe revisarse antes de utilizarse.",
          "No garantizamos que el contenido generado por IA sea exacto, completo, original, apropiado o adecuado para un propósito concreto.",
        ],
      },
      {
        title: "8. Propiedad intelectual",
        paragraphs: [
          "El sitio web, software, diseño, marca, logotipos, interfaces y materiales originales de MegaClick pertenecen a MegaClick o a sus licenciantes, salvo indicación contraria.",
          "Salvo que la ley lo permita o MegaClick lo autorice, no puedes copiar, modificar, distribuir, vender, realizar ingeniería inversa ni crear obras derivadas de la plataforma.",
        ],
      },
      {
        title: "9. Uso prohibido",
        paragraphs: [
          "No puedes utilizar MegaClick para infringir la ley o los derechos de terceros, interferir con el servicio, eludir controles de seguridad, introducir código malicioso, realizar automatizaciones no autorizadas o acceder a información sin autorización.",
        ],
      },
      {
        title: "10. Pagos y precios",
        paragraphs: [
          "Algunas funciones pueden ser gratuitas y otras pueden requerir pago. Los precios, planes, límites y funciones pueden cambiar.",
          "Cuando se requiera un pago, se aplicarán el precio y las condiciones mostradas en el momento de la compra, sujeto a los derechos legales obligatorios.",
        ],
      },
      {
        title: "11. Servicios de terceros",
        paragraphs: [
          "MegaClick puede utilizar proveedores externos para alojamiento, analítica, correo electrónico, telecomunicaciones, procesamiento de IA, autenticación, pagos e infraestructura.",
          "Los servicios de terceros pueden tener sus propios términos y políticas de privacidad.",
        ],
      },
      {
        title: "12. Privacidad y cookies",
        paragraphs: [
          "La recopilación y utilización de información personal se describe en nuestra Política de privacidad.",
          "El uso de cookies y tecnologías similares se describe en nuestra Política de cookies. Cuando la ley lo requiera, se presentarán las opciones de consentimiento correspondientes.",
        ],
      },
      {
        title: "13. Exclusión de garantías",
        paragraphs: [
          "En la máxima medida permitida por la ley, MegaClick se proporciona tal como está y según disponibilidad. No garantizamos que el servicio sea siempre ininterrumpido, seguro, preciso, libre de errores o disponible en una ubicación concreta.",
        ],
      },
      {
        title: "14. Limitación de responsabilidad",
        paragraphs: [
          "En la máxima medida permitida por la ley, MegaClick y sus operadores no serán responsables de pérdidas indirectas, incidentales, especiales, consecuentes o punitivas relacionadas con el uso del servicio.",
        ],
      },
      {
        title: "15. Indemnización",
        paragraphs: [
          "En la medida permitida por la ley, aceptas responder por reclamaciones, pérdidas o gastos razonables derivados de tu uso ilegal de MegaClick, la violación de estos Términos o el contenido que hayas enviado y que infrinja derechos de terceros.",
        ],
      },
      {
        title: "16. Suspensión y terminación",
        paragraphs: [
          "MegaClick puede restringir o suspender el acceso cuando sea razonablemente necesario para proteger el servicio, usuarios, terceros, seguridad o cumplimiento legal.",
          "Puedes dejar de utilizar MegaClick en cualquier momento.",
        ],
      },
      {
        title: "17. Cambios en estos Términos",
        paragraphs: [
          "Podemos actualizar estos Términos a medida que MegaClick evolucione o cambien las necesidades legales u operativas. La versión actualizada se publicará en esta página con una nueva fecha.",
        ],
      },
      {
        title: "18. Ley aplicable y disputas",
        paragraphs: [
          "Estos Términos están sujetos a las leyes obligatorias y protecciones del consumidor que te sean aplicables. No pretenden eliminar derechos que no puedan renunciarse legalmente.",
          "Cuando sea posible, recomendamos contactar primero con MegaClick para intentar resolver cualquier disputa de manera informal.",
        ],
      },
      {
        title: "19. Divisibilidad",
        paragraphs: [
          "Si alguna disposición se considera ilegal o inaplicable, se limitará o eliminará en la medida mínima necesaria y las demás disposiciones continuarán vigentes.",
        ],
      },
      {
        title: "20. Acuerdo completo",
        paragraphs: [
          "Estos Términos, junto con la Política de privacidad, la Política de cookies y los términos adicionales aplicables a servicios específicos, constituyen el acuerdo aplicable al uso del servicio, sujeto a los derechos legales obligatorios.",
        ],
      },
    ],
  },

  fr: {
    languageName: "Français",
    title: "Conditions d'utilisation",
    subtitle: "Conditions applicables à l'utilisation de MegaClick.",
    lastUpdated: "Août 2026",
    intro:
      "Les présentes Conditions d'utilisation régissent votre accès à MegaClick et son utilisation, notamment le site, les jeux interactifs, les démonstrations, les outils d'IA, les services IVR et les fonctionnalités associées. En utilisant MegaClick, vous acceptez ces Conditions.",
    importantTitle: "Informations importantes",
    importantText:
      "MegaClick est une plateforme en développement. Les fonctionnalités, prix, disponibilités, pays, langues, limites et exigences techniques peuvent changer, être restreints ou être interrompus.",
    contactTitle: "Contact",
    contactText:
      "Pour toute question concernant ces Conditions, contactez MegaClick à megaclick.quiz@gmail.com.",
    privacy: "Politique de confidentialité",
    cookies: "Politique relative aux cookies",
    home: "Retour à MegaClick",
    language: "Langue",
    sections: [
      {
        title: "1. Acceptation",
        paragraphs: [
          "En accédant à MegaClick, en naviguant sur le site, en vous inscrivant ou en utilisant le service de toute autre manière, vous confirmez avoir lu, compris et accepté les présentes Conditions ainsi que les politiques qui y sont mentionnées.",
        ],
      },
      {
        title: "2. Éligibilité",
        paragraphs: [
          "Vous pouvez utiliser MegaClick uniquement lorsque la loi applicable l'autorise et lorsque le service est disponible. Certaines fonctionnalités peuvent être soumises à des conditions supplémentaires d'âge, de localisation, de technologie ou de compte.",
        ],
      },
      {
        title: "3. Service MegaClick",
        paragraphs: [
          "MegaClick fournit des outils permettant de créer, partager et utiliser des expériences et jeux interactifs. Selon la version disponible, cela peut inclure l'IA, les QR codes, la participation via navigateur, le multimédia, plusieurs langues et la participation téléphonique ou IVR.",
          "Toutes les fonctionnalités ne sont pas disponibles pour tous les utilisateurs. La disponibilité peut dépendre du pays, de la région, du fournisseur de télécommunications, de l'appareil, du navigateur ou d'autres conditions.",
        ],
      },
      {
        title: "4. Disponibilité",
        paragraphs: [
          "MegaClick est un service en évolution. Nous ne garantissons pas la disponibilité permanente du service, d'une fonctionnalité, d'une démonstration, d'un numéro téléphonique, d'une langue ou d'une région.",
          "Nous pouvons modifier, limiter, suspendre ou arrêter tout ou partie du service lorsque cela est raisonnablement nécessaire.",
        ],
        bullets: [
          "La disponibilité peut varier selon le pays.",
          "Certaines fonctionnalités peuvent être payantes.",
          "Des limites d'utilisation peuvent s'appliquer.",
          "Les services IVR peuvent dépendre de tiers.",
          "Les contenus générés par IA peuvent contenir des erreurs.",
          "Les démonstrations peuvent différer du produit final.",
        ],
      },
      {
        title: "5. Comptes et informations",
        paragraphs: [
          "Lorsque la création d'un compte est disponible, vous devez fournir des informations exactes et protéger vos identifiants. Vous ne devez pas usurper l'identité d'une autre personne ni obtenir un accès non autorisé.",
        ],
      },
      {
        title: "6. Contenu utilisateur",
        paragraphs: [
          "Vous êtes responsable des questions, réponses, images, vidéos, documents et autres contenus que vous soumettez. Vous devez disposer des droits nécessaires pour les utiliser.",
          "Vous ne devez pas envoyer de contenu illégal, frauduleux, diffamatoire, portant atteinte à la vie privée, aux droits de propriété intellectuelle ou aux droits d'autrui.",
        ],
      },
      {
        title: "7. Contenu généré par IA",
        paragraphs: [
          "Les fonctionnalités d'IA peuvent générer des questions, réponses, explications, images ou autres contenus. Ces résultats sont fournis comme outils d'assistance et doivent être vérifiés.",
          "MegaClick ne garantit pas l'exactitude, l'exhaustivité, l'originalité ou l'adéquation des contenus générés par IA.",
        ],
      },
      {
        title: "8. Propriété intellectuelle",
        paragraphs: [
          "Le site, les logiciels, la conception, les marques, logos, interfaces et contenus originaux de MegaClick appartiennent à MegaClick ou à ses concédants, sauf indication contraire.",
          "Toute copie, modification, distribution, vente ou ingénierie inverse non autorisée est interdite dans la mesure permise par la loi.",
        ],
      },
      {
        title: "9. Utilisations interdites",
        paragraphs: [
          "Il est interdit d'utiliser MegaClick pour violer la loi ou les droits d'autrui, contourner la sécurité, perturber le service, introduire du code malveillant ou obtenir un accès non autorisé.",
        ],
      },
      {
        title: "10. Paiements et prix",
        paragraphs: [
          "Certaines fonctionnalités peuvent être gratuites et d'autres payantes. Les prix, forfaits, limites et fonctionnalités peuvent évoluer. Les conditions affichées lors d'un achat s'appliquent, sous réserve des droits légaux obligatoires.",
        ],
      },
      {
        title: "11. Services tiers",
        paragraphs: [
          "MegaClick peut utiliser des fournisseurs tiers pour l'hébergement, l'analyse, l'e-mail, les télécommunications, l'IA, l'authentification, les paiements et l'infrastructure.",
        ],
      },
      {
        title: "12. Vie privée et cookies",
        paragraphs: [
          "La collecte et l'utilisation des données personnelles sont décrites dans notre Politique de confidentialité. L'utilisation des cookies est décrite dans notre Politique relative aux cookies.",
        ],
      },
      {
        title: "13. Exclusion de garanties",
        paragraphs: [
          "Dans la mesure maximale permise par la loi, MegaClick est fourni « en l'état » et selon disponibilité. Nous ne garantissons pas une disponibilité continue, une absence d'erreurs ou une exactitude permanente.",
        ],
      },
      {
        title: "14. Limitation de responsabilité",
        paragraphs: [
          "Dans la mesure maximale permise par la loi, MegaClick et ses opérateurs ne sont pas responsables des dommages indirects, accessoires, spéciaux ou consécutifs liés à l'utilisation du service.",
        ],
      },
      {
        title: "15. Indemnisation",
        paragraphs: [
          "Dans la mesure permise par la loi, vous êtes responsable des réclamations et dépenses résultant de votre utilisation illégale de MegaClick, de la violation des présentes Conditions ou du contenu que vous fournissez.",
        ],
      },
      {
        title: "16. Suspension et résiliation",
        paragraphs: [
          "MegaClick peut restreindre ou suspendre l'accès lorsque cela est raisonnablement nécessaire pour protéger le service, les utilisateurs, la sécurité ou la conformité légale. Vous pouvez cesser d'utiliser le service à tout moment.",
        ],
      },
      {
        title: "17. Modifications",
        paragraphs: [
          "Nous pouvons modifier ces Conditions lorsque MegaClick évolue ou lorsque des exigences légales ou opérationnelles changent. La version mise à jour sera publiée sur cette page.",
        ],
      },
      {
        title: "18. Droit applicable et litiges",
        paragraphs: [
          "Ces Conditions s'appliquent sous réserve des lois impératives et protections des consommateurs qui vous sont applicables. Lorsque cela est possible, contactez d'abord MegaClick afin de tenter de résoudre un litige à l'amiable.",
        ],
      },
      {
        title: "19. Divisibilité",
        paragraphs: [
          "Si une disposition est jugée illégale ou inapplicable, elle sera limitée ou supprimée dans la mesure nécessaire et les autres dispositions resteront applicables.",
        ],
      },
      {
        title: "20. Accord complet",
        paragraphs: [
          "Ces Conditions, avec la Politique de confidentialité, la Politique relative aux cookies et les conditions spécifiques applicables à certains services, constituent l'accord applicable à votre utilisation de MegaClick.",
        ],
      },
    ],
  },

  de: {
    languageName: "Deutsch",
    title: "Nutzungsbedingungen",
    subtitle: "Bedingungen für die Nutzung von MegaClick.",
    lastUpdated: "August 2026",
    intro:
      "Diese Nutzungsbedingungen regeln Ihren Zugriff auf MegaClick und dessen Nutzung, einschließlich Website, interaktiver Spiele, Demos, KI-Tools, IVR-Dienste und zugehöriger Funktionen. Durch die Nutzung von MegaClick stimmen Sie diesen Bedingungen zu.",
    importantTitle: "Wichtige Informationen",
    importantText:
      "MegaClick befindet sich in Entwicklung. Funktionen, Preise, Verfügbarkeit, unterstützte Länder, Sprachen, Limits und technische Anforderungen können sich ändern, eingeschränkt oder eingestellt werden.",
    contactTitle: "Kontakt",
    contactText:
      "Bei Fragen zu diesen Bedingungen kontaktieren Sie MegaClick unter megaclick.quiz@gmail.com.",
    privacy: "Datenschutzerklärung",
    cookies: "Cookie-Richtlinie",
    home: "Zurück zu MegaClick",
    language: "Sprache",
    sections: [
      {
        title: "1. Zustimmung",
        paragraphs: [
          "Durch den Zugriff auf, die Registrierung bei oder die sonstige Nutzung von MegaClick bestätigen Sie, dass Sie diese Bedingungen und die darin genannten Richtlinien gelesen, verstanden und akzeptiert haben.",
        ],
      },
      {
        title: "2. Berechtigung",
        paragraphs: [
          "MegaClick darf nur genutzt werden, soweit dies nach geltendem Recht zulässig und der Dienst verfügbar ist. Für bestimmte Funktionen können zusätzliche Alters-, Standort-, technische oder Kontoanforderungen gelten.",
        ],
      },
      {
        title: "3. MegaClick-Dienst",
        paragraphs: [
          "MegaClick bietet Werkzeuge zum Erstellen, Teilen und Nutzen interaktiver Erlebnisse und Spiele. Je nach aktueller Version können KI-Funktionen, QR-Codes, Browser-Teilnahme, Multimedia, mehrere Sprachen und Telefon- oder IVR-Funktionen enthalten sein.",
          "Nicht jede Funktion ist für jeden Nutzer verfügbar. Die Verfügbarkeit kann von Land, Region, Anbieter, Gerät, Browser, Sprache und anderen Bedingungen abhängen.",
        ],
      },
      {
        title: "4. Keine Verfügbarkeitsgarantie",
        paragraphs: [
          "MegaClick ist ein sich entwickelnder Dienst. Wir garantieren nicht, dass der Dienst oder eine bestimmte Funktion, Demo, Telefonnummer, Sprache oder Region dauerhaft verfügbar ist.",
          "Wir können Teile des Dienstes ändern, einschränken, aussetzen oder einstellen, soweit dies vernünftigerweise erforderlich ist.",
        ],
        bullets: [
          "Die Verfügbarkeit kann regional variieren.",
          "Einige Funktionen können kostenpflichtig sein.",
          "Für Funktionen können Nutzungsgrenzen gelten.",
          "IVR kann von Drittanbietern abhängen.",
          "KI-Inhalte können Fehler enthalten.",
          "Demos können vom endgültigen Produkt abweichen.",
        ],
      },
      {
        title: "5. Konten und Informationen",
        paragraphs: [
          "Wenn Konten verfügbar sind, müssen Sie möglichst korrekte Angaben machen und Ihre Zugangsdaten schützen. Eine Identitätsvortäuschung oder ein unbefugter Zugriff ist nicht gestattet.",
        ],
      },
      {
        title: "6. Nutzerinhalte",
        paragraphs: [
          "Sie sind für Fragen, Antworten, Bilder, Videos, Dokumente und andere Inhalte verantwortlich, die Sie über MegaClick bereitstellen. Sie müssen über die erforderlichen Rechte verfügen.",
          "Illegale, betrügerische, beleidigende, datenschutzverletzende oder rechtsverletzende Inhalte dürfen nicht hochgeladen werden.",
        ],
      },
      {
        title: "7. KI-Inhalte",
        paragraphs: [
          "KI-Funktionen können Fragen, Antworten, Erklärungen, Bilder oder andere Inhalte erzeugen. Diese Ergebnisse sind Hilfsmittel und sollten vor ihrer Verwendung überprüft werden.",
          "MegaClick garantiert nicht die Richtigkeit, Vollständigkeit, Originalität oder Eignung KI-generierter Inhalte.",
        ],
      },
      {
        title: "8. Geistiges Eigentum",
        paragraphs: [
          "Website, Software, Design, Marken, Logos, Schnittstellen und originale Plattformmaterialien von MegaClick gehören MegaClick oder seinen Lizenzgebern, soweit nicht anders angegeben.",
          "Nicht ausdrücklich erlaubtes Kopieren, Ändern, Verteilen, Verkaufen oder Reverse Engineering ist im gesetzlich zulässigen Umfang untersagt.",
        ],
      },
      {
        title: "9. Verbotene Nutzung",
        paragraphs: [
          "MegaClick darf nicht zur Verletzung von Gesetzen oder Rechten Dritter, zur Umgehung von Sicherheitsmaßnahmen, zur Störung des Dienstes oder zur unbefugten Beschaffung von Informationen verwendet werden.",
        ],
      },
      {
        title: "10. Zahlungen und Preise",
        paragraphs: [
          "Einige Funktionen können kostenlos, andere kostenpflichtig sein. Preise, Tarife, Limits und Funktionen können sich ändern. Bei einem Kauf gelten die zum Kaufzeitpunkt angezeigten Bedingungen, vorbehaltlich zwingender gesetzlicher Rechte.",
        ],
      },
      {
        title: "11. Drittanbieter",
        paragraphs: [
          "MegaClick kann Drittanbieter für Hosting, Analysen, E-Mail, Telekommunikation, KI-Verarbeitung, Authentifizierung, Zahlungen und Infrastruktur nutzen.",
        ],
      },
      {
        title: "12. Datenschutz und Cookies",
        paragraphs: [
          "Die Verarbeitung personenbezogener Daten wird in unserer Datenschutzerklärung beschrieben. Die Verwendung von Cookies wird in unserer Cookie-Richtlinie beschrieben.",
        ],
      },
      {
        title: "13. Haftungsausschluss",
        paragraphs: [
          "Soweit gesetzlich zulässig, wird MegaClick ohne Garantie und nach Verfügbarkeit bereitgestellt. Wir garantieren keine ständige Verfügbarkeit, Fehlerfreiheit oder dauerhafte Genauigkeit.",
        ],
      },
      {
        title: "14. Haftungsbeschränkung",
        paragraphs: [
          "Soweit gesetzlich zulässig, haftet MegaClick nicht für indirekte, zufällige, besondere oder Folgeschäden im Zusammenhang mit der Nutzung des Dienstes.",
        ],
      },
      {
        title: "15. Freistellung",
        paragraphs: [
          "Soweit gesetzlich zulässig, sind Sie für Ansprüche und angemessene Kosten verantwortlich, die aus Ihrer rechtswidrigen Nutzung, einem Verstoß gegen diese Bedingungen oder von Ihnen bereitgestellten rechtsverletzenden Inhalten entstehen.",
        ],
      },
      {
        title: "16. Sperrung und Beendigung",
        paragraphs: [
          "MegaClick kann den Zugriff einschränken oder sperren, wenn dies zum Schutz des Dienstes, der Nutzer, der Sicherheit oder zur Einhaltung gesetzlicher Anforderungen erforderlich ist. Sie können die Nutzung jederzeit beenden.",
        ],
      },
      {
        title: "17. Änderungen",
        paragraphs: [
          "Diese Bedingungen können aufgrund der Weiterentwicklung von MegaClick oder rechtlicher und betrieblicher Änderungen aktualisiert werden. Die aktuelle Fassung wird auf dieser Seite veröffentlicht.",
        ],
      },
      {
        title: "18. Recht und Streitigkeiten",
        paragraphs: [
          "Diese Bedingungen gelten vorbehaltlich zwingender gesetzlicher Vorschriften und Verbraucherschutzrechte. Soweit möglich, sollte eine Streitigkeit zunächst direkt mit MegaClick geklärt werden.",
        ],
      },
      {
        title: "19. Salvatorische Klausel",
        paragraphs: [
          "Sollte eine Bestimmung unwirksam sein, wird sie auf das notwendige Maß beschränkt oder entfernt; die übrigen Bestimmungen bleiben soweit gesetzlich zulässig bestehen.",
        ],
      },
      {
        title: "20. Gesamte Vereinbarung",
        paragraphs: [
          "Diese Bedingungen sowie Datenschutz-, Cookie- und gegebenenfalls zusätzliche dienstspezifische Bedingungen bilden die maßgebliche Vereinbarung über die Nutzung von MegaClick, vorbehaltlich zwingender gesetzlicher Rechte.",
        ],
      },
    ],
  },

  it: {
    languageName: "Italiano",
    title: "Termini di servizio",
    subtitle: "Termini e condizioni per l'utilizzo di MegaClick.",
    lastUpdated: "Agosto 2026",
    intro:
      "I presenti Termini regolano l'accesso e l'utilizzo di MegaClick, inclusi sito web, giochi interattivi, demo, strumenti di IA, servizi IVR e funzionalità correlate. Utilizzando MegaClick accetti questi Termini.",
    importantTitle: "Informazioni importanti",
    importantText:
      "MegaClick è in fase di sviluppo. Funzionalità, prezzi, disponibilità, paesi, lingue, limiti e requisiti tecnici possono cambiare, essere limitati o cessare.",
    contactTitle: "Contatti",
    contactText:
      "Per domande sui presenti Termini, contatta MegaClick a megaclick.quiz@gmail.com.",
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
    home: "Torna a MegaClick",
    language: "Lingua",
    sections: [
      {
        title: "1. Accettazione",
        paragraphs: [
          "Accedendo, navigando, registrandoti o utilizzando MegaClick confermi di aver letto, compreso e accettato questi Termini e le politiche qui richiamate.",
        ],
      },
      {
        title: "2. Idoneità",
        paragraphs: [
          "Puoi utilizzare MegaClick solo quando consentito dalla legge applicabile e quando il servizio è disponibile. Alcune funzioni possono avere requisiti aggiuntivi di età, posizione, tecnologia o account.",
        ],
      },
      {
        title: "3. Servizio MegaClick",
        paragraphs: [
          "MegaClick offre strumenti per creare, condividere e utilizzare esperienze e giochi interattivi. A seconda della versione, possono essere disponibili IA, QR code, partecipazione tramite browser, contenuti multimediali, più lingue e partecipazione telefonica o IVR.",
          "Non tutte le funzioni sono disponibili per tutti gli utenti e la disponibilità può dipendere da paese, regione, dispositivo, browser, lingua, infrastruttura e altri fattori.",
        ],
      },
      {
        title: "4. Nessuna garanzia di disponibilità",
        paragraphs: [
          "MegaClick è un servizio in evoluzione. Non garantiamo che il servizio o una specifica funzione, demo, numero telefonico, lingua o regione rimangano sempre disponibili.",
          "Possiamo modificare, limitare, sospendere o interrompere parti del servizio quando ragionevolmente necessario.",
        ],
        bullets: [
          "La disponibilità può variare per paese.",
          "Alcune funzioni possono essere a pagamento.",
          "Possono essere applicati limiti di utilizzo.",
          "IVR può dipendere da fornitori terzi.",
          "I contenuti generati dall'IA possono contenere errori.",
          "Le demo possono differire dal prodotto finale.",
        ],
      },
      {
        title: "5. Account e informazioni",
        paragraphs: [
          "Quando sono disponibili account o registrazioni, devi fornire informazioni accurate e proteggere le tue credenziali. Non puoi impersonare altri utenti o ottenere accesso non autorizzato.",
        ],
      },
      {
        title: "6. Contenuti dell'utente",
        paragraphs: [
          "Sei responsabile di domande, risposte, immagini, video, documenti e altri contenuti che invii. Devi possedere i diritti necessari per utilizzarli.",
          "Non devi caricare contenuti illegali, fraudolenti, diffamatori, lesivi della privacy o dei diritti di altri.",
        ],
      },
      {
        title: "7. Contenuti generati dall'IA",
        paragraphs: [
          "Le funzioni di IA possono generare domande, risposte, spiegazioni, immagini o altri contenuti. I risultati sono strumenti di assistenza e devono essere verificati.",
          "MegaClick non garantisce accuratezza, completezza, originalità o idoneità dei contenuti generati dall'IA.",
        ],
      },
      {
        title: "8. Proprietà intellettuale",
        paragraphs: [
          "Sito, software, design, marchi, loghi, interfacce e materiali originali di MegaClick appartengono a MegaClick o ai suoi licenzianti, salvo diversa indicazione.",
          "La copia, modifica, distribuzione, vendita o reverse engineering non autorizzati sono vietati nella misura consentita dalla legge.",
        ],
      },
      {
        title: "9. Usi vietati",
        paragraphs: [
          "Non puoi utilizzare MegaClick per violare la legge o i diritti di terzi, eludere controlli di sicurezza, interrompere il servizio, introdurre codice dannoso o ottenere accesso non autorizzato.",
        ],
      },
      {
        title: "10. Pagamenti e prezzi",
        paragraphs: [
          "Alcune funzioni possono essere gratuite e altre a pagamento. Prezzi, piani, limiti e funzionalità possono cambiare. Per gli acquisti si applicano le condizioni mostrate al momento dell'acquisto, nel rispetto dei diritti inderogabili.",
        ],
      },
      {
        title: "11. Servizi di terzi",
        paragraphs: [
          "MegaClick può utilizzare fornitori terzi per hosting, analisi, email, telecomunicazioni, IA, autenticazione, pagamenti e infrastruttura.",
        ],
      },
      {
        title: "12. Privacy e cookie",
        paragraphs: [
          "La raccolta e l'uso dei dati personali sono descritti nella Privacy Policy. L'uso dei cookie è descritto nella Cookie Policy.",
        ],
      },
      {
        title: "13. Esclusione di garanzie",
        paragraphs: [
          "Nella misura massima consentita dalla legge, MegaClick viene fornito così com'è e secondo disponibilità. Non garantiamo continuità, sicurezza, assenza di errori o disponibilità in una specifica località.",
        ],
      },
      {
        title: "14. Limitazione di responsabilità",
        paragraphs: [
          "Nella misura massima consentita dalla legge, MegaClick e i suoi operatori non sono responsabili per danni indiretti, incidentali, speciali o consequenziali derivanti dall'uso del servizio.",
        ],
      },
      {
        title: "15. Manleva",
        paragraphs: [
          "Nella misura consentita dalla legge, sei responsabile per reclami, perdite o costi derivanti dall'uso illecito di MegaClick, dalla violazione di questi Termini o dai contenuti che invii.",
        ],
      },
      {
        title: "16. Sospensione e cessazione",
        paragraphs: [
          "MegaClick può limitare o sospendere l'accesso quando necessario per proteggere il servizio, gli utenti, la sicurezza o la conformità legale. Puoi interrompere l'utilizzo in qualsiasi momento.",
        ],
      },
      {
        title: "17. Modifiche",
        paragraphs: [
          "Possiamo aggiornare questi Termini quando MegaClick cambia o quando cambiano requisiti legali o operativi. La versione aggiornata sarà pubblicata su questa pagina.",
        ],
      },
      {
        title: "18. Legge e controversie",
        paragraphs: [
          "Questi Termini sono soggetti alle leggi obbligatorie e alle tutele dei consumatori applicabili. Quando possibile, le controversie dovrebbero essere sottoposte prima a MegaClick per una soluzione informale.",
        ],
      },
      {
        title: "19. Separabilità",
        paragraphs: [
          "Se una disposizione viene dichiarata invalida, sarà limitata o rimossa nella misura necessaria e le altre disposizioni resteranno valide.",
        ],
      },
      {
        title: "20. Accordo completo",
        paragraphs: [
          "Questi Termini, insieme a Privacy Policy, Cookie Policy e agli eventuali termini specifici, costituiscono l'accordo applicabile all'utilizzo di MegaClick, fatte salve le norme inderogabili.",
        ],
      },
    ],
  },

  pt: {
    languageName: "Português",
    title: "Termos de Serviço",
    subtitle: "Termos e condições para utilização do MegaClick.",
    lastUpdated: "Agosto de 2026",
    intro:
      "Estes Termos de Serviço regulam o acesso e uso do MegaClick, incluindo o site, jogos interativos, demonstrações, ferramentas de IA, serviços IVR e funcionalidades relacionadas. Ao utilizar o MegaClick, você aceita estes Termos.",
    importantTitle: "Informações importantes",
    importantText:
      "O MegaClick está em desenvolvimento. Recursos, preços, disponibilidade, países, idiomas, limites e requisitos técnicos podem mudar, ser restringidos ou descontinuados.",
    contactTitle: "Contato",
    contactText:
      "Para dúvidas sobre estes Termos, entre em contato pelo e-mail megaclick.quiz@gmail.com.",
    privacy: "Política de Privacidade",
    cookies: "Política de Cookies",
    home: "Voltar ao MegaClick",
    language: "Idioma",
    sections: [
      {
        title: "1. Aceitação",
        paragraphs: [
          "Ao acessar, navegar, cadastrar-se ou utilizar o MegaClick, você confirma que leu, entendeu e aceitou estes Termos e as políticas mencionadas.",
        ],
      },
      {
        title: "2. Elegibilidade",
        paragraphs: [
          "Você pode usar o MegaClick somente quando permitido pela legislação aplicável e quando o serviço estiver disponível. Alguns recursos podem exigir idade, localização, tecnologia ou conta específicas.",
        ],
      },
      {
        title: "3. Serviço MegaClick",
        paragraphs: [
          "O MegaClick oferece ferramentas para criar, compartilhar e participar de experiências e jogos interativos. Dependendo da versão, podem existir recursos de IA, QR, navegador, multimídia, vários idiomas e participação por telefone ou IVR.",
          "Nem todos os recursos estão disponíveis para todos os usuários e a disponibilidade pode depender de país, região, dispositivo, navegador, idioma, infraestrutura e outros fatores.",
        ],
      },
      {
        title: "4. Sem garantia de disponibilidade",
        paragraphs: [
          "O MegaClick é um serviço em evolução. Não garantimos que o serviço ou qualquer recurso, demonstração, número telefônico, idioma ou região permaneça disponível.",
          "Podemos alterar, limitar, suspender ou descontinuar partes do serviço quando razoavelmente necessário.",
        ],
        bullets: [
          "A disponibilidade pode variar por país.",
          "Alguns recursos podem exigir pagamento.",
          "Podem existir limites de uso.",
          "IVR pode depender de terceiros.",
          "Conteúdo gerado por IA pode conter erros.",
          "Demonstrações podem diferir do produto final.",
        ],
      },
      {
        title: "5. Contas e informações",
        paragraphs: [
          "Quando contas estiverem disponíveis, você deve fornecer informações corretas e proteger suas credenciais. Não é permitido se passar por outra pessoa ou obter acesso não autorizado.",
        ],
      },
      {
        title: "6. Conteúdo do usuário",
        paragraphs: [
          "Você é responsável por perguntas, respostas, imagens, vídeos, documentos e outros conteúdos enviados. Deve possuir os direitos necessários para utilizá-los.",
          "Não envie conteúdo ilegal, fraudulento, difamatório, invasivo ou que viole direitos de terceiros.",
        ],
      },
      {
        title: "7. Conteúdo gerado por IA",
        paragraphs: [
          "Os recursos de IA podem gerar perguntas, respostas, explicações, imagens ou outros conteúdos. Os resultados são ferramentas de assistência e devem ser revisados.",
          "O MegaClick não garante a precisão, integridade, originalidade ou adequação do conteúdo gerado por IA.",
        ],
      },
      {
        title: "8. Propriedade intelectual",
        paragraphs: [
          "O site, software, design, marcas, logotipos, interfaces e materiais originais do MegaClick pertencem ao MegaClick ou aos seus licenciadores, salvo indicação contrária.",
          "Cópia, alteração, distribuição, venda ou engenharia reversa não autorizadas são proibidas na medida permitida por lei.",
        ],
      },
      {
        title: "9. Uso proibido",
        paragraphs: [
          "É proibido utilizar o MegaClick para violar leis ou direitos de terceiros, contornar segurança, interromper o serviço, introduzir código malicioso ou obter acesso não autorizado.",
        ],
      },
      {
        title: "10. Pagamentos e preços",
        paragraphs: [
          "Alguns recursos podem ser gratuitos e outros podem exigir pagamento. Preços, planos, limites e recursos podem mudar. Em compras, aplicam-se as condições apresentadas no momento da compra, respeitados os direitos legais obrigatórios.",
        ],
      },
      {
        title: "11. Serviços de terceiros",
        paragraphs: [
          "O MegaClick pode utilizar fornecedores terceiros para hospedagem, análise, e-mail, telecomunicações, IA, autenticação, pagamentos e infraestrutura.",
        ],
      },
      {
        title: "12. Privacidade e cookies",
        paragraphs: [
          "A coleta e utilização de dados pessoais são descritas na Política de Privacidade. O uso de cookies é descrito na Política de Cookies.",
        ],
      },
      {
        title: "13. Exclusão de garantias",
        paragraphs: [
          "Na máxima medida permitida por lei, o MegaClick é fornecido conforme disponibilidade e no estado em que se encontra. Não garantimos continuidade, segurança, ausência de erros ou disponibilidade específica.",
        ],
      },
      {
        title: "14. Limitação de responsabilidade",
        paragraphs: [
          "Na máxima medida permitida por lei, o MegaClick e seus operadores não serão responsáveis por danos indiretos, incidentais, especiais ou consequenciais relacionados ao serviço.",
        ],
      },
      {
        title: "15. Indenização",
        paragraphs: [
          "Na medida permitida por lei, você será responsável por reclamações e despesas decorrentes do uso ilegal do MegaClick, violação destes Termos ou conteúdo enviado por você.",
        ],
      },
      {
        title: "16. Suspensão e encerramento",
        paragraphs: [
          "O MegaClick pode restringir ou suspender o acesso quando necessário para proteger o serviço, usuários, segurança ou conformidade legal. Você pode parar de usar o serviço a qualquer momento.",
        ],
      },
      {
        title: "17. Alterações",
        paragraphs: [
          "Podemos atualizar estes Termos conforme o MegaClick evolua ou requisitos legais e operacionais mudem. A versão atualizada será publicada nesta página.",
        ],
      },
      {
        title: "18. Lei e disputas",
        paragraphs: [
          "Estes Termos estão sujeitos às leis obrigatórias e proteções ao consumidor aplicáveis. Quando possível, recomendamos entrar em contato primeiro com o MegaClick para tentar resolver disputas informalmente.",
        ],
      },
      {
        title: "19. Divisibilidade",
        paragraphs: [
          "Se alguma disposição for considerada inválida, ela será limitada ou removida na medida necessária e as demais continuarão válidas.",
        ],
      },
      {
        title: "20. Acordo integral",
        paragraphs: [
          "Estes Termos, juntamente com a Política de Privacidade, Política de Cookies e termos específicos, constituem o acordo aplicável ao uso do MegaClick, respeitados os direitos legais obrigatórios.",
        ],
      },
    ],
  },

  ru: {
    languageName: "Русский",
    title: "Условия использования",
    subtitle: "Условия и правила использования MegaClick.",
    lastUpdated: "Август 2026",
    intro:
      "Настоящие Условия регулируют доступ к MegaClick и его использование, включая веб-сайт, интерактивные игры, демонстрации, инструменты ИИ, IVR и связанные функции. Используя MegaClick, вы соглашаетесь с настоящими Условиями.",
    importantTitle: "Важная информация",
    importantText:
      "MegaClick находится в стадии разработки. Функции, цены, доступность, страны, языки, ограничения и технические требования могут изменяться, ограничиваться или прекращаться.",
    contactTitle: "Контакты",
    contactText:
      "По вопросам настоящих Условий обращайтесь по адресу megaclick.quiz@gmail.com.",
    privacy: "Политика конфиденциальности",
    cookies: "Политика файлов cookie",
    home: "Вернуться в MegaClick",
    language: "Язык",
    sections: [
      {
        title: "1. Принятие условий",
        paragraphs: [
          "Получая доступ к MegaClick, регистрируясь или используя сервис иным образом, вы подтверждаете, что прочитали, поняли и приняли настоящие Условия и упомянутые в них политики.",
        ],
      },
      {
        title: "2. Право на использование",
        paragraphs: [
          "Использовать MegaClick можно только там и тогда, где это разрешено применимым законодательством и где сервис доступен. Для отдельных функций могут действовать дополнительные требования.",
        ],
      },
      {
        title: "3. Сервис MegaClick",
        paragraphs: [
          "MegaClick предоставляет инструменты для создания, распространения и участия в интерактивных играх и мероприятиях. В зависимости от версии могут быть доступны ИИ, QR-коды, браузерное участие, мультимедиа, несколько языков и телефонные или IVR-функции.",
          "Доступность функций может зависеть от страны, региона, устройства, браузера, языка, инфраструктуры и других условий.",
        ],
      },
      {
        title: "4. Отсутствие гарантии доступности",
        paragraphs: [
          "MegaClick является развивающимся сервисом. Мы не гарантируем постоянную доступность сервиса или конкретной функции, демонстрации, телефонного номера, языка или региона.",
          "Мы можем изменять, ограничивать, приостанавливать или прекращать работу частей сервиса, когда это разумно необходимо.",
        ],
        bullets: [
          "Доступность может отличаться по странам.",
          "Некоторые функции могут быть платными.",
          "Могут действовать ограничения использования.",
          "IVR может зависеть от сторонних операторов.",
          "Контент ИИ может содержать ошибки.",
          "Демонстрации могут отличаться от финального продукта.",
        ],
      },
      {
        title: "5. Учетные записи",
        paragraphs: [
          "При наличии учетной записи вы обязаны предоставлять достоверные данные и защищать учетные данные. Запрещено выдавать себя за другого человека или получать несанкционированный доступ.",
        ],
      },
      {
        title: "6. Пользовательский контент",
        paragraphs: [
          "Вы несете ответственность за вопросы, ответы, изображения, видео, документы и другой контент, который предоставляете. Вы должны иметь необходимые права на его использование.",
          "Запрещено загружать незаконный, мошеннический, оскорбительный контент или контент, нарушающий права других лиц.",
        ],
      },
      {
        title: "7. Контент, созданный ИИ",
        paragraphs: [
          "Функции ИИ могут создавать вопросы, ответы, объяснения, изображения и другой контент. Такой результат является вспомогательным инструментом и должен проверяться пользователем.",
          "MegaClick не гарантирует точность, полноту, оригинальность или пригодность контента, созданного ИИ.",
        ],
      },
      {
        title: "8. Интеллектуальная собственность",
        paragraphs: [
          "Сайт, программное обеспечение, дизайн, брендинг, логотипы, интерфейсы и оригинальные материалы MegaClick принадлежат MegaClick или соответствующим лицензиарам, если не указано иное.",
          "Несанкционированное копирование, изменение, распространение, продажа или обратная разработка запрещены в пределах, допускаемых законом.",
        ],
      },
      {
        title: "9. Запрещенное использование",
        paragraphs: [
          "Запрещено использовать MegaClick для нарушения закона или прав третьих лиц, обхода безопасности, нарушения работы сервиса, внедрения вредоносного кода или получения несанкционированного доступа.",
        ],
      },
      {
        title: "10. Оплата и цены",
        paragraphs: [
          "Некоторые функции могут быть бесплатными, а другие могут требовать оплаты. Цены, планы, ограничения и функции могут изменяться. При покупке применяются условия, показанные во время покупки, с учетом обязательных прав по закону.",
        ],
      },
      {
        title: "11. Сторонние сервисы",
        paragraphs: [
          "MegaClick может использовать сторонних поставщиков для хостинга, аналитики, электронной почты, телекоммуникаций, ИИ, аутентификации, платежей и инфраструктуры.",
        ],
      },
      {
        title: "12. Конфиденциальность и cookies",
        paragraphs: [
          "Сбор и использование персональных данных описаны в Политике конфиденциальности. Использование cookies описано в Политике файлов cookie.",
        ],
      },
      {
        title: "13. Отказ от гарантий",
        paragraphs: [
          "В максимально допустимой законом степени MegaClick предоставляется «как есть» и при наличии. Мы не гарантируем непрерывность, безопасность, отсутствие ошибок или постоянную точность.",
        ],
      },
      {
        title: "14. Ограничение ответственности",
        paragraphs: [
          "В максимально допустимой законом степени MegaClick и его операторы не несут ответственности за косвенные, случайные, специальные или последующие убытки, связанные с использованием сервиса.",
        ],
      },
      {
        title: "15. Возмещение",
        paragraphs: [
          "В пределах, разрешенных законом, вы несете ответственность за требования и разумные расходы, возникающие из незаконного использования MegaClick, нарушения настоящих Условий или предоставленного вами контента.",
        ],
      },
      {
        title: "16. Приостановление и прекращение",
        paragraphs: [
          "MegaClick может ограничить или приостановить доступ для защиты сервиса, пользователей, безопасности или соблюдения закона. Вы можете прекратить использование в любое время.",
        ],
      },
      {
        title: "17. Изменения",
        paragraphs: [
          "Мы можем обновлять настоящие Условия по мере развития MegaClick или изменения юридических и операционных требований. Обновленная версия будет опубликована на этой странице.",
        ],
      },
      {
        title: "18. Закон и споры",
        paragraphs: [
          "Настоящие Условия действуют с учетом обязательных законов и прав потребителей, применимых к вам. По возможности сначала обратитесь к MegaClick для попытки решить спор неформально.",
        ],
      },
      {
        title: "19. Делимость",
        paragraphs: [
          "Если какое-либо положение будет признано недействительным, оно будет ограничено или удалено в необходимой степени, а остальные положения сохранят силу.",
        ],
      },
      {
        title: "20. Полное соглашение",
        paragraphs: [
          "Настоящие Условия вместе с Политикой конфиденциальности, Политикой файлов cookie и дополнительными условиями конкретных сервисов регулируют использование MegaClick с учетом обязательных прав по закону.",
        ],
      },
    ],
  },

  ar: {
    languageName: "العربية",
    title: "شروط الاستخدام",
    subtitle: "الشروط والأحكام الخاصة باستخدام MegaClick.",
    lastUpdated: "أغسطس 2026",
    intro:
      "تنظم شروط الاستخدام هذه وصولك إلى MegaClick واستخدامه، بما في ذلك الموقع والألعاب التفاعلية والعروض التجريبية وأدوات الذكاء الاصطناعي وخدمات IVR والميزات ذات الصلة. باستخدام MegaClick، فإنك توافق على هذه الشروط.",
    importantTitle: "معلومات مهمة",
    importantText:
      "لا تزال MegaClick قيد التطوير. قد تتغير الميزات والأسعار والتوافر والدول واللغات والحدود والمتطلبات التقنية أو يتم تقييدها أو إيقافها.",
    contactTitle: "اتصل بنا",
    contactText:
      "للاستفسارات المتعلقة بهذه الشروط، تواصل مع MegaClick عبر megaclick.quiz@gmail.com.",
    privacy: "سياسة الخصوصية",
    cookies: "سياسة ملفات تعريف الارتباط",
    home: "العودة إلى MegaClick",
    language: "اللغة",
    sections: [
      {
        title: "1. قبول الشروط",
        paragraphs: [
          "عند الوصول إلى MegaClick أو التسجيل فيه أو استخدامه بأي طريقة، فإنك تؤكد أنك قرأت هذه الشروط وفهمتها ووافقت عليها وعلى السياسات المشار إليها فيها.",
        ],
      },
      {
        title: "2. الأهلية",
        paragraphs: [
          "يمكنك استخدام MegaClick فقط عندما يسمح القانون بذلك وعندما تكون الخدمة متاحة. قد تخضع بعض الميزات لمتطلبات إضافية تتعلق بالعمر أو الموقع أو التقنية أو الحساب.",
        ],
      },
      {
        title: "3. خدمة MegaClick",
        paragraphs: [
          "توفر MegaClick أدوات لإنشاء ومشاركة والمشاركة في تجارب وألعاب تفاعلية. وقد تشمل، حسب الإصدار، أدوات الذكاء الاصطناعي، ورموز QR، والمشاركة عبر المتصفح، والوسائط المتعددة، واللغات المتعددة، والمشاركة الهاتفية أو IVR.",
          "لا تتوفر جميع الميزات لجميع المستخدمين، وقد يعتمد التوفر على الدولة أو المنطقة أو الجهاز أو المتصفح أو اللغة أو البنية التحتية أو عوامل أخرى.",
        ],
      },
      {
        title: "4. عدم ضمان التوفر",
        paragraphs: [
          "MegaClick خدمة قيد التطوير. لا نضمن استمرار توفر الخدمة أو أي ميزة أو عرض تجريبي أو رقم هاتف أو لغة أو منطقة معينة.",
          "يجوز لنا تعديل أو تقييد أو تعليق أو إيقاف أجزاء من الخدمة عندما يكون ذلك ضروريًا بشكل معقول.",
        ],
        bullets: [
          "قد يختلف التوفر حسب الدولة.",
          "قد تتطلب بعض الميزات الدفع.",
          "قد تنطبق حدود استخدام.",
          "قد تعتمد خدمات IVR على جهات خارجية.",
          "قد يحتوي المحتوى الذي ينشئه الذكاء الاصطناعي على أخطاء.",
          "قد تختلف العروض التجريبية عن المنتج النهائي.",
        ],
      },
      {
        title: "5. الحسابات والمعلومات",
        paragraphs: [
          "عند توفر الحسابات، يجب تقديم معلومات دقيقة وحماية بيانات الدخول. يحظر انتحال شخصية شخص آخر أو الحصول على وصول غير مصرح به.",
        ],
      },
      {
        title: "6. محتوى المستخدم",
        paragraphs: [
          "أنت مسؤول عن الأسئلة والإجابات والصور ومقاطع الفيديو والمستندات وغيرها من المحتويات التي ترسلها. يجب أن تمتلك الحقوق اللازمة لاستخدامها.",
          "لا يجوز إرسال محتوى غير قانوني أو احتيالي أو تشهيري أو منتهك للخصوصية أو لحقوق الآخرين.",
        ],
      },
      {
        title: "7. المحتوى الناتج عن الذكاء الاصطناعي",
        paragraphs: [
          "قد تنشئ أدوات الذكاء الاصطناعي أسئلة وإجابات وشروحات وصورًا ومحتويات أخرى. هذه النتائج أدوات مساعدة ويجب مراجعتها.",
          "لا تضمن MegaClick دقة أو اكتمال أو أصالة أو ملاءمة المحتوى الناتج عن الذكاء الاصطناعي.",
        ],
      },
      {
        title: "8. الملكية الفكرية",
        paragraphs: [
          "الموقع والبرمجيات والتصميم والعلامات والشعارات والواجهات والمواد الأصلية الخاصة بـ MegaClick مملوكة لـ MegaClick أو المرخصين لها ما لم يذكر خلاف ذلك.",
          "يحظر النسخ أو التعديل أو التوزيع أو البيع أو الهندسة العكسية غير المصرح بها ضمن الحدود التي يسمح بها القانون.",
        ],
      },
      {
        title: "9. الاستخدام المحظور",
        paragraphs: [
          "يحظر استخدام MegaClick لانتهاك القانون أو حقوق الآخرين أو تجاوز أنظمة الأمان أو تعطيل الخدمة أو إدخال برمجيات ضارة أو الوصول غير المصرح به.",
        ],
      },
      {
        title: "10. المدفوعات والأسعار",
        paragraphs: [
          "قد تكون بعض الميزات مجانية بينما تتطلب ميزات أخرى الدفع. قد تتغير الأسعار والخطط والحدود والميزات. عند الشراء، تنطبق الشروط والأسعار المعروضة وقت الشراء مع مراعاة الحقوق القانونية الإلزامية.",
        ],
      },
      {
        title: "11. خدمات الجهات الخارجية",
        paragraphs: [
          "قد تستخدم MegaClick مزودي خدمات خارجيين للاستضافة والتحليلات والبريد والاتصالات ومعالجة الذكاء الاصطناعي والمصادقة والمدفوعات والبنية التحتية.",
        ],
      },
      {
        title: "12. الخصوصية وملفات الارتباط",
        paragraphs: [
          "يتم توضيح جمع واستخدام البيانات الشخصية في سياسة الخصوصية. ويتم توضيح استخدام ملفات تعريف الارتباط في سياسة ملفات تعريف الارتباط.",
        ],
      },
      {
        title: "13. إخلاء المسؤولية",
        paragraphs: [
          "إلى أقصى حد يسمح به القانون، يتم تقديم MegaClick كما هو وحسب التوفر. لا نضمن الاستمرارية أو الأمان أو خلو الخدمة من الأخطاء أو التوفر في موقع معين.",
        ],
      },
      {
        title: "14. تحديد المسؤولية",
        paragraphs: [
          "إلى أقصى حد يسمح به القانون، لا تتحمل MegaClick ومشغلوها المسؤولية عن الأضرار غير المباشرة أو العرضية أو الخاصة أو التبعية المتعلقة باستخدام الخدمة.",
        ],
      },
      {
        title: "15. التعويض",
        paragraphs: [
          "بالقدر الذي يسمح به القانون، تتحمل مسؤولية المطالبات والنفقات الناتجة عن استخدامك غير القانوني لـ MegaClick أو مخالفتك لهذه الشروط أو المحتوى الذي ترسله.",
        ],
      },
      {
        title: "16. التعليق والإنهاء",
        paragraphs: [
          "يجوز لـ MegaClick تقييد أو تعليق الوصول لحماية الخدمة والمستخدمين والأمان والامتثال القانوني. يمكنك التوقف عن استخدام الخدمة في أي وقت.",
        ],
      },
      {
        title: "17. التغييرات",
        paragraphs: [
          "قد نحدث هذه الشروط مع تطور MegaClick أو تغير المتطلبات القانونية والتشغيلية. سيتم نشر النسخة المحدثة على هذه الصفحة.",
        ],
      },
      {
        title: "18. القانون والنزاعات",
        paragraphs: [
          "تخضع هذه الشروط للقوانين الإلزامية وحقوق المستهلك المطبقة عليك. عند الإمكان، يرجى التواصل أولًا مع MegaClick لمحاولة حل النزاع وديًا.",
        ],
      },
      {
        title: "19. قابلية الفصل",
        paragraphs: [
          "إذا اعتُبر أي بند غير قانوني أو غير قابل للتنفيذ، فسيتم تقييده أو حذفه بالقدر اللازم، وتبقى بقية البنود سارية.",
        ],
      },
      {
        title: "20. الاتفاق الكامل",
        paragraphs: [
          "تشكل هذه الشروط، إلى جانب سياسة الخصوصية وسياسة ملفات تعريف الارتباط وأي شروط إضافية خاصة بالخدمات، الاتفاق المطبق على استخدام MegaClick، مع مراعاة الحقوق القانونية الإلزامية.",
        ],
      },
    ],
  },

  zh: {
    languageName: "中文",
    title: "服务条款",
    subtitle: "MegaClick 的使用条款和条件。",
    lastUpdated: "2026年8月",
    intro:
      "本服务条款适用于您访问和使用 MegaClick，包括网站、互动游戏、演示、人工智能工具、IVR 服务及相关功能。使用 MegaClick 即表示您同意本条款。",
    importantTitle: "重要信息",
    importantText:
      "MegaClick 仍在开发中。功能、价格、可用性、支持国家、语言、限制和技术要求可能发生变化、受到限制或停止提供。",
    contactTitle: "联系我们",
    contactText: "如对本条款有疑问，请通过 megaclick.quiz@gmail.com 联系 MegaClick。",
    privacy: "隐私政策",
    cookies: "Cookie 政策",
    home: "返回 MegaClick",
    language: "语言",
    sections: [
      {
        title: "1. 接受条款",
        paragraphs: [
          "访问、浏览、注册或以其他方式使用 MegaClick，即表示您确认已经阅读、理解并同意本服务条款及其中引用的政策。",
        ],
      },
      {
        title: "2. 使用资格",
        paragraphs: [
          "您只能在适用法律允许且服务可用的情况下使用 MegaClick。某些功能可能有额外的年龄、地区、技术或账户要求。",
        ],
      },
      {
        title: "3. MegaClick 服务",
        paragraphs: [
          "MegaClick 提供创建、分享和参与互动体验及游戏的工具。根据当前版本，可能包括 AI、二维码、浏览器参与、多媒体、多语言以及电话或 IVR 功能。",
          "并非所有功能都对所有用户开放。可用性可能取决于国家、地区、设备、浏览器、语言、基础设施或其他条件。",
        ],
      },
      {
        title: "4. 不保证持续可用",
        paragraphs: [
          "MegaClick 是持续开发中的服务。我们不保证服务、特定功能、演示、电话号码、语言或地区始终可用。",
          "在合理必要的情况下，我们可能修改、限制、暂停或停止部分服务。",
        ],
        bullets: [
          "可用性可能因国家而异。",
          "某些功能可能需要付费。",
          "某些功能可能存在使用限制。",
          "IVR 可能依赖第三方通信服务。",
          "AI 生成内容可能包含错误。",
          "演示内容可能与最终产品不同。",
        ],
      },
      {
        title: "5. 账户和信息",
        paragraphs: [
          "如果提供账户功能，您应提供准确的信息并保护账户凭据。不得冒充他人或未经授权访问其他账户或系统。",
        ],
      },
      {
        title: "6. 用户内容",
        paragraphs: [
          "您对通过 MegaClick 提交的问题、答案、图片、视频、文件和其他内容负责，并应拥有必要的使用权。",
          "不得上传违法、欺诈、诽谤、侵犯隐私或侵犯他人权利的内容。",
        ],
      },
      {
        title: "7. AI 生成内容",
        paragraphs: [
          "MegaClick 的 AI 功能可能生成问题、答案、解释、图片或其他内容。AI 输出属于辅助工具，使用前应进行检查。",
          "MegaClick 不保证 AI 内容的准确性、完整性、原创性或适用性。",
        ],
      },
      {
        title: "8. 知识产权",
        paragraphs: [
          "除非另有说明，MegaClick 的网站、软件、设计、品牌、标志、界面和原创平台材料归 MegaClick 或其许可方所有。",
          "除法律明确允许或获得 MegaClick 授权外，不得复制、修改、分发、出售或进行反向工程。",
        ],
      },
      {
        title: "9. 禁止使用",
        paragraphs: [
          "不得利用 MegaClick 违法、侵犯他人权利、绕过安全措施、干扰服务、上传恶意代码或获取未经授权的信息。",
        ],
      },
      {
        title: "10. 付款和价格",
        paragraphs: [
          "部分功能可能免费，其他功能可能收费。价格、方案、限制和功能可能发生变化。购买时显示的价格和条件适用，但不得排除适用法律赋予的强制性权利。",
        ],
      },
      {
        title: "11. 第三方服务",
        paragraphs: [
          "MegaClick 可能使用第三方提供的托管、分析、邮件、通信、AI、身份验证、支付和基础设施服务。",
        ],
      },
      {
        title: "12. 隐私和 Cookie",
        paragraphs: [
          "个人信息的收集和使用方式在隐私政策中说明。Cookie 和类似技术的使用方式在 Cookie 政策中说明。",
        ],
      },
      {
        title: "13. 免责声明",
        paragraphs: [
          "在法律允许的最大范围内，MegaClick 按现状及可用情况提供。我们不保证服务持续、无错误、安全或在特定地区可用。",
        ],
      },
      {
        title: "14. 责任限制",
        paragraphs: [
          "在法律允许的最大范围内，MegaClick 及其运营方不对因使用服务产生的间接、偶然、特殊或后果性损失承担责任。",
        ],
      },
      {
        title: "15. 赔偿",
        paragraphs: [
          "在法律允许的范围内，对于因您违法使用 MegaClick、违反本条款或提交侵权内容而产生的索赔和合理费用，您应承担相应责任。",
        ],
      },
      {
        title: "16. 暂停和终止",
        paragraphs: [
          "为了保护服务、用户、安全或遵守法律，MegaClick 可以限制或暂停访问。您可以随时停止使用服务。",
        ],
      },
      {
        title: "17. 条款变更",
        paragraphs: [
          "随着 MegaClick 的发展或法律、运营要求的变化，我们可能更新本条款。更新版本将发布在本页面。",
        ],
      },
      {
        title: "18. 法律和争议",
        paragraphs: [
          "本条款受适用于您的强制性法律和消费者保护规则约束。在法律允许的情况下，争议应首先提交 MegaClick，以便尝试友好解决。",
        ],
      },
      {
        title: "19. 可分割性",
        paragraphs: [
          "如果任何条款被认定为无效或不可执行，该条款将在必要范围内限制或删除，其余条款继续有效。",
        ],
      },
      {
        title: "20. 完整协议",
        paragraphs: [
          "本条款与隐私政策、Cookie 政策以及适用于特定服务的其他条款共同构成您使用 MegaClick 的适用协议，但以法律规定的强制性权利为准。",
        ],
      },
    ],
  },

  ja: {
    languageName: "日本語",
    title: "利用規約",
    subtitle: "MegaClick の利用に適用される規約です。",
    lastUpdated: "2026年8月",
    intro:
      "本利用規約は、MegaClick のウェブサイト、インタラクティブゲーム、デモ、AI ツール、IVR サービスその他関連機能へのアクセスおよび利用を規定します。MegaClick を利用することで、本規約に同意したものとみなされます。",
    importantTitle: "重要なお知らせ",
    importantText:
      "MegaClick は現在開発中です。機能、価格、提供地域、対応言語、利用制限および技術要件は変更、制限または終了される場合があります。",
    contactTitle: "お問い合わせ",
    contactText:
      "本規約についてのお問い合わせは megaclick.quiz@gmail.com までご連絡ください。",
    privacy: "プライバシーポリシー",
    cookies: "Cookie ポリシー",
    home: "MegaClick に戻る",
    language: "言語",
    sections: [
      {
        title: "1. 本規約への同意",
        paragraphs: [
          "MegaClick にアクセス、登録、情報送信またはその他の方法で利用することにより、本規約および参照されるポリシーを読み、理解し、同意したことを確認するものとします。",
        ],
      },
      {
        title: "2. 利用資格",
        paragraphs: [
          "MegaClick は、適用法で認められ、かつサービスが提供されている場合にのみ利用できます。一部機能には年齢、地域、技術またはアカウントに関する追加条件が適用される場合があります。",
        ],
      },
      {
        title: "3. MegaClick のサービス",
        paragraphs: [
          "MegaClick はインタラクティブな体験やゲームの作成、共有、参加のためのツールを提供します。バージョンによっては AI、QR コード、ブラウザ参加、マルチメディア、多言語、電話または IVR 機能が含まれる場合があります。",
          "すべての機能がすべての利用者に提供されるとは限りません。提供状況は国、地域、端末、ブラウザ、言語、インフラその他の条件によって異なる場合があります。",
        ],
      },
      {
        title: "4. 利用可能性の保証なし",
        paragraphs: [
          "MegaClick は開発中のサービスです。サービス、特定の機能、デモ、電話番号、言語または地域が常に利用可能であることを保証しません。",
          "合理的に必要な場合、サービスの全部または一部を変更、制限、一時停止または終了する場合があります。",
        ],
        bullets: [
          "利用可能性は国によって異なる場合があります。",
          "一部機能は有料となる場合があります。",
          "利用制限が設定される場合があります。",
          "IVR は第三者の通信サービスに依存する場合があります。",
          "AI が生成するコンテンツには誤りが含まれる場合があります。",
          "デモは最終製品と異なる場合があります。",
        ],
      },
      {
        title: "5. アカウントと情報",
        paragraphs: [
          "アカウント機能が提供される場合、正確な情報を提供し、認証情報を安全に管理する必要があります。他人になりすましたり、不正アクセスを試みたりしてはいけません。",
        ],
      },
      {
        title: "6. ユーザーコンテンツ",
        paragraphs: [
          "MegaClick に送信する質問、回答、画像、動画、文書その他のコンテンツについて、利用者が責任を負います。アップロードする権利を保有している必要があります。",
          "違法、詐欺的、名誉毀損的、プライバシー侵害または第三者の権利を侵害するコンテンツは禁止されています。",
        ],
      },
      {
        title: "7. AI 生成コンテンツ",
        paragraphs: [
          "AI 機能は質問、回答、説明、画像その他のコンテンツを生成する場合があります。生成結果は補助ツールであり、利用前に確認してください。",
          "MegaClick は AI 生成コンテンツの正確性、完全性、独自性または適合性を保証しません。",
        ],
      },
      {
        title: "8. 知的財産",
        paragraphs: [
          "別途記載がない限り、MegaClick のウェブサイト、ソフトウェア、デザイン、ブランド、ロゴ、インターフェースおよびオリジナル素材は MegaClick またはそのライセンサーに帰属します。",
          "法律で認められる場合または MegaClick が許可した場合を除き、無断でのコピー、変更、配布、販売、リバースエンジニアリングは禁止されます。",
        ],
      },
      {
        title: "9. 禁止事項",
        paragraphs: [
          "法律や第三者の権利を侵害すること、セキュリティを回避すること、サービスを妨害すること、悪意あるコードを導入すること、不正アクセスを行うことは禁止されています。",
        ],
      },
      {
        title: "10. 支払いと価格",
        paragraphs: [
          "一部機能は無料で、その他の機能は有料となる場合があります。価格、プラン、制限および機能は変更される場合があります。購入時に表示された条件が、適用される法律上の強制的な権利を損なわない範囲で適用されます。",
        ],
      },
      {
        title: "11. 第三者サービス",
        paragraphs: [
          "MegaClick はホスティング、分析、メール、通信、AI、認証、決済その他のインフラについて第三者サービスを利用する場合があります。",
        ],
      },
      {
        title: "12. プライバシーと Cookie",
        paragraphs: [
          "個人情報の収集および利用についてはプライバシーポリシーに記載されています。Cookie の利用については Cookie ポリシーに記載されています。",
        ],
      },
      {
        title: "13. 免責事項",
        paragraphs: [
          "法律で認められる最大限の範囲で、MegaClick は現状有姿かつ提供可能な範囲で提供されます。継続性、完全性、正確性または特定地域での利用可能性を保証しません。",
        ],
      },
      {
        title: "14. 責任制限",
        paragraphs: [
          "法律で認められる最大限の範囲で、MegaClick およびその運営者は、サービス利用に関連する間接的、偶発的、特別または結果的損害について責任を負いません。",
        ],
      },
      {
        title: "15. 補償",
        paragraphs: [
          "法律で認められる範囲で、違法な利用、本規約違反または利用者が提供した侵害コンテンツから生じる請求や合理的費用について利用者が責任を負います。",
        ],
      },
      {
        title: "16. 停止および終了",
        paragraphs: [
          "サービス、利用者、安全性または法令遵守を守るため合理的に必要な場合、MegaClick はアクセスを制限または停止できます。利用者はいつでも利用を終了できます。",
        ],
      },
      {
        title: "17. 本規約の変更",
        paragraphs: [
          "MegaClick の発展や法的・運用上の要件の変更に伴い、本規約を更新する場合があります。更新版は本ページに掲載されます。",
        ],
      },
      {
        title: "18. 法律と紛争",
        paragraphs: [
          "本規約は、利用者に適用される強行法規および消費者保護規定に従います。可能な場合、紛争についてはまず MegaClick に連絡し、友好的な解決を試みるものとします。",
        ],
      },
      {
        title: "19. 分離可能性",
        paragraphs: [
          "いずれかの条項が無効または執行不能と判断された場合、必要最小限の範囲で制限または削除され、その他の条項は引き続き有効です。",
        ],
      },
      {
        title: "20. 完全合意",
        paragraphs: [
          "本規約、プライバシーポリシー、Cookie ポリシーおよび特定サービスに適用される追加条件が、適用される法律上の強制的な権利を除き、MegaClick の利用に関する合意を構成します。",
        ],
      },
    ],
  },

  ko: {
    languageName: "한국어",
    title: "서비스 이용약관",
    subtitle: "MegaClick 이용에 적용되는 약관입니다.",
    lastUpdated: "2026년 8월",
    intro:
      "본 약관은 웹사이트, 인터랙티브 게임, 데모, AI 도구, IVR 서비스 및 관련 기능을 포함한 MegaClick의 접근과 이용을 규정합니다. MegaClick을 이용하면 본 약관에 동의한 것으로 봅니다.",
    importantTitle: "중요 안내",
    importantText:
      "MegaClick은 현재 개발 중입니다. 기능, 가격, 이용 가능 지역, 지원 언어, 제한 및 기술 요구사항은 변경되거나 제한 또는 종료될 수 있습니다.",
    contactTitle: "문의",
    contactText:
      "본 약관에 관한 문의는 megaclick.quiz@gmail.com으로 보내주시기 바랍니다.",
    privacy: "개인정보처리방침",
    cookies: "쿠키 정책",
    home: "MegaClick으로 돌아가기",
    language: "언어",
    sections: [
      {
        title: "1. 약관 동의",
        paragraphs: [
          "MegaClick에 접속하거나 가입하거나 기타 방법으로 이용함으로써 귀하는 본 약관 및 본 약관에서 참조하는 정책을 읽고 이해했으며 동의했음을 확인합니다.",
        ],
      },
      {
        title: "2. 이용 자격",
        paragraphs: [
          "적용 법률에서 허용되고 서비스가 제공되는 경우에만 MegaClick을 이용할 수 있습니다. 일부 기능에는 연령, 지역, 기술 또는 계정과 관련된 추가 요건이 적용될 수 있습니다.",
        ],
      },
      {
        title: "3. MegaClick 서비스",
        paragraphs: [
          "MegaClick은 인터랙티브 경험과 게임을 만들고 공유하고 참여할 수 있는 도구를 제공합니다. 버전에 따라 AI, QR 코드, 브라우저 참여, 멀티미디어, 다국어 및 전화 또는 IVR 기능이 포함될 수 있습니다.",
          "모든 기능이 모든 사용자에게 제공되는 것은 아닙니다. 이용 가능 여부는 국가, 지역, 기기, 브라우저, 언어, 인프라 및 기타 조건에 따라 달라질 수 있습니다.",
        ],
      },
      {
        title: "4. 이용 가능성 보장 없음",
        paragraphs: [
          "MegaClick은 계속 개발되는 서비스입니다. 서비스 또는 특정 기능, 데모, 전화번호, 언어 및 지역이 항상 이용 가능하다는 것을 보장하지 않습니다.",
          "합리적으로 필요한 경우 서비스의 일부를 변경, 제한, 중단 또는 종료할 수 있습니다.",
        ],
        bullets: [
          "이용 가능 여부는 국가에 따라 달라질 수 있습니다.",
          "일부 기능은 유료일 수 있습니다.",
          "이용 제한이 적용될 수 있습니다.",
          "IVR은 제3자 통신 서비스에 의존할 수 있습니다.",
          "AI 생성 콘텐츠에는 오류가 있을 수 있습니다.",
          "데모는 최종 제품과 다를 수 있습니다.",
        ],
      },
      {
        title: "5. 계정 및 정보",
        paragraphs: [
          "계정 기능이 제공되는 경우 정확한 정보를 제공하고 인증 정보를 안전하게 보호해야 합니다. 타인을 사칭하거나 무단 접근을 시도해서는 안 됩니다.",
        ],
      },
      {
        title: "6. 사용자 콘텐츠",
        paragraphs: [
          "MegaClick을 통해 제출하는 질문, 답변, 이미지, 동영상, 문서 및 기타 콘텐츠에 대한 책임은 사용자에게 있습니다. 업로드에 필요한 권리를 보유해야 합니다.",
          "불법, 사기, 명예훼손, 개인정보 침해 또는 제3자의 권리를 침해하는 콘텐츠를 제출해서는 안 됩니다.",
        ],
      },
      {
        title: "7. AI 생성 콘텐츠",
        paragraphs: [
          "AI 기능은 질문, 답변, 설명, 이미지 및 기타 콘텐츠를 생성할 수 있습니다. 결과는 보조 도구이며 사용 전에 검토해야 합니다.",
          "MegaClick은 AI 생성 콘텐츠의 정확성, 완전성, 독창성 또는 적합성을 보장하지 않습니다.",
        ],
      },
      {
        title: "8. 지식재산권",
        paragraphs: [
          "별도로 명시되지 않는 한 MegaClick의 웹사이트, 소프트웨어, 디자인, 브랜드, 로고, 인터페이스 및 원본 자료는 MegaClick 또는 라이선스 제공자에게 귀속됩니다.",
          "법률상 허용되거나 MegaClick이 승인한 경우를 제외하고 무단 복제, 수정, 배포, 판매 및 역공학은 금지됩니다.",
        ],
      },
      {
        title: "9. 금지된 이용",
        paragraphs: [
          "법률 또는 타인의 권리를 침해하거나 보안 장치를 우회하거나 서비스를 방해하거나 악성 코드를 삽입하거나 무단 정보를 취득하기 위해 MegaClick을 이용해서는 안 됩니다.",
        ],
      },
      {
        title: "10. 결제 및 가격",
        paragraphs: [
          "일부 기능은 무료이고 다른 기능은 유료일 수 있습니다. 가격, 요금제, 제한 및 기능은 변경될 수 있습니다. 구매 시 표시된 조건이 적용되며 법률상 강행되는 권리는 제한되지 않습니다.",
        ],
      },
      {
        title: "11. 제3자 서비스",
        paragraphs: [
          "MegaClick은 호스팅, 분석, 이메일, 통신, AI, 인증, 결제 및 인프라를 위해 제3자 서비스를 사용할 수 있습니다.",
        ],
      },
      {
        title: "12. 개인정보 및 쿠키",
        paragraphs: [
          "개인정보 수집 및 이용은 개인정보처리방침에 설명되어 있습니다. 쿠키 사용은 쿠키 정책에 설명되어 있습니다.",
        ],
      },
      {
        title: "13. 보증의 부인",
        paragraphs: [
          "법률이 허용하는 최대 범위에서 MegaClick은 현재 상태 및 이용 가능한 범위로 제공됩니다. 지속성, 보안, 오류 없음 또는 특정 지역의 이용 가능성을 보장하지 않습니다.",
        ],
      },
      {
        title: "14. 책임 제한",
        paragraphs: [
          "법률이 허용하는 최대 범위에서 MegaClick과 운영자는 서비스 이용으로 인한 간접적, 우발적, 특별 또는 결과적 손해에 대해 책임을 지지 않습니다.",
        ],
      },
      {
        title: "15. 면책",
        paragraphs: [
          "법률이 허용하는 범위에서 불법적인 MegaClick 이용, 본 약관 위반 또는 사용자가 제출한 콘텐츠로 인해 발생하는 청구와 합리적인 비용에 대한 책임은 사용자에게 있습니다.",
        ],
      },
      {
        title: "16. 중단 및 종료",
        paragraphs: [
          "서비스, 사용자, 보안 또는 법률 준수를 보호하기 위해 필요한 경우 MegaClick은 접근을 제한하거나 중단할 수 있습니다. 사용자는 언제든 이용을 중단할 수 있습니다.",
        ],
      },
      {
        title: "17. 약관 변경",
        paragraphs: [
          "MegaClick의 발전 또는 법적·운영적 요구사항의 변경에 따라 본 약관을 업데이트할 수 있습니다. 업데이트된 버전은 이 페이지에 게시됩니다.",
        ],
      },
      {
        title: "18. 법률 및 분쟁",
        paragraphs: [
          "본 약관은 사용자에게 적용되는 강행법규와 소비자 보호 규정을 따릅니다. 가능한 경우 분쟁은 먼저 MegaClick에 문의하여 원만한 해결을 시도해야 합니다.",
        ],
      },
      {
        title: "19. 분리 가능성",
        paragraphs: [
          "어떤 조항이 무효 또는 집행 불가능하다고 판단되면 필요한 범위에서 제한 또는 삭제되고 나머지 조항은 계속 적용됩니다.",
        ],
      },
      {
        title: "20. 완전한 합의",
        paragraphs: [
          "본 약관과 개인정보처리방침, 쿠키 정책 및 특정 서비스에 적용되는 추가 조건은 법률상 강행되는 권리를 제외하고 MegaClick 이용에 적용되는 합의를 구성합니다.",
        ],
      },
    ],
  },

  nl: {
    languageName: "Nederlands",
    title: "Servicevoorwaarden",
    subtitle: "Voorwaarden voor het gebruik van MegaClick.",
    lastUpdated: "Augustus 2026",
    intro:
      "Deze Servicevoorwaarden regelen uw toegang tot en gebruik van MegaClick, waaronder de website, interactieve spellen, demo's, AI-tools, IVR-diensten en gerelateerde functies. Door MegaClick te gebruiken, gaat u akkoord met deze voorwaarden.",
    importantTitle: "Belangrijke informatie",
    importantText:
      "MegaClick is in ontwikkeling. Functies, prijzen, beschikbaarheid, landen, talen, limieten en technische vereisten kunnen wijzigen, worden beperkt of worden beëindigd.",
    contactTitle: "Contact",
    contactText:
      "Voor vragen over deze voorwaarden kunt u contact opnemen via megaclick.quiz@gmail.com.",
    privacy: "Privacybeleid",
    cookies: "Cookiebeleid",
    home: "Terug naar MegaClick",
    language: "Taal",
    sections: [
      {
        title: "1. Aanvaarding",
        paragraphs: [
          "Door MegaClick te bezoeken, te registreren of anderszins te gebruiken, bevestigt u dat u deze voorwaarden en de daarin genoemde beleidsregels hebt gelezen, begrepen en aanvaard.",
        ],
      },
      {
        title: "2. Geschiktheid",
        paragraphs: [
          "U mag MegaClick alleen gebruiken wanneer dit volgens toepasselijk recht is toegestaan en de dienst beschikbaar is. Voor bepaalde functies kunnen aanvullende leeftijds-, locatie-, technische of accountvereisten gelden.",
        ],
      },
      {
        title: "3. De MegaClick-dienst",
        paragraphs: [
          "MegaClick biedt hulpmiddelen voor het maken, delen en deelnemen aan interactieve ervaringen en spellen. Afhankelijk van de versie kunnen AI, QR-codes, browserdeelname, multimedia, meerdere talen en telefonische of IVR-deelname beschikbaar zijn.",
          "Niet elke functie is voor iedere gebruiker beschikbaar. Beschikbaarheid kan afhangen van land, regio, apparaat, browser, taal, infrastructuur en andere voorwaarden.",
        ],
      },
      {
        title: "4. Geen garantie op beschikbaarheid",
        paragraphs: [
          "MegaClick is een dienst in ontwikkeling. Wij garanderen niet dat de dienst of een specifieke functie, demo, telefoonnummer, taal of regio altijd beschikbaar blijft.",
          "Wij kunnen onderdelen van de dienst wijzigen, beperken, opschorten of beëindigen wanneer dat redelijkerwijs nodig is.",
        ],
        bullets: [
          "Beschikbaarheid kan per land verschillen.",
          "Sommige functies kunnen betaald zijn.",
          "Er kunnen gebruikslimieten gelden.",
          "IVR kan afhankelijk zijn van derden.",
          "AI-inhoud kan fouten bevatten.",
          "Demo's kunnen verschillen van het uiteindelijke product.",
        ],
      },
      {
        title: "5. Accounts en informatie",
        paragraphs: [
          "Wanneer accounts beschikbaar zijn, moet u correcte informatie verstrekken en uw inloggegevens beschermen. U mag zich niet voordoen als iemand anders of ongeautoriseerde toegang verkrijgen.",
        ],
      },
      {
        title: "6. Gebruikersinhoud",
        paragraphs: [
          "U bent verantwoordelijk voor vragen, antwoorden, afbeeldingen, video's, documenten en andere inhoud die u indient. U moet over de benodigde rechten beschikken.",
          "Het uploaden van illegale, frauduleuze, lasterlijke of privacy- of rechteninbreukmakende inhoud is niet toegestaan.",
        ],
      },
      {
        title: "7. Door AI gegenereerde inhoud",
        paragraphs: [
          "AI-functies kunnen vragen, antwoorden, uitleg, afbeeldingen en andere inhoud genereren. Deze resultaten zijn hulpmiddelen en moeten worden gecontroleerd.",
          "MegaClick garandeert niet dat AI-inhoud correct, volledig, origineel of geschikt is.",
        ],
      },
      {
        title: "8. Intellectueel eigendom",
        paragraphs: [
          "De website, software, het ontwerp, merken, logo's, interfaces en originele materialen van MegaClick zijn eigendom van MegaClick of haar licentiegevers, tenzij anders vermeld.",
          "Ongeautoriseerd kopiëren, wijzigen, verspreiden, verkopen of reverse engineering is verboden voor zover wettelijk toegestaan.",
        ],
      },
      {
        title: "9. Verboden gebruik",
        paragraphs: [
          "U mag MegaClick niet gebruiken om wetten of rechten van derden te schenden, beveiliging te omzeilen, de dienst te verstoren, schadelijke code te introduceren of ongeautoriseerde informatie te verkrijgen.",
        ],
      },
      {
        title: "10. Betalingen en prijzen",
        paragraphs: [
          "Sommige functies kunnen gratis zijn en andere betaald. Prijzen, plannen, limieten en functies kunnen wijzigen. Bij aankoop gelden de voorwaarden die op het moment van aankoop worden weergegeven, met inachtneming van dwingende wettelijke rechten.",
        ],
      },
      {
        title: "11. Diensten van derden",
        paragraphs: [
          "MegaClick kan derden gebruiken voor hosting, analytics, e-mail, telecommunicatie, AI, authenticatie, betalingen en infrastructuur.",
        ],
      },
      {
        title: "12. Privacy en cookies",
        paragraphs: [
          "De verzameling en het gebruik van persoonsgegevens worden beschreven in ons Privacybeleid. Het gebruik van cookies wordt beschreven in ons Cookiebeleid.",
        ],
      },
      {
        title: "13. Uitsluiting van garanties",
        paragraphs: [
          "Voor zover wettelijk toegestaan wordt MegaClick geleverd zoals het is en op basis van beschikbaarheid. Wij garanderen geen voortdurende beschikbaarheid, foutloosheid of specifieke regionale beschikbaarheid.",
        ],
      },
      {
        title: "14. Beperking van aansprakelijkheid",
        paragraphs: [
          "Voor zover wettelijk toegestaan is MegaClick niet aansprakelijk voor indirecte, incidentele, bijzondere of gevolgschade die verband houdt met het gebruik van de dienst.",
        ],
      },
      {
        title: "15. Schadeloosstelling",
        paragraphs: [
          "Voor zover wettelijk toegestaan bent u verantwoordelijk voor claims en redelijke kosten die voortkomen uit onrechtmatig gebruik, schending van deze voorwaarden of inhoud die u indient.",
        ],
      },
      {
        title: "16. Opschorting en beëindiging",
        paragraphs: [
          "MegaClick kan toegang beperken of opschorten wanneer dit nodig is om de dienst, gebruikers, veiligheid of wettelijke naleving te beschermen. U kunt het gebruik op elk moment stoppen.",
        ],
      },
      {
        title: "17. Wijzigingen",
        paragraphs: [
          "Wij kunnen deze voorwaarden bijwerken naarmate MegaClick zich ontwikkelt of juridische en operationele vereisten veranderen. De bijgewerkte versie wordt op deze pagina geplaatst.",
        ],
      },
      {
        title: "18. Recht en geschillen",
        paragraphs: [
          "Deze voorwaarden gelden onder voorbehoud van dwingend recht en consumentenbescherming die op u van toepassing zijn. Waar mogelijk dient u eerst contact op te nemen met MegaClick om een geschil informeel op te lossen.",
        ],
      },
      {
        title: "19. Scheidbaarheid",
        paragraphs: [
          "Als een bepaling ongeldig of onafdwingbaar wordt verklaard, wordt deze beperkt of verwijderd voor zover nodig en blijven de overige bepalingen van kracht.",
        ],
      },
      {
        title: "20. Volledige overeenkomst",
        paragraphs: [
          "Deze voorwaarden, het Privacybeleid, het Cookiebeleid en eventuele aanvullende voorwaarden vormen samen de overeenkomst die van toepassing is op het gebruik van MegaClick, behoudens dwingende wettelijke rechten.",
        ],
      },
    ],
  },

  pl: {
    languageName: "Polski",
    title: "Regulamin korzystania z usługi",
    subtitle: "Warunki korzystania z MegaClick.",
    lastUpdated: "Sierpień 2026",
    intro:
      "Niniejszy Regulamin określa zasady dostępu do MegaClick i korzystania z niego, w tym strony internetowej, gier interaktywnych, wersji demonstracyjnych, narzędzi AI, usług IVR i powiązanych funkcji. Korzystając z MegaClick, akceptujesz niniejszy Regulamin.",
    importantTitle: "Ważne informacje",
    importantText:
      "MegaClick jest w fazie rozwoju. Funkcje, ceny, dostępność, obsługiwane kraje, języki, limity i wymagania techniczne mogą się zmieniać, być ograniczane lub wycofywane.",
    contactTitle: "Kontakt",
    contactText:
      "W sprawach dotyczących Regulaminu skontaktuj się z MegaClick pod adresem megaclick.quiz@gmail.com.",
    privacy: "Polityka prywatności",
    cookies: "Polityka plików cookie",
    home: "Wróć do MegaClick",
    language: "Język",
    sections: [
      {
        title: "1. Akceptacja Regulaminu",
        paragraphs: [
          "Uzyskując dostęp do MegaClick, rejestrując się lub korzystając z usługi w inny sposób, potwierdzasz, że przeczytałeś, rozumiesz i akceptujesz niniejszy Regulamin oraz wskazane w nim polityki.",
        ],
      },
      {
        title: "2. Uprawnienia do korzystania",
        paragraphs: [
          "MegaClick można używać wyłącznie wtedy, gdy jest to dozwolone przez obowiązujące prawo i gdy usługa jest dostępna. Niektóre funkcje mogą podlegać dodatkowym wymaganiom dotyczącym wieku, regionu, technologii lub konta.",
        ],
      },
      {
        title: "3. Usługa MegaClick",
        paragraphs: [
          "MegaClick oferuje narzędzia do tworzenia, udostępniania i uczestniczenia w interaktywnych doświadczeniach i grach. W zależności od wersji mogą być dostępne funkcje AI, kody QR, udział przez przeglądarkę, multimedia, wiele języków oraz telefon lub IVR.",
          "Nie wszystkie funkcje są dostępne dla każdego użytkownika. Dostępność może zależeć od kraju, regionu, urządzenia, przeglądarki, języka, infrastruktury i innych warunków.",
        ],
      },
      {
        title: "4. Brak gwarancji dostępności",
        paragraphs: [
          "MegaClick jest usługą rozwijaną. Nie gwarantujemy stałej dostępności usługi ani określonej funkcji, wersji demonstracyjnej, numeru telefonu, języka lub regionu.",
          "Możemy zmieniać, ograniczać, zawieszać lub kończyć działanie części usługi, gdy jest to racjonalnie konieczne.",
        ],
        bullets: [
          "Dostępność może różnić się w zależności od kraju.",
          "Niektóre funkcje mogą być płatne.",
          "Mogą obowiązywać limity użytkowania.",
          "IVR może zależeć od podmiotów zewnętrznych.",
          "Treści generowane przez AI mogą zawierać błędy.",
          "Wersje demonstracyjne mogą różnić się od produktu końcowego.",
        ],
      },
      {
        title: "5. Konta i informacje",
        paragraphs: [
          "Jeżeli dostępne są konta, należy podawać prawidłowe informacje i chronić dane logowania. Nie wolno podszywać się pod inne osoby ani uzyskiwać nieautoryzowanego dostępu.",
        ],
      },
      {
        title: "6. Treści użytkownika",
        paragraphs: [
          "Użytkownik odpowiada za pytania, odpowiedzi, obrazy, filmy, dokumenty i inne treści przesyłane do MegaClick. Musi posiadać odpowiednie prawa do ich wykorzystania.",
          "Nie wolno przesyłać treści niezgodnych z prawem, oszukańczych, zniesławiających ani naruszających prywatność lub prawa innych osób.",
        ],
      },
      {
        title: "7. Treści generowane przez AI",
        paragraphs: [
          "Funkcje AI mogą generować pytania, odpowiedzi, wyjaśnienia, obrazy i inne treści. Wyniki są narzędziem pomocniczym i powinny zostać zweryfikowane.",
          "MegaClick nie gwarantuje dokładności, kompletności, oryginalności ani przydatności treści generowanych przez AI.",
        ],
      },
      {
        title: "8. Własność intelektualna",
        paragraphs: [
          "Strona, oprogramowanie, projekt, marka, logo, interfejsy i oryginalne materiały MegaClick należą do MegaClick lub jej licencjodawców, chyba że wskazano inaczej.",
          "Nieautoryzowane kopiowanie, modyfikowanie, rozpowszechnianie, sprzedaż lub inżynieria wsteczna są zabronione w zakresie dozwolonym przez prawo.",
        ],
      },
      {
        title: "9. Zabronione wykorzystanie",
        paragraphs: [
          "Nie wolno używać MegaClick do naruszania prawa lub praw osób trzecich, obchodzenia zabezpieczeń, zakłócania działania usługi, wprowadzania złośliwego kodu ani uzyskiwania nieautoryzowanych informacji.",
        ],
      },
      {
        title: "10. Płatności i ceny",
        paragraphs: [
          "Niektóre funkcje mogą być bezpłatne, a inne płatne. Ceny, plany, limity i funkcje mogą się zmieniać. Przy zakupie obowiązują warunki przedstawione w chwili zakupu, z zachowaniem bezwzględnie obowiązujących praw.",
        ],
      },
      {
        title: "11. Usługi stron trzecich",
        paragraphs: [
          "MegaClick może korzystać z zewnętrznych dostawców hostingu, analityki, poczty, telekomunikacji, AI, uwierzytelniania, płatności i infrastruktury.",
        ],
      },
      {
        title: "12. Prywatność i pliki cookie",
        paragraphs: [
          "Sposób zbierania i wykorzystywania danych osobowych opisuje Polityka prywatności. Wykorzystanie plików cookie opisuje Polityka plików cookie.",
        ],
      },
      {
        title: "13. Wyłączenie gwarancji",
        paragraphs: [
          "W maksymalnym zakresie dozwolonym przez prawo MegaClick jest dostarczany w stanie istniejącym i w zależności od dostępności. Nie gwarantujemy ciągłości działania, braku błędów ani dostępności w określonym miejscu.",
        ],
      },
      {
        title: "14. Ograniczenie odpowiedzialności",
        paragraphs: [
          "W maksymalnym zakresie dozwolonym przez prawo MegaClick i jego operatorzy nie ponoszą odpowiedzialności za szkody pośrednie, przypadkowe, szczególne lub następcze związane z korzystaniem z usługi.",
        ],
      },
      {
        title: "15. Odszkodowanie",
        paragraphs: [
          "W zakresie dozwolonym przez prawo użytkownik odpowiada za roszczenia i uzasadnione koszty wynikające z niezgodnego z prawem korzystania z MegaClick, naruszenia Regulaminu lub przesłanych przez niego treści.",
        ],
      },
      {
        title: "16. Zawieszenie i zakończenie",
        paragraphs: [
          "MegaClick może ograniczyć lub zawiesić dostęp w celu ochrony usługi, użytkowników, bezpieczeństwa lub zgodności z prawem. Użytkownik może zakończyć korzystanie w dowolnym momencie.",
        ],
      },
      {
        title: "17. Zmiany Regulaminu",
        paragraphs: [
          "Możemy aktualizować Regulamin wraz z rozwojem MegaClick lub zmianami wymagań prawnych i operacyjnych. Zaktualizowana wersja zostanie opublikowana na tej stronie.",
        ],
      },
      {
        title: "18. Prawo i spory",
        paragraphs: [
          "Regulamin podlega obowiązkowym przepisom prawa i ochronie konsumentów mającym zastosowanie do użytkownika. W miarę możliwości spory powinny być najpierw zgłaszane MegaClick w celu próby polubownego rozwiązania.",
        ],
      },
      {
        title: "19. Rozdzielność",
        paragraphs: [
          "Jeżeli którekolwiek postanowienie zostanie uznane za nieważne lub niewykonalne, zostanie ograniczone lub usunięte w niezbędnym zakresie, a pozostałe postanowienia pozostaną w mocy.",
        ],
      },
      {
        title: "20. Całość porozumienia",
        paragraphs: [
          "Niniejszy Regulamin wraz z Polityką prywatności, Polityką plik