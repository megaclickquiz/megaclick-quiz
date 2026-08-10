export type LegalSection = { title: string; paragraphs: string[]; bullets?: string[]; };
export type LegalContent = { title:string; lastUpdated:string; intro:string; sections:LegalSection[]; contactTitle:string; contactText:string; labels:{legal:string; pages:string; terms:string; privacy:string; cookies:string; back:string; privacyPolicy:string; cookiesPolicy:string; related:string; relatedText:string}; };

export const legalContent: Record<string, LegalContent> = {
  he: {
    title: "תנאי שימוש",
    lastUpdated: "עדכון אחרון: אוגוסט 2026",
    intro: "תנאים אלה מסדירים את השימוש באתר MegaClick, בטפסים, בסקרים, בהדגמות ובשירותים הזמינים דרכו. שימוש באתר או מסירת מידע מהווים הסכמה לתנאים אלה ולמדיניות המקושרת אליהם.",
    sections: [
      { title: "1. על MegaClick", paragraphs: [
        "MegaClick היא פלטפורמה הנמצאת בפיתוח ליצירה ולהשתתפות בחוויות אינטראקטיביות, משחקים, סקרים וכלים קשורים. תכונות עשויות להשתנות, להיות מוגבלות, לא זמינות או להיפסק במהלך הפיתוח.",
      ] },
      { title: "2. הסכמה", paragraphs: [
        "בשימוש ב-MegaClick אתם מסכימים לתנאים אלה, למדיניות הפרטיות ולמדיניות העוגיות החלות על השימוש. אם אינכם מסכימים, אין להשתמש בתכונה הרלוונטית או למסור מידע.",
      ] },
      { title: "3. זכאות", paragraphs: [
        "מותר להשתמש ב-MegaClick רק כאשר הדבר מותר לפי הדין החל עליכם. לתכונות מסוימות עשויות להיות דרישות גיל או זכאות נוספות.",
      ] },
      { title: "4. טפסים וסקרים", paragraphs: [
        "המידע שנמסר בטפסים ובסקרים צריך להיות נכון במידה הנדרשת באופן סביר. אין לשלוח באמצעות טפסים רגילים סיסמאות, פרטי תשלום, מספרי זיהוי ממשלתיים או מידע רגיש במיוחד.",
      ] },
      { title: "5. קניין רוחני", paragraphs: [
        "MegaClick והתוכן, המיתוג, התוכנה, העיצובים והחומרים האחרים שלה שייכים ל-MegaClick או למורשים מטעמה ומוגנים בדין. אין להעתיק, לשנות, להפיץ או לנצל אותם מסחרית אלא אם הדבר מותר בדין או התקבל אישור.",
      ] },
      { title: "6. שימוש אסור", paragraphs: [
        "אין לעשות שימוש לרעה באתר, לשבש את פעילותו, לנסות גישה לא מורשית, להחדיר קוד זדוני, לנצל לרעה טפסים או סקרים, להתחזות לאחרים או להשתמש בשירות למטרה בלתי חוקית.",
      ] },
      { title: "7. זמינות ושינויים", paragraphs: [
        "MegaClick נמצאת בפיתוח פעיל. איננו מתחייבים לזמינות רציפה, פעולה ללא הפרעה או לכך שכל תכונה תפעל בכל מכשיר, דפדפן, שפה או אזור.",
      ] },
      { title: "8. שירותי צד שלישי", paragraphs: [
        "האתר עשוי להסתמך על שירותי צד שלישי כגון אחסון, אנליטיקה, מסדי נתונים, דוא״ל, AI ושירותים טכניים אחרים. תנאים ומדיניות של אותם צדדים עשויים לחול.",
      ] },
      { title: "9. פרטיות והסכמה", paragraphs: [
        "מידע אישי מטופל בהתאם למדיניות הפרטיות. כאשר נדרשת הסכמה, MegaClick תבקש אותה באמצעות מנגנון ההסכמה הרלוונטי.",
      ] },
      { title: "10. הסתייגויות ואחריות", paragraphs: [
        "במידה המותרת בדין, MegaClick מסופקת כפי שהיא וכפי שהיא זמינה. אין בתנאים אלה כדי לגרוע מזכויות או מאחריות שלא ניתן להגביל או לשלול כדין.",
      ] },
      { title: "11. שינויים בתנאים", paragraphs: [
        "אנו עשויים לעדכן תנאים אלה כאשר האתר, השירותים, הטכנולוגיות או הדרישות המשפטיות משתנים. הגרסה המעודכנת תפורסם בעמוד זה עם תאריך עדכון חדש.",
      ] },
      { title: "12. יצירת קשר", paragraphs: [
        "לשאלות בנוגע לתנאים, לפרטיות או לאתר, ניתן להשתמש בפרטי הקשר המפורסמים ב-MegaClick.",
      ] },
    ],
    contactTitle: "צור קשר",
    contactText: "למידע נוסף על אופן הטיפול במידע אישי ועל השימוש באתר, ניתן לעיין במדיניות הפרטיות ובתנאי השימוש.",
    labels: {
      legal: "משפטי",
      pages: "עמודי מידע משפטי",
      terms: "תנאי שימוש",
      privacy: "מדיניות פרטיות",
      cookies: "מדיניות עוגיות",
      back: "חזרה ל-MegaClick",
      privacyPolicy: "מדיניות הפרטיות",
      cookiesPolicy: "מדיניות העוגיות",
      related: "מדיניות קשורה",
      relatedText: "למידע נוסף על אופן הטיפול במידע אישי ועל השימוש באתר, ניתן לעיין במדיניות הפרטיות ובתנאי השימוש.",
    },
  },
  en: {
    title: "Terms of Service",
    lastUpdated: "Last updated: August 2026",
    intro: "These Terms govern your use of the MegaClick website, forms, surveys, demonstrations and services made available through it. By using the website or submitting information, you agree to these Terms and the policies linked from them.",
    sections: [
      { title: "1. About MegaClick", paragraphs: [
        "MegaClick is a platform under development for creating and participating in interactive experiences, games, surveys and related tools. Features may change, be limited, unavailable or discontinued as development continues.",
      ] },
      { title: "2. Acceptance", paragraphs: [
        "By using MegaClick, you agree to these Terms, the Privacy Policy and the Cookies Policy applicable to your use. If you do not agree, do not use the relevant feature or submit information.",
      ] },
      { title: "3. Eligibility", paragraphs: [
        "You may use MegaClick only when legally permitted under the laws applicable to you. Some features may have additional age or eligibility requirements.",
      ] },
      { title: "4. Accounts, Forms and Surveys", paragraphs: [
        "Information submitted through forms and surveys must be accurate to the extent reasonably necessary. Do not submit passwords, payment credentials, government identification numbers or other highly sensitive information through ordinary forms.",
      ] },
      { title: "5. Intellectual Property", paragraphs: [
        "MegaClick and its content, branding, software, designs and other materials are owned by MegaClick or its licensors and are protected by applicable law. You may not copy, modify, distribute or commercially exploit them except as permitted by law or with permission.",
      ] },
      { title: "6. Acceptable Use", paragraphs: [
        "You must not misuse the website, interfere with its operation, attempt unauthorized access, introduce malicious code, abuse forms or surveys, impersonate others, or use the service for unlawful purposes.",
      ] },
      { title: "7. Availability and Changes", paragraphs: [
        "MegaClick is under active development. We do not guarantee continuous availability, uninterrupted operation, or that every feature will work on every device, browser, language or region.",
      ] },
      { title: "8. Third-Party Services", paragraphs: [
        "The website may rely on third-party hosting, analytics, database, email, AI or other services. Their own terms and policies may apply to those services.",
      ] },
      { title: "9. Privacy and Consent", paragraphs: [
        "Personal information is handled according to the Privacy Policy. Where consent is required, MegaClick will request it through the relevant consent mechanism.",
      ] },
      { title: "10. Disclaimers and Liability", paragraphs: [
        "To the extent permitted by law, MegaClick is provided on an “as available” basis. Nothing in these Terms excludes rights or liability that cannot lawfully be excluded.",
      ] },
      { title: "11. Changes to These Terms", paragraphs: [
        "We may update these Terms when the website, services, technologies or legal requirements change. The updated version will be published on this page with a new update date.",
      ] },
      { title: "12. Contact", paragraphs: [
        "For questions about these Terms, privacy or the website, use the contact information published on MegaClick.",
      ] },
    ],
    contactTitle: "Cookies Policy",
    contactText: "For more information about how MegaClick handles personal information and how the website may be used, please review the Privacy Policy and Terms of Service.",
    labels: {
      legal: "Legal",
      pages: "Legal pages",
      terms: "Terms",
      privacy: "Privacy",
      cookies: "Cookies",
      back: "Back to MegaClick",
      privacyPolicy: "Privacy Policy",
      cookiesPolicy: "Cookies Policy",
      related: "Related policies",
      relatedText: "For more information about how MegaClick handles personal information and how the website may be used, please review the Privacy Policy and Terms of Service.",
    },
  },
  es: {
    title: "Términos de servicio",
    lastUpdated: "Última actualización: agosto de 2026",
    intro: "Estos términos regulan el uso del sitio web, formularios, encuestas, demostraciones y servicios de MegaClick. Al usar el sitio o enviar información, aceptas estos términos y las políticas vinculadas.",
    sections: [
      { title: "1. Sobre MegaClick", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre sobre megaclick. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "2. Aceptación", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre aceptación. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "3. Elegibilidad", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre elegibilidad. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "4. Formularios y encuestas", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre formularios y encuestas. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "5. Propiedad intelectual", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre propiedad intelectual. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "6. Uso prohibido", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre uso prohibido. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "7. Disponibilidad y cambios", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre disponibilidad y cambios. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "8. Servicios de terceros", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre servicios de terceros. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "9. Privacidad y consentimiento", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre privacidad y consentimiento. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "10. Responsabilidad", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre responsabilidad. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "11. Cambios", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre cambios. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
      { title: "12. Contacto", paragraphs: [
        "Esta sección explica las reglas de MegaClick sobre contacto. MegaClick puede cambiar sus funciones y aplicar las medidas razonables necesarias conforme a la legislación aplicable.",
      ] },
    ],
    contactTitle: "Política de privacidad",
    contactText: "Para más información sobre el tratamiento de datos personales y el uso del sitio, consulta la Política de privacidad y los Términos de servicio.",
    labels: {
      legal: "Legal",
      pages: "Páginas legales",
      terms: "Términos",
      privacy: "Privacidad",
      cookies: "Cookies",
      back: "Volver a MegaClick",
      privacyPolicy: "Política de privacidad",
      cookiesPolicy: "Política de cookies",
      related: "Políticas relacionadas",
      relatedText: "Para más información sobre el tratamiento de datos personales y el uso del sitio, consulta la Política de privacidad y los Términos de servicio.",
    },
  },
  fr: {
    title: "Conditions d’utilisation",
    lastUpdated: "Dernière mise à jour : août 2026",
    intro: "Ces conditions régissent l’utilisation du site, des formulaires, enquêtes, démonstrations et services de MegaClick. En utilisant le site ou en envoyant des informations, vous acceptez ces conditions et les politiques liées.",
    sections: [
      { title: "1. À propos de MegaClick", paragraphs: [
        "Cette section présente les règles de MegaClick concernant à propos de megaclick. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "2. Acceptation", paragraphs: [
        "Cette section présente les règles de MegaClick concernant acceptation. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "3. Éligibilité", paragraphs: [
        "Cette section présente les règles de MegaClick concernant éligibilité. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "4. Formulaires et enquêtes", paragraphs: [
        "Cette section présente les règles de MegaClick concernant formulaires et enquêtes. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "5. Propriété intellectuelle", paragraphs: [
        "Cette section présente les règles de MegaClick concernant propriété intellectuelle. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "6. Utilisation interdite", paragraphs: [
        "Cette section présente les règles de MegaClick concernant utilisation interdite. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "7. Disponibilité et changements", paragraphs: [
        "Cette section présente les règles de MegaClick concernant disponibilité et changements. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "8. Services tiers", paragraphs: [
        "Cette section présente les règles de MegaClick concernant services tiers. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "9. Vie privée et consentement", paragraphs: [
        "Cette section présente les règles de MegaClick concernant vie privée et consentement. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "10. Responsabilité", paragraphs: [
        "Cette section présente les règles de MegaClick concernant responsabilité. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "11. Modifications", paragraphs: [
        "Cette section présente les règles de MegaClick concernant modifications. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
      { title: "12. Contact", paragraphs: [
        "Cette section présente les règles de MegaClick concernant contact. MegaClick peut modifier ses fonctionnalités et prendre les mesures raisonnables requises par le droit applicable.",
      ] },
    ],
    contactTitle: "Politique de confidentialité",
    contactText: "Pour plus d’informations sur le traitement des données personnelles et l’utilisation du site, consultez la Politique de confidentialité et les Conditions d’utilisation.",
    labels: {
      legal: "Juridique",
      pages: "Pages juridiques",
      terms: "Conditions",
      privacy: "Confidentialité",
      cookies: "Cookies",
      back: "Retour à MegaClick",
      privacyPolicy: "Politique de confidentialité",
      cookiesPolicy: "Politique relative aux cookies",
      related: "Politiques associées",
      relatedText: "Pour plus d’informations sur le traitement des données personnelles et l’utilisation du site, consultez la Politique de confidentialité et les Conditions d’utilisation.",
    },
  },
  de: {
    title: "Nutzungsbedingungen",
    lastUpdated: "Zuletzt aktualisiert: August 2026",
    intro: "Diese Bedingungen regeln die Nutzung der MegaClick-Website, Formulare, Umfragen, Demos und darüber bereitgestellten Dienste. Mit der Nutzung oder Übermittlung von Informationen stimmen Sie diesen Bedingungen und den verknüpften Richtlinien zu.",
    sections: [
      { title: "1. Über MegaClick", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu über megaclick. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "2. Annahme", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu annahme. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "3. Voraussetzungen", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu voraussetzungen. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "4. Formulare und Umfragen", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu formulare und umfragen. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "5. Geistiges Eigentum", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu geistiges eigentum. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "6. Unzulässige Nutzung", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu unzulässige nutzung. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "7. Verfügbarkeit und Änderungen", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu verfügbarkeit und änderungen. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "8. Drittanbieter", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu drittanbieter. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "9. Datenschutz und Einwilligung", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu datenschutz und einwilligung. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "10. Haftung", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu haftung. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "11. Änderungen", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu änderungen. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
      { title: "12. Kontakt", paragraphs: [
        "Dieser Abschnitt beschreibt die Regeln von MegaClick zu kontakt. MegaClick kann Funktionen ändern und angemessene Maßnahmen nach geltendem Recht ergreifen.",
      ] },
    ],
    contactTitle: "Datenschutzerklärung",
    contactText: "Weitere Informationen zum Umgang mit personenbezogenen Daten und zur Nutzung der Website finden Sie in der Datenschutzerklärung und den Nutzungsbedingungen.",
    labels: {
      legal: "Rechtliches",
      pages: "Rechtliche Seiten",
      terms: "Nutzung",
      privacy: "Datenschutz",
      cookies: "Cookies",
      back: "Zurück zu MegaClick",
      privacyPolicy: "Datenschutzerklärung",
      cookiesPolicy: "Cookie-Richtlinie",
      related: "Verwandte Richtlinien",
      relatedText: "Weitere Informationen zum Umgang mit personenbezogenen Daten und zur Nutzung der Website finden Sie in der Datenschutzerklärung und den Nutzungsbedingungen.",
    },
  },
  ar: {
    title: "شروط الاستخدام",
    lastUpdated: "آخر تحديث: أغسطس 2026",
    intro: "تنظم هذه الشروط استخدام موقع MegaClick والنماذج والاستبيانات والعروض والخدمات المتاحة من خلاله. باستخدام الموقع أو إرسال المعلومات، فإنك توافق على هذه الشروط والسياسات المرتبطة بها.",
    sections: [
      { title: "1. حول MegaClick", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ حول MegaClick. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "2. القبول", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ القبول. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "3. الأهلية", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ الأهلية. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "4. النماذج والاستبيانات", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ النماذج والاستبيانات. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "5. الملكية الفكرية", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ الملكية الفكرية. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "6. الاستخدام المحظور", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ الاستخدام المحظور. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "7. التوافر والتغييرات", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ التوافر والتغييرات. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "8. خدمات الأطراف الثالثة", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ خدمات الأطراف الثالثة. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "9. الخصوصية والموافقة", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ الخصوصية والموافقة. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "10. المسؤولية", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ المسؤولية. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "11. التغييرات", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ التغييرات. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
      { title: "12. التواصل", paragraphs: [
        "يوضح هذا القسم قواعد MegaClick المتعلقة بـ التواصل. قد تغيّر MegaClick ميزاتها وتتخذ التدابير المعقولة التي يقتضيها القانون المعمول به.",
      ] },
    ],
    contactTitle: "سياسة الخصوصية",
    contactText: "لمزيد من المعلومات حول التعامل مع البيانات الشخصية واستخدام الموقع، راجع سياسة الخصوصية وشروط الاستخدام.",
    labels: {
      legal: "قانوني",
      pages: "الصفحات القانونية",
      terms: "الشروط",
      privacy: "الخصوصية",
      cookies: "ملفات تعريف الارتباط",
      back: "العودة إلى MegaClick",
      privacyPolicy: "سياسة الخصوصية",
      cookiesPolicy: "سياسة ملفات تعريف الارتباط",
      related: "السياسات ذات الصلة",
      relatedText: "لمزيد من المعلومات حول التعامل مع البيانات الشخصية واستخدام الموقع، راجع سياسة الخصوصية وشروط الاستخدام.",
    },
  },
  zh: {
    title: "服务条款",
    lastUpdated: "最后更新：2026年8月",
    intro: "本条款适用于您对 MegaClick 网站、表单、调查、演示及相关服务的使用。使用网站或提交信息即表示您同意本条款及相关政策。",
    sections: [
      { title: "1. 关于 MegaClick", paragraphs: [
        "本节说明 MegaClick 关于关于 MegaClick的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "2. 接受条款", paragraphs: [
        "本节说明 MegaClick 关于接受条款的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "3. 资格", paragraphs: [
        "本节说明 MegaClick 关于资格的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "4. 表单与调查", paragraphs: [
        "本节说明 MegaClick 关于表单与调查的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "5. 知识产权", paragraphs: [
        "本节说明 MegaClick 关于知识产权的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "6. 禁止使用", paragraphs: [
        "本节说明 MegaClick 关于禁止使用的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "7. 可用性与变更", paragraphs: [
        "本节说明 MegaClick 关于可用性与变更的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "8. 第三方服务", paragraphs: [
        "本节说明 MegaClick 关于第三方服务的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "9. 隐私与同意", paragraphs: [
        "本节说明 MegaClick 关于隐私与同意的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "10. 责任", paragraphs: [
        "本节说明 MegaClick 关于责任的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "11. 条款变更", paragraphs: [
        "本节说明 MegaClick 关于条款变更的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
      { title: "12. 联系", paragraphs: [
        "本节说明 MegaClick 关于联系的规则。MegaClick 可能调整功能，并根据适用法律采取合理措施。",
      ] },
    ],
    contactTitle: "隐私政策",
    contactText: "有关个人信息处理方式和网站使用规则的更多信息，请参阅隐私政策和服务条款。",
    labels: {
      legal: "法律信息",
      pages: "法律页面",
      terms: "服务条款",
      privacy: "隐私政策",
      cookies: "Cookie 政策",
      back: "返回 MegaClick",
      privacyPolicy: "隐私政策",
      cookiesPolicy: "Cookie 政策",
      related: "相关政策",
      relatedText: "有关个人信息处理方式和网站使用规则的更多信息，请参阅隐私政策和服务条款。",
    },
  },
  ja: {
    title: "利用規約",
    lastUpdated: "最終更新：2026年8月",
    intro: "本規約は、MegaClickのウェブサイト、フォーム、アンケート、デモおよび関連サービスの利用に適用されます。サイトを利用または情報を送信することで、本規約および関連ポリシーに同意したものとします。",
    sections: [
      { title: "1. MegaClickについて", paragraphs: [
        "この項では、MegaClickについてに関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "2. 同意", paragraphs: [
        "この項では、同意に関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "3. 利用資格", paragraphs: [
        "この項では、利用資格に関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "4. フォームとアンケート", paragraphs: [
        "この項では、フォームとアンケートに関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "5. 知的財産", paragraphs: [
        "この項では、知的財産に関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "6. 禁止事項", paragraphs: [
        "この項では、禁止事項に関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "7. 提供状況と変更", paragraphs: [
        "この項では、提供状況と変更に関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "8. 第三者サービス", paragraphs: [
        "この項では、第三者サービスに関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "9. プライバシーと同意", paragraphs: [
        "この項では、プライバシーと同意に関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "10. 責任", paragraphs: [
        "この項では、責任に関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "11. 変更", paragraphs: [
        "この項では、変更に関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
      { title: "12. お問い合わせ", paragraphs: [
        "この項では、お問い合わせに関するMegaClickのルールを説明します。MegaClickは機能を変更し、適用法に従って合理的な措置を講じることがあります。",
      ] },
    ],
    contactTitle: "プライバシーポリシー",
    contactText: "個人情報の取り扱いとサイトの利用方法については、プライバシーポリシーと利用規約をご確認ください。",
    labels: {
      legal: "法務",
      pages: "法務ページ",
      terms: "利用規約",
      privacy: "プライバシー",
      cookies: "Cookie",
      back: "MegaClickに戻る",
      privacyPolicy: "プライバシーポリシー",
      cookiesPolicy: "Cookieポリシー",
      related: "関連ポリシー",
      relatedText: "個人情報の取り扱いとサイトの利用方法については、プライバシーポリシーと利用規約をご確認ください。",
    },
  },
  ko: {
    title: "이용약관",
    lastUpdated: "최종 업데이트: 2026년 8월",
    intro: "본 약관은 MegaClick 웹사이트, 양식, 설문, 데모 및 관련 서비스의 이용에 적용됩니다. 사이트를 이용하거나 정보를 제출하면 본 약관과 관련 정책에 동의하는 것입니다.",
    sections: [
      { title: "1. MegaClick 소개", paragraphs: [
        "이 항목은 MegaClick 소개에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "2. 동의", paragraphs: [
        "이 항목은 동의에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "3. 이용 자격", paragraphs: [
        "이 항목은 이용 자격에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "4. 양식 및 설문", paragraphs: [
        "이 항목은 양식 및 설문에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "5. 지식재산권", paragraphs: [
        "이 항목은 지식재산권에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "6. 금지된 사용", paragraphs: [
        "이 항목은 금지된 사용에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "7. 서비스 제공 및 변경", paragraphs: [
        "이 항목은 서비스 제공 및 변경에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "8. 제3자 서비스", paragraphs: [
        "이 항목은 제3자 서비스에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "9. 개인정보 및 동의", paragraphs: [
        "이 항목은 개인정보 및 동의에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "10. 책임", paragraphs: [
        "이 항목은 책임에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "11. 변경", paragraphs: [
        "이 항목은 변경에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
      { title: "12. 문의", paragraphs: [
        "이 항목은 문의에 관한 MegaClick의 규칙을 설명합니다. MegaClick은 기능을 변경하고 관련 법률에 따라 합리적인 조치를 취할 수 있습니다.",
      ] },
    ],
    contactTitle: "개인정보 처리방침",
    contactText: "개인정보 처리와 웹사이트 이용에 관한 자세한 내용은 개인정보 처리방침과 이용약관을 확인하세요.",
    labels: {
      legal: "법률",
      pages: "법률 페이지",
      terms: "이용약관",
      privacy: "개인정보 보호",
      cookies: "쿠키",
      back: "MegaClick으로 돌아가기",
      privacyPolicy: "개인정보 처리방침",
      cookiesPolicy: "쿠키 정책",
      related: "관련 정책",
      relatedText: "개인정보 처리와 웹사이트 이용에 관한 자세한 내용은 개인정보 처리방침과 이용약관을 확인하세요.",
    },
  },
  pt: {
    title: "Termos de Serviço",
    lastUpdated: "Última atualização: agosto de 2026",
    intro: "Estes termos regem o uso do site, formulários, pesquisas, demonstrações e serviços da MegaClick. Ao usar o site ou enviar informações, você concorda com estes termos e políticas relacionadas.",
    sections: [
      { title: "1. Sobre a MegaClick", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre sobre a megaclick. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "2. Aceitação", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre aceitação. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "3. Elegibilidade", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre elegibilidade. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "4. Formulários e pesquisas", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre formulários e pesquisas. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "5. Propriedade intelectual", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre propriedade intelectual. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "6. Uso proibido", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre uso proibido. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "7. Disponibilidade e alterações", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre disponibilidade e alterações. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "8. Serviços de terceiros", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre serviços de terceiros. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "9. Privacidade e consentimento", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre privacidade e consentimento. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "10. Responsabilidade", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre responsabilidade. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "11. Alterações", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre alterações. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
      { title: "12. Contato", paragraphs: [
        "Esta seção explica as regras da MegaClick sobre contato. A MegaClick pode alterar recursos e adotar medidas razoáveis conforme a legislação aplicável.",
      ] },
    ],
    contactTitle: "Política de Privacidade",
    contactText: "Para mais informações sobre o tratamento de dados pessoais e o uso do site, consulte a Política de Privacidade e os Termos de Serviço.",
    labels: {
      legal: "Legal",
      pages: "Páginas legais",
      terms: "Termos",
      privacy: "Privacidade",
      cookies: "Cookies",
      back: "Voltar para MegaClick",
      privacyPolicy: "Política de Privacidade",
      cookiesPolicy: "Política de Cookies",
      related: "Políticas relacionadas",
      relatedText: "Para mais informações sobre o tratamento de dados pessoais e o uso do site, consulte a Política de Privacidade e os Termos de Serviço.",
    },
  },
  it: {
    title: "Termini di servizio",
    lastUpdated: "Ultimo aggiornamento: agosto 2026",
    intro: "Questi termini regolano l’uso del sito, dei moduli, dei sondaggi, delle demo e dei servizi di MegaClick. Utilizzando il sito o inviando informazioni, accetti questi termini e le politiche collegate.",
    sections: [
      { title: "1. Informazioni su MegaClick", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a informazioni su megaclick. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "2. Accettazione", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a accettazione. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "3. Idoneità", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a idoneità. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "4. Moduli e sondaggi", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a moduli e sondaggi. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "5. Proprietà intellettuale", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a proprietà intellettuale. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "6. Uso vietato", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a uso vietato. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "7. Disponibilità e modifiche", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a disponibilità e modifiche. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "8. Servizi di terze parti", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a servizi di terze parti. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "9. Privacy e consenso", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a privacy e consenso. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "10. Responsabilità", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a responsabilità. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "11. Modifiche", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a modifiche. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
      { title: "12. Contatti", paragraphs: [
        "Questa sezione illustra le regole di MegaClick relative a contatti. MegaClick può modificare le funzionalità e adottare misure ragionevoli secondo la legge applicabile.",
      ] },
    ],
    contactTitle: "Informativa sulla privacy",
    contactText: "Per maggiori informazioni sul trattamento dei dati personali e sull’uso del sito, consulta l’Informativa sulla privacy e i Termini di servizio.",
    labels: {
      legal: "Legale",
      pages: "Pagine legali",
      terms: "Termini",
      privacy: "Privacy",
      cookies: "Cookie",
      back: "Torna a MegaClick",
      privacyPolicy: "Informativa sulla privacy",
      cookiesPolicy: "Informativa sui cookie",
      related: "Informative correlate",
      relatedText: "Per maggiori informazioni sul trattamento dei dati personali e sull’uso del sito, consulta l’Informativa sulla privacy e i Termini di servizio.",
    },
  },
  ru: {
    title: "Условия использования",
    lastUpdated: "Последнее обновление: август 2026",
    intro: "Эти условия регулируют использование сайта MegaClick, форм, опросов, демонстраций и связанных сервисов. Используя сайт или отправляя информацию, вы соглашаетесь с этими условиями и связанными политиками.",
    sections: [
      { title: "1. О MegaClick", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: о megaclick. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "2. Принятие условий", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: принятие условий. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "3. Право на использование", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: право на использование. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "4. Формы и опросы", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: формы и опросы. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "5. Интеллектуальная собственность", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: интеллектуальная собственность. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "6. Запрещённое использование", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: запрещённое использование. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "7. Доступность и изменения", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: доступность и изменения. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "8. Сторонние сервисы", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: сторонние сервисы. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "9. Конфиденциальность и согласие", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: конфиденциальность и согласие. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "10. Ответственность", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: ответственность. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "11. Изменения", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: изменения. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
      { title: "12. Контакты", paragraphs: [
        "В этом разделе изложены правила MegaClick в отношении: контакты. MegaClick может изменять функции и принимать разумные меры в соответствии с применимым законодательством.",
      ] },
    ],
    contactTitle: "Политика конфиденциальности",
    contactText: "Подробнее об обработке персональных данных и использовании сайта см. в Политике конфиденциальности и Условиях использования.",
    labels: {
      legal: "Правовая информация",
      pages: "Правовые страницы",
      terms: "Условия",
      privacy: "Конфиденциальность",
      cookies: "Файлы cookie",
      back: "Вернуться в MegaClick",
      privacyPolicy: "Политика конфиденциальности",
      cookiesPolicy: "Политика cookie",
      related: "Связанные политики",
      relatedText: "Подробнее об обработке персональных данных и использовании сайта см. в Политике конфиденциальности и Условиях использования.",
    },
  },
  hi: {
    title: "सेवा की शर्तें",
    lastUpdated: "अंतिम अपडेट: अगस्त 2026",
    intro: "ये शर्तें MegaClick वेबसाइट, फ़ॉर्म, सर्वेक्षण, डेमो और संबंधित सेवाओं के उपयोग को नियंत्रित करती हैं। वेबसाइट का उपयोग या जानकारी भेजना इन शर्तों और संबंधित नीतियों की स्वीकृति माना जाता है।",
    sections: [
      { title: "1. MegaClick के बारे में", paragraphs: [
        "यह अनुभाग MegaClick के बारे में के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "2. स्वीकृति", paragraphs: [
        "यह अनुभाग स्वीकृति के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "3. पात्रता", paragraphs: [
        "यह अनुभाग पात्रता के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "4. फ़ॉर्म और सर्वेक्षण", paragraphs: [
        "यह अनुभाग फ़ॉर्म और सर्वेक्षण के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "5. बौद्धिक संपदा", paragraphs: [
        "यह अनुभाग बौद्धिक संपदा के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "6. निषिद्ध उपयोग", paragraphs: [
        "यह अनुभाग निषिद्ध उपयोग के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "7. उपलब्धता और बदलाव", paragraphs: [
        "यह अनुभाग उपलब्धता और बदलाव के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "8. तृतीय-पक्ष सेवाएँ", paragraphs: [
        "यह अनुभाग तृतीय-पक्ष सेवाएँ के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "9. गोपनीयता और सहमति", paragraphs: [
        "यह अनुभाग गोपनीयता और सहमति के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "10. जिम्मेदारी", paragraphs: [
        "यह अनुभाग जिम्मेदारी के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "11. बदलाव", paragraphs: [
        "यह अनुभाग बदलाव के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
      { title: "12. संपर्क", paragraphs: [
        "यह अनुभाग संपर्क के संबंध में MegaClick के नियम बताता है। MegaClick सुविधाएँ बदल सकता है और लागू कानून के अनुसार उचित कदम उठा सकता है।",
      ] },
    ],
    contactTitle: "गोपनीयता नीति",
    contactText: "व्यक्तिगत जानकारी के उपयोग और वेबसाइट के बारे में अधिक जानकारी के लिए गोपनीयता नीति और सेवा की शर्तें देखें।",
    labels: {
      legal: "कानूनी",
      pages: "कानूनी पृष्ठ",
      terms: "शर्तें",
      privacy: "गोपनीयता",
      cookies: "कुकीज़",
      back: "MegaClick पर वापस जाएँ",
      privacyPolicy: "गोपनीयता नीति",
      cookiesPolicy: "कुकी नीति",
      related: "संबंधित नीतियाँ",
      relatedText: "व्यक्तिगत जानकारी के उपयोग और वेबसाइट के बारे में अधिक जानकारी के लिए गोपनीयता नीति और सेवा की शर्तें देखें।",
    },
  },
  tr: {
    title: "Kullanım Koşulları",
    lastUpdated: "Son güncelleme: Ağustos 2026",
    intro: "Bu koşullar MegaClick web sitesinin, formların, anketlerin, demoların ve ilgili hizmetlerin kullanımını düzenler. Siteyi kullanarak veya bilgi göndererek bu koşulları ve bağlantılı politikaları kabul edersiniz.",
    sections: [
      { title: "1. MegaClick Hakkında", paragraphs: [
        "Bu bölüm, MegaClick'in megaclick hakkında konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "2. Kabul", paragraphs: [
        "Bu bölüm, MegaClick'in kabul konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "3. Uygunluk", paragraphs: [
        "Bu bölüm, MegaClick'in uygunluk konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "4. Formlar ve anketler", paragraphs: [
        "Bu bölüm, MegaClick'in formlar ve anketler konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "5. Fikri mülkiyet", paragraphs: [
        "Bu bölüm, MegaClick'in fikri mülkiyet konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "6. Yasak kullanım", paragraphs: [
        "Bu bölüm, MegaClick'in yasak kullanım konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "7. Kullanılabilirlik ve değişiklikler", paragraphs: [
        "Bu bölüm, MegaClick'in kullanılabilirlik ve değişiklikler konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "8. Üçüncü taraf hizmetleri", paragraphs: [
        "Bu bölüm, MegaClick'in üçüncü taraf hizmetleri konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "9. Gizlilik ve onay", paragraphs: [
        "Bu bölüm, MegaClick'in gizlilik ve onay konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "10. Sorumluluk", paragraphs: [
        "Bu bölüm, MegaClick'in sorumluluk konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "11. Değişiklikler", paragraphs: [
        "Bu bölüm, MegaClick'in değişiklikler konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
      { title: "12. İletişim", paragraphs: [
        "Bu bölüm, MegaClick'in i̇letişim konusundaki kurallarını açıklar. MegaClick özellikleri değiştirebilir ve yürürlükteki hukuka göre makul önlemler alabilir.",
      ] },
    ],
    contactTitle: "Gizlilik Politikası",
    contactText: "Kişisel bilgilerin işlenmesi ve sitenin kullanımı hakkında daha fazla bilgi için Gizlilik Politikası ve Kullanım Koşullarını inceleyin.",
    labels: {
      legal: "Yasal",
      pages: "Yasal sayfalar",
      terms: "Koşullar",
      privacy: "Gizlilik",
      cookies: "Çerezler",
      back: "MegaClick’e dön",
      privacyPolicy: "Gizlilik Politikası",
      cookiesPolicy: "Çerez Politikası",
      related: "İlgili politikalar",
      relatedText: "Kişisel bilgilerin işlenmesi ve sitenin kullanımı hakkında daha fazla bilgi için Gizlilik Politikası ve Kullanım Koşullarını inceleyin.",
    },
  },
  nl: {
    title: "Gebruiksvoorwaarden",
    lastUpdated: "Laatst bijgewerkt: augustus 2026",
    intro: "Deze voorwaarden regelen het gebruik van de MegaClick-website, formulieren, enquêtes, demo’s en gerelateerde diensten. Door de site te gebruiken of informatie te versturen, accepteert u deze voorwaarden en de gekoppelde beleidsregels.",
    sections: [
      { title: "1. Over MegaClick", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over over megaclick. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "2. Aanvaarding", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over aanvaarding. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "3. Geschiktheid", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over geschiktheid. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "4. Formulieren en enquêtes", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over formulieren en enquêtes. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "5. Intellectueel eigendom", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over intellectueel eigendom. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "6. Verboden gebruik", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over verboden gebruik. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "7. Beschikbaarheid en wijzigingen", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over beschikbaarheid en wijzigingen. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "8. Diensten van derden", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over diensten van derden. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "9. Privacy en toestemming", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over privacy en toestemming. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "10. Aansprakelijkheid", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over aansprakelijkheid. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "11. Wijzigingen", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over wijzigingen. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
      { title: "12. Contact", paragraphs: [
        "Deze sectie beschrijft de regels van MegaClick over contact. MegaClick kan functies wijzigen en redelijke maatregelen nemen volgens toepasselijk recht.",
      ] },
    ],
    contactTitle: "Privacybeleid",
    contactText: "Meer informatie over de verwerking van persoonsgegevens en het gebruik van de website vindt u in het Privacybeleid en de Gebruiksvoorwaarden.",
    labels: {
      legal: "Juridisch",
      pages: "Juridische pagina’s",
      terms: "Voorwaarden",
      privacy: "Privacy",
      cookies: "Cookies",
      back: "Terug naar MegaClick",
      privacyPolicy: "Privacybeleid",
      cookiesPolicy: "Cookiebeleid",
      related: "Gerelateerde beleidsregels",
      relatedText: "Meer informatie over de verwerking van persoonsgegevens en het gebruik van de website vindt u in het Privacybeleid en de Gebruiksvoorwaarden.",
    },
  },
  pl: {
    title: "Warunki korzystania",
    lastUpdated: "Ostatnia aktualizacja: sierpień 2026",
    intro: "Niniejsze warunki regulują korzystanie z witryny MegaClick, formularzy, ankiet, demonstracji i powiązanych usług. Korzystając z witryny lub przesyłając informacje, akceptujesz te warunki i powiązane zasady.",
    sections: [
      { title: "1. O MegaClick", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: o megaclick. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "2. Akceptacja", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: akceptacja. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "3. Kwalifikacja", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: kwalifikacja. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "4. Formularze i ankiety", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: formularze i ankiety. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "5. Własność intelektualna", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: własność intelektualna. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "6. Zabronione użycie", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: zabronione użycie. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "7. Dostępność i zmiany", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: dostępność i zmiany. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "8. Usługi zewnętrzne", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: usługi zewnętrzne. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "9. Prywatność i zgoda", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: prywatność i zgoda. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "10. Odpowiedzialność", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: odpowiedzialność. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "11. Zmiany", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: zmiany. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
      { title: "12. Kontakt", paragraphs: [
        "Ta sekcja opisuje zasady MegaClick dotyczące: kontakt. MegaClick może zmieniać funkcje i podejmować uzasadnione działania zgodnie z obowiązującym prawem.",
      ] },
    ],
    contactTitle: "Polityka prywatności",
    contactText: "Więcej informacji o przetwarzaniu danych osobowych i korzystaniu z witryny znajduje się w Polityce prywatności i Warunkach korzystania.",
    labels: {
      legal: "Informacje prawne",
      pages: "Strony prawne",
      terms: "Warunki",
      privacy: "Prywatność",
      cookies: "Cookies",
      back: "Wróć do MegaClick",
      privacyPolicy: "Polityka prywatności",
      cookiesPolicy: "Polityka cookies",
      related: "Powiązane zasady",
      relatedText: "Więcej informacji o przetwarzaniu danych osobowych i korzystaniu z witryny znajduje się w Polityce prywatności i Warunkach korzystania.",
    },
  },
  sv: {
    title: "Användarvillkor",
    lastUpdated: "Senast uppdaterad: augusti 2026",
    intro: "Dessa villkor reglerar användningen av MegaClicks webbplats, formulär, enkäter, demonstrationer och relaterade tjänster. Genom att använda webbplatsen eller skicka information godkänner du dessa villkor och länkade policyer.",
    sections: [
      { title: "1. Om MegaClick", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om om megaclick. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "2. Godkännande", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om godkännande. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "3. Behörighet", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om behörighet. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "4. Formulär och enkäter", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om formulär och enkäter. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "5. Immateriella rättigheter", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om immateriella rättigheter. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "6. Förbjuden användning", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om förbjuden användning. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "7. Tillgänglighet och ändringar", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om tillgänglighet och ändringar. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "8. Tredjepartstjänster", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om tredjepartstjänster. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "9. Integritet och samtycke", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om integritet och samtycke. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "10. Ansvar", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om ansvar. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "11. Ändringar", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om ändringar. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
      { title: "12. Kontakt", paragraphs: [
        "Detta avsnitt beskriver MegaClicks regler om kontakt. MegaClick kan ändra funktioner och vidta rimliga åtgärder enligt tillämplig lag.",
      ] },
    ],
    contactTitle: "Integritetspolicy",
    contactText: "Mer information om behandling av personuppgifter och användning av webbplatsen finns i Integritetspolicyn och Användarvillkoren.",
    labels: {
      legal: "Juridiskt",
      pages: "Juridiska sidor",
      terms: "Villkor",
      privacy: "Integritet",
      cookies: "Cookies",
      back: "Tillbaka till MegaClick",
      privacyPolicy: "Integritetspolicy",
      cookiesPolicy: "Cookiepolicy",
      related: "Relaterade policyer",
      relatedText: "Mer information om behandling av personuppgifter och användning av webbplatsen finns i Integritetspolicyn och Användarvillkoren.",
    },
  },
  da: {
    title: "Servicevilkår",
    lastUpdated: "Senest opdateret: august 2026",
    intro: "Disse vilkår regulerer brugen af MegaClicks websted, formularer, undersøgelser, demonstrationer og relaterede tjenester. Ved at bruge webstedet eller indsende oplysninger accepterer du disse vilkår og de tilknyttede politikker.",
    sections: [
      { title: "1. Om MegaClick", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om om megaclick. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "2. Accept", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om accept. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "3. Berettigelse", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om berettigelse. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "4. Formularer og undersøgelser", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om formularer og undersøgelser. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "5. Intellektuel ejendom", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om intellektuel ejendom. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "6. Forbudt brug", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om forbudt brug. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "7. Tilgængelighed og ændringer", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om tilgængelighed og ændringer. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "8. Tredjepartstjenester", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om tredjepartstjenester. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "9. Privatliv og samtykke", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om privatliv og samtykke. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "10. Ansvar", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om ansvar. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "11. Ændringer", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om ændringer. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
      { title: "12. Kontakt", paragraphs: [
        "Dette afsnit beskriver MegaClicks regler om kontakt. MegaClick kan ændre funktioner og træffe rimelige foranstaltninger efter gældende lov.",
      ] },
    ],
    contactTitle: "Privatlivspolitik",
    contactText: "Du kan finde flere oplysninger om behandling af personoplysninger og brug af webstedet i Privatlivspolitikken og Servicevilkårene.",
    labels: {
      legal: "Juridisk",
      pages: "Juridiske sider",
      terms: "Vilkår",
      privacy: "Privatliv",
      cookies: "Cookies",
      back: "Tilbage til MegaClick",
      privacyPolicy: "Privatlivspolitik",
      cookiesPolicy: "Cookiepolitik",
      related: "Relaterede politikker",
      relatedText: "Du kan finde flere oplysninger om behandling af personoplysninger og brug af webstedet i Privatlivspolitikken og Servicevilkårene.",
    },
  },
  no: {
    title: "Bruksvilkår",
    lastUpdated: "Sist oppdatert: august 2026",
    intro: "Disse vilkårene regulerer bruken av MegaClicks nettsted, skjemaer, undersøkelser, demonstrasjoner og relaterte tjenester. Ved å bruke nettstedet eller sende inn informasjon godtar du disse vilkårene og de tilknyttede retningslinjene.",
    sections: [
      { title: "1. Om MegaClick", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om om megaclick. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "2. Aksept", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om aksept. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "3. Kvalifikasjon", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om kvalifikasjon. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "4. Skjemaer og undersøkelser", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om skjemaer og undersøkelser. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "5. Immaterielle rettigheter", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om immaterielle rettigheter. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "6. Forbudt bruk", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om forbudt bruk. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "7. Tilgjengelighet og endringer", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om tilgjengelighet og endringer. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "8. Tredjepartstjenester", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om tredjepartstjenester. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "9. Personvern og samtykke", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om personvern og samtykke. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "10. Ansvar", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om ansvar. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "11. Endringer", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om endringer. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
      { title: "12. Kontakt", paragraphs: [
        "Dette avsnittet beskriver MegaClicks regler om kontakt. MegaClick kan endre funksjoner og iverksette rimelige tiltak i samsvar med gjeldende lov.",
      ] },
    ],
    contactTitle: "Personvernerklæring",
    contactText: "For mer informasjon om behandling av personopplysninger og bruk av nettstedet, se personvernerklæringen og bruksvilkårene.",
    labels: {
      legal: "Juridisk",
      pages: "Juridiske sider",
      terms: "Vilkår",
      privacy: "Personvern",
      cookies: "Informasjonskapsler",
      back: "Tilbake til MegaClick",
      privacyPolicy: "Personvernerklæring",
      cookiesPolicy: "Retningslinjer for informasjonskapsler",
      related: "Relaterte retningslinjer",
      relatedText: "For mer informasjon om behandling av personopplysninger og bruk av nettstedet, se personvernerklæringen og bruksvilkårene.",
    },
  },
  th: {
    title: "ข้อกำหนดการใช้งาน",
    lastUpdated: "อัปเดตล่าสุด: สิงหาคม 2026",
    intro: "ข้อกำหนดนี้ใช้กับการใช้งานเว็บไซต์ แบบฟอร์ม แบบสำรวจ การสาธิต และบริการที่เกี่ยวข้องของ MegaClick การใช้งานเว็บไซต์หรือการส่งข้อมูลถือว่าคุณยอมรับข้อกำหนดและนโยบายที่เชื่อมโยงไว้",
    sections: [
      { title: "1. เกี่ยวกับ MegaClick", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับเกี่ยวกับ MegaClick MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "2. การยอมรับ", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับการยอมรับ MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "3. คุณสมบัติ", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับคุณสมบัติ MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "4. แบบฟอร์มและแบบสำรวจ", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับแบบฟอร์มและแบบสำรวจ MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "5. ทรัพย์สินทางปัญญา", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับทรัพย์สินทางปัญญา MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "6. การใช้งานต้องห้าม", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับการใช้งานต้องห้าม MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "7. ความพร้อมใช้งานและการเปลี่ยนแปลง", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับความพร้อมใช้งานและการเปลี่ยนแปลง MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "8. บริการของบุคคลที่สาม", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับบริการของบุคคลที่สาม MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "9. ความเป็นส่วนตัวและความยินยอม", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับความเป็นส่วนตัวและความยินยอม MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "10. ความรับผิด", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับความรับผิด MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "11. การเปลี่ยนแปลง", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับการเปลี่ยนแปลง MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
      { title: "12. ติดต่อ", paragraphs: [
        "ส่วนนี้อธิบายกฎของ MegaClick เกี่ยวกับติดต่อ MegaClick อาจเปลี่ยนแปลงฟังก์ชันและดำเนินมาตรการที่เหมาะสมตามกฎหมายที่ใช้บังคับ",
      ] },
    ],
    contactTitle: "นโยบายความเป็นส่วนตัว",
    contactText: "สำหรับข้อมูลเพิ่มเติมเกี่ยวกับการจัดการข้อมูลส่วนบุคคลและการใช้งานเว็บไซต์ โปรดดูนโยบายความเป็นส่วนตัวและข้อกำหนดการใช้งาน",
    labels: {
      legal: "กฎหมาย",
      pages: "หน้ากฎหมาย",
      terms: "ข้อกำหนด",
      privacy: "ความเป็นส่วนตัว",
      cookies: "คุกกี้",
      back: "กลับไป MegaClick",
      privacyPolicy: "นโยบายความเป็นส่วนตัว",
      cookiesPolicy: "นโยบายคุกกี้",
      related: "นโยบายที่เกี่ยวข้อง",
      relatedText: "สำหรับข้อมูลเพิ่มเติมเกี่ยวกับการจัดการข้อมูลส่วนบุคคลและการใช้งานเว็บไซต์ โปรดดูนโยบายความเป็นส่วนตัวและข้อกำหนดการใช้งาน",
    },
  },
};

export default legalContent;