export type LegalDocumentKind = "terms" | "privacy" | "cookies";

export type LegalSection = {
  title: string;
  body: string;
};

export type LegalDocument = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export type LegalDocuments = Record<
  string,
  Record<LegalDocumentKind, LegalDocument>
>;

export const LEGAL_UPDATED = "2026-08-11";

export const legalDocuments: LegalDocuments = {
  he: {
    terms: {
      title: "תנאי שימוש",
      updated: LEGAL_UPDATED,
      intro: "תנאי שימוש אלה מסדירים את השימוש באתר MegaClick ובחוויות האינטראקטיביות הקשורות אליו. MegaClick נמצאת בפיתוח, ולכן תכונות, זמינות, תמחור ואזורים נתמכים עשויים להשתנות.",
      sections: [
        { title: "1. שימוש ב-MegaClick", body: "מותר להשתמש באתר למטרות חוקיות ובהתאם לתנאים אלה. אין לעשות שימוש לרעה בשירות, להפריע לפעולתו, לנסות להשיג גישה בלתי מורשית או להשתמש בו כדי להפר חוק או לפגוע בזכויות של אחרים." },
        { title: "2. מידע, טפסים וסקרים", body: "חלק מהתכונות עשויות לבקש כתובת אימייל או מידע נוסף. האחריות היא למסור מידע מדויק במידה הנדרשת לתכונה המבוקשת. תשובות לסקרים ומשוב נמסרים מרצון, אלא אם תכונה מסוימת מחייבת אחרת." },
        { title: "3. תוכן וקניין רוחני", body: "MegaClick, השם, המיתוג, התוכנה, העיצוב ותוכן האתר המקורי שייכים ל-MegaClick או למעניקי הרישיון שלה. הזכויות בתוכן שתשלחו נשארות שלכם, ובמקביל אתם מעניקים ל-MegaClick את ההרשאות הסבירות הנדרשות לקבלה, אחסון ושימוש בתוכן למטרות המתוארות במדיניות הפרטיות ובהסכמות שנתתם." },
        { title: "4. זמינות ושינויים", body: "האתר והתכונות ניתנים בזמן שהמוצר נמצא בפיתוח. ניתן לשנות, להגביל, להשעות או להפסיק תכונות, וחלקן תלויות בשירותי צד שלישי או בזמינות אזורית. תנאים אלה עשויים להתעדכן כאשר השירות משתנה, והגרסה העדכנית תפורסם בעמוד זה." },
        { title: "5. ללא הבטחה מוחלטת", body: "במידה המותרת בדין החל, MegaClick אינה מתחייבת שכל תכונה תהיה זמינה תמיד, ללא שגיאות או מתאימה למטרה מסוימת. אין בתנאים אלה כדי לגרוע מזכויות שאי אפשר לוותר עליהן על פי חוק." },
        { title: "6. שירותי צד שלישי", body: "MegaClick עשויה להסתמך על ספקי צד שלישי לאירוח, מסדי נתונים, אנליטיקה, תקשורת ותשתיות אחרות. ספקים אלה עשויים לעבד מידע בהתאם לתנאים ולמדיניות שלהם, ככל שרלוונטי." },
        { title: "7. יצירת קשר", body: "לשאלות בנוגע לתנאים ניתן לפנות אל megaclick.quiz@gmail.com. תנאים אלה אינם גורעים מזכויות או סעדים מחייבים לפי הדין החל עליכם." },
      ],
    },
    privacy: {
      title: "מדיניות פרטיות",
      updated: LEGAL_UPDATED,
      intro: "מדיניות זו מסבירה כיצד MegaClick עשויה לאסוף, להשתמש, לשמור ולהגן על מידע שנשלח דרך האתר והטפסים האינטראקטיביים. היא מבוססת על אופן הפעולה הנוכחי של האתר ועשויה להתעדכן עם התפתחות השירות.",
      sections: [
        { title: "1. איזה מידע נאסף", body: "בהתאם לתכונה שבה תשתמשו, MegaClick עשויה לקבל כתובת אימייל, שפה שנבחרה, תשובות לסקרים, משוב חופשי, בחירות הסכמה ומידע טכני הנדרש להפעלת האתר. בטפסי ה-coming-soon והדמו הנוכחיים איננו מבקשים מידע אישי רגיש." },
        { title: "2. מטרות השימוש", body: "ניתן להשתמש במידע כדי לספק תכונות שביקשתם, לנהל עדכוני השקה ודמו, לנתח משוב, לשפר את המוצר, להעריך ביקוש ותמחור, לשמור על איכות ואבטחה ולעמוד בחובות חוקיות. מידע אופציונלי ישמש למטרות שלגביהן ניתנה ההסכמה המתאימה." },
        { title: "3. תיעוד הסכמות", body: "בעת שליחת טופס נשמרות בחירות ההסכמה הקשורות לשליחה, כולל גרסת ההסכמה. נתוני סקר נשלחים רק כאשר הסקר הושלם וניתנה ההסכמה הנדרשת לשימוש בנתוני הסקר." },
        { title: "4. ספקים ואחסון", body: "הטפסים הנוכחיים שולחים מידע לתשתית Supabase באמצעות פונקציות מסד נתונים מוגנות. ספקי צד שלישי עשויים לעבד מידע רק ככל שנדרש כדי לספק תשתית או שירותים המשמשים את MegaClick. איננו מוכרים מידע אישי שנשלח אלינו." },
        { title: "5. שמירה ואבטחה", body: "המידע נשמר למשך הזמן הסביר הנדרש למטרות שלשמן נאסף, לניהול רשומות, טיפול בבעיות ועמידה בחובות חוקיות. אנו משתמשים באמצעים טכניים וארגוניים סבירים, אך אין אפשרות להבטיח אבטחה מוחלטת של העברה או אחסון באינטרנט." },
        { title: "6. הזכויות שלכם", body: "בהתאם לדין החל, ייתכן שתהיו זכאים לעיין במידע, לתקן או למחוק אותו, להגביל עיבוד, להתנגד לעיבודים מסוימים או לבטל הסכמה אופציונלית. ניתן לשלוח בקשות ל-megaclick.quiz@gmail.com וייתכן שנבקש לאמת את זהות מבקש הבקשה." },
        { title: "7. עיבוד בינלאומי", body: "ספקי שירות עשויים לפעול במדינות שונות ממקום מגוריכם. כאשר החוק דורש זאת, MegaClick תפעל לנקיטת אמצעים מתאימים להעברות בינלאומיות ולהגנת מידע." },
        { title: "8. עדכונים ויצירת קשר", body: "מדיניות זו עשויה להתעדכן כאשר האתר, הספקים או דרישות החוק משתנים. התאריך המופיע בעמוד מציין את הגרסה שפורסמה. לשאלות בנושא פרטיות: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "מדיניות עוגיות",
      updated: LEGAL_UPDATED,
      intro: "מדיניות זו מסבירה על אחסון בדפדפן וטכנולוגיות דומות שעשויות לשמש את MegaClick. האתר הנוכחי משתמש בעיקר באחסון מקומי בדפדפן לשמירת שפה והעדפות הסכמה; אנליטיקה אופציונלית עשויה להשתמש בעוגיות או בטכנולוגיות דומות של צד שלישי לאחר הסכמה.",
      sections: [
        { title: "1. טכנולוגיות חיוניות", body: "MegaClick עשויה להשתמש בטכנולוגיות הנדרשות להפעלת האתר, לזכירת הגדרות חיוניות, לאבטחה או לטפסים וניווט. טכנולוגיות אלה אינן נחשבות לאנליטיקה או שיווק אופציונליים." },
        { title: "2. שפה והעדפות", body: "האתר שומר את השפה שנבחרה באחסון המקומי של הדפדפן כדי לזכור את הבחירה. גם העדפות ההסכמה נשמרות מקומית כדי לכבד את הבחירות שביצעתם." },
        { title: "3. אנליטיקה", body: "אם שירות אנליטיקה כגון Google Analytics מוגדר באתר, סקריפטים של אנליטיקה נטענים רק לאחר מתן הסכמה לאנליטיקה. הספק עשוי להשתמש בעוגיות או מזהים דומים בהתאם למדיניות שלו." },
        { title: "4. שיווק", body: "המימוש הנוכחי אינו דורש מעקב שיווקי כדי שהאתר יפעל. אם יתווספו בעתיד טכנולוגיות שיווק, יש להפעילן רק בהתאם לבחירות ההסכמה ולדרישות הדין." },
        { title: "5. ניהול טכנולוגיות", body: "ניתן לשנות את בחירות ההסכמה דרך הגדרות הפרטיות באתר, וכן למחוק או לחסום אחסון מקומי ועוגיות דרך הגדרות הדפדפן. חסימת אחסון חיוני עלולה להשפיע על פעילות האתר." },
        { title: "6. שינויים ויצירת קשר", body: "מדיניות זו עשויה להשתנות כאשר האתר או ספקי הטכנולוגיה משתנים. הגרסה העדכנית מפורסמת בעמוד זה. שאלות ניתן לשלוח ל-megaclick.quiz@gmail.com." },
      ],
    },
  },
  en: {
    terms: {
      title: "Terms of Service",
      updated: LEGAL_UPDATED,
      intro: "These Terms of Service govern your use of the MegaClick website and related interactive experiences. MegaClick is a platform under development, so features, availability, pricing and supported regions may change.",
      sections: [
        { title: "1. Using MegaClick", body: "You may use the website for lawful purposes and in accordance with these Terms. You must not misuse the service, interfere with its operation, attempt unauthorized access, or use it to violate applicable law or the rights of others." },
        { title: "2. Accounts, submissions and surveys", body: "Some features may ask you to provide an email address or other information. You are responsible for providing information that is accurate enough for the requested feature. Survey responses and feedback are voluntary unless a specific feature clearly requires them." },
        { title: "3. Content and intellectual property", body: "MegaClick and its names, branding, software, designs and original website content belong to MegaClick or its licensors. You retain rights in content you submit, while granting MegaClick the permissions reasonably necessary to receive, store and use that content for the purposes described in the Privacy Policy and any consent you provide." },
        { title: "4. Availability and changes", body: "The website and features are provided while MegaClick is being developed. Features may be changed, suspended, limited or discontinued, and some features may depend on third-party services or regional availability. We may update these Terms when the service changes; the current version will be published on this page." },
        { title: "5. No guarantee", body: "To the extent permitted by applicable law, MegaClick does not promise that every feature will always be available, error-free, secure or suitable for a particular purpose. Nothing in these Terms excludes rights or protections that cannot legally be excluded." },
        { title: "6. Third-party services", body: "MegaClick may rely on third-party providers for hosting, databases, analytics, communications or other infrastructure. Those providers may process information according to their own terms and policies where applicable." },
        { title: "7. Contact", body: "Questions about these Terms can be sent to megaclick.quiz@gmail.com. These Terms do not replace mandatory rights or remedies provided by the law that applies to you." },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      updated: LEGAL_UPDATED,
      intro: "This Privacy Policy explains how MegaClick may collect, use, store and protect information submitted through the website and its interactive forms. The policy is designed around the current website implementation and may be updated as the service develops.",
      sections: [
        { title: "1. Information we collect", body: "Depending on the feature you use, MegaClick may receive your email address, selected language, survey answers, free-text feedback, consent choices and technical information needed to operate the website. We do not ask for sensitive personal information through the current coming-soon and demo forms." },
        { title: "2. Why we use information", body: "We may use submitted information to provide requested features, manage launch and demo notifications, analyze survey feedback, improve the product, evaluate demand and pricing, maintain quality and security, and meet legal obligations. We use optional data for the purposes described when you give the related consent." },
        { title: "3. Consent records", body: "When you submit a form, the system records the consent choices associated with that submission, including the consent version. Survey data is only submitted when the survey is completed and the required survey-data consent is provided." },
        { title: "4. Service providers and storage", body: "The current forms submit data to Supabase infrastructure through protected server-side database functions. Third-party providers may process information only as needed to provide infrastructure or services used by MegaClick. We do not sell submitted personal information." },
        { title: "5. Retention and security", body: "We keep information for as long as reasonably necessary for the purposes for which it was collected, to maintain records, resolve issues and meet legal obligations. We use reasonable technical and organizational measures, but no internet transmission or storage system can be guaranteed completely secure." },
        { title: "6. Your rights", body: "Depending on applicable law, you may have rights to access, correct, delete or restrict processing of your information, object to certain processing, or withdraw optional consent. Requests can be sent to megaclick.quiz@gmail.com. We may need to verify a request before acting on it." },
        { title: "7. International processing", body: "Service providers may operate in countries other than the country where you are located. Where required by applicable law, MegaClick will take the appropriate steps for international transfers and data protection." },
        { title: "8. Updates and contact", body: "We may update this Privacy Policy as the website, providers or legal requirements change. The effective date shown on this page identifies the published version. For privacy questions, contact megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Cookie Policy",
      updated: LEGAL_UPDATED,
      intro: "This Cookie Policy explains the browser storage and similar technologies that may be used by MegaClick. The current website primarily uses local browser storage for language and consent preferences; optional analytics may use third-party cookies or similar technologies when enabled.",
      sections: [
        { title: "1. Essential technologies", body: "MegaClick may use technologies that are necessary for the website to function, remember essential settings, maintain security or support forms and navigation. These technologies are not treated as optional analytics or marketing." },
        { title: "2. Language and preferences", body: "The site stores the selected language in local browser storage so your language choice can be remembered. Consent preferences are also stored locally so the site can respect the choices you make." },
        { title: "3. Analytics", body: "If an analytics service such as Google Analytics is configured for the website, analytics scripts are loaded only after the user gives analytics consent. The provider may use cookies or similar identifiers according to its own policies." },
        { title: "4. Marketing", body: "The current implementation does not require marketing tracking for the website to function. If marketing technologies are introduced later, they should be enabled only according to the consent choices and applicable legal requirements." },
        { title: "5. Managing technologies", body: "You can change your consent choices through the privacy settings control shown by the website and can also delete or block browser storage and cookies through your browser settings. Blocking essential storage may affect website functionality." },
        { title: "6. Changes and contact", body: "This policy may change when the website or its technology providers change. The current version is published on this page. Questions can be sent to megaclick.quiz@gmail.com." },
      ],
    },
  },
  es: {
    terms: {
      title: "Términos de servicio",
      updated: LEGAL_UPDATED,
      intro: "MegaClick es una plataforma en desarrollo para juegos y experiencias interactivas. Al usar el sitio o enviar información, aceptas estos términos y las políticas de privacidad y cookies. Las funciones, precios, disponibilidad y regiones compatibles pueden cambiar.",
      sections: [
        { title: "1. Uso del servicio", body: "Debes usar MegaClick de forma legal y no interferir con su funcionamiento, intentar obtener acceso no autorizado ni utilizarlo para infringir derechos de terceros. Algunas funciones pueden solicitar un correo electrónico, respuestas de encuesta o comentarios." },
        { title: "2. Contenido y disponibilidad", body: "MegaClick conserva los derechos sobre su marca, software, diseño y contenido original. El contenido que envíes sigue siendo tuyo, pero otorgas los permisos necesarios para recibirlo, almacenarlo y utilizarlo según la Política de privacidad y tus consentimientos. El servicio puede modificarse, limitarse o suspenderse mientras está en desarrollo." },
        { title: "3. Cambios y contacto", body: "Los servicios de terceros y la disponibilidad regional pueden afectar algunas funciones. En la medida permitida por la ley, no garantizamos disponibilidad continua o ausencia total de errores. Nada limita derechos que no puedan excluirse legalmente. Contacto: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Política de privacidad",
      updated: LEGAL_UPDATED,
      intro: "MegaClick puede recopilar correo electrónico, respuestas de encuestas, comentarios, idioma, elecciones de consentimiento e información técnica necesaria para operar el sitio. Esta política refleja la implementación actual y puede actualizarse.",
      sections: [
        { title: "1. Uso de la información", body: "Podemos utilizar la información para enviar avisos de lanzamiento o demostración, analizar comentarios, mejorar el producto, evaluar demanda y precios, mantener calidad y seguridad y cumplir obligaciones legales. Los datos de encuestas se envían solo cuando se completa la encuesta y se acepta su uso." },
        { title: "2. Almacenamiento y proveedores", body: "Los formularios actuales envían datos a la infraestructura de Supabase mediante funciones protegidas de base de datos. Los proveedores pueden procesar información cuando sea necesario para prestar sus servicios. No vendemos la información personal enviada a MegaClick." },
        { title: "3. Derechos y contacto", body: "Según la legislación aplicable, puedes tener derechos de acceso, corrección, eliminación, limitación, oposición o retirada de consentimientos opcionales. La información se conserva durante el tiempo razonablemente necesario para sus fines y obligaciones legales. Contacto: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Política de cookies",
      updated: LEGAL_UPDATED,
      intro: "Las cookies son pequeños archivos o identificadores almacenados por el navegador. El sitio actual utiliza principalmente almacenamiento local para recordar el idioma y las preferencias de consentimiento; la analítica opcional puede utilizar cookies de terceros después de obtener consentimiento.",
      sections: [
        { title: "1. Tecnologías necesarias", body: "Podemos utilizar tecnologías necesarias para seguridad, navegación, formularios y funcionamiento básico. El idioma y las preferencias de consentimiento se guardan localmente en el navegador." },
        { title: "2. Analítica y marketing", body: "Si Google Analytics u otro servicio de analítica está configurado, sus scripts se cargan solo después del consentimiento correspondiente. El sitio actual no necesita seguimiento de marketing para funcionar; cualquier tecnología futura debe respetar las opciones de consentimiento y la legislación aplicable." },
        { title: "3. Control y cambios", body: "Puedes cambiar tus preferencias mediante la configuración de privacidad del sitio y también eliminar o bloquear cookies y almacenamiento desde el navegador. La versión vigente de esta política aparece en esta página. Contacto: megaclick.quiz@gmail.com." },
      ],
    },
  },
  fr: {
    terms: {
      title: "Conditions d’utilisation",
      updated: LEGAL_UPDATED,
      intro: "MegaClick est une plateforme en développement pour les jeux et expériences interactifs. L’utilisation du site ou l’envoi d’informations implique l’acceptation de ces conditions et des politiques de confidentialité et de cookies. Les fonctions, prix, disponibilités et régions prises en charge peuvent évoluer.",
      sections: [
        { title: "1. Utilisation", body: "Vous devez utiliser MegaClick légalement et ne pas perturber son fonctionnement, tenter un accès non autorisé ou porter atteinte aux droits d’autrui. Certaines fonctions peuvent demander une adresse e-mail, des réponses à un sondage ou des commentaires." },
        { title: "2. Contenu et disponibilité", body: "MegaClick conserve les droits sur sa marque, son logiciel, sa conception et son contenu original. Le contenu que vous envoyez reste le vôtre, mais vous accordez les autorisations nécessaires à sa réception, son stockage et son utilisation conformément à la Politique de confidentialité et à vos consentements. Le service peut être modifié, limité ou interrompu pendant son développement." },
        { title: "3. Modifications et contact", body: "Des services tiers et la disponibilité régionale peuvent affecter certaines fonctions. Dans la mesure permise par la loi, aucune disponibilité permanente ni absence totale d’erreur n’est garantie. Rien ne limite les droits légalement impératifs. Contact : megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Politique de confidentialité",
      updated: LEGAL_UPDATED,
      intro: "MegaClick peut collecter une adresse e-mail, des réponses aux sondages, des commentaires, la langue, les choix de consentement et les informations techniques nécessaires au fonctionnement du site. Cette politique reflète la mise en œuvre actuelle et peut être mise à jour.",
      sections: [
        { title: "1. Utilisation des informations", body: "Les informations peuvent servir aux notifications de lancement ou de démonstration, à l’analyse des retours, à l’amélioration du produit, à l’évaluation de la demande et des prix, à la qualité, à la sécurité et aux obligations légales. Les données d’enquête ne sont envoyées qu’après la fin du sondage et l’accord requis." },
        { title: "2. Stockage et prestataires", body: "Les formulaires actuels transmettent les données à l’infrastructure Supabase au moyen de fonctions de base de données protégées. Des prestataires peuvent traiter les informations lorsque cela est nécessaire à leurs services. Nous ne vendons pas les informations personnelles soumises à MegaClick." },
        { title: "3. Droits et contact", body: "Selon le droit applicable, vous pouvez disposer de droits d’accès, de rectification, d’effacement, de limitation, d’opposition ou de retrait des consentements facultatifs. Les informations sont conservées pendant la durée raisonnablement nécessaire à leurs finalités et aux obligations légales. Contact : megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Politique relative aux cookies",
      updated: LEGAL_UPDATED,
      intro: "Les cookies sont de petits fichiers ou identifiants stockés par le navigateur. Le site actuel utilise principalement le stockage local pour mémoriser la langue et les préférences de consentement ; l’analyse facultative peut utiliser des cookies tiers après consentement.",
      sections: [
        { title: "1. Technologies nécessaires", body: "Nous pouvons utiliser des technologies nécessaires à la sécurité, à la navigation, aux formulaires et au fonctionnement de base. La langue et les préférences de consentement sont conservées localement dans le navigateur." },
        { title: "2. Analyse et marketing", body: "Si Google Analytics ou un autre service d’analyse est configuré, ses scripts ne sont chargés qu’après le consentement correspondant. Le site actuel ne nécessite pas de suivi marketing pour fonctionner ; toute technologie future doit respecter les choix de consentement et la loi applicable." },
        { title: "3. Gestion et changements", body: "Vous pouvez modifier vos choix via les réglages de confidentialité du site et supprimer ou bloquer les cookies et le stockage depuis le navigateur. La version actuelle est publiée sur cette page. Contact : megaclick.quiz@gmail.com." },
      ],
    },
  },
  de: {
    terms: {
      title: "Nutzungsbedingungen",
      updated: LEGAL_UPDATED,
      intro: "MegaClick ist eine Plattform in Entwicklung für interaktive Spiele und Erlebnisse. Durch die Nutzung der Website oder das Übermitteln von Informationen stimmen Sie diesen Bedingungen sowie der Datenschutz- und Cookie-Richtlinie zu. Funktionen, Preise, Verfügbarkeit und unterstützte Regionen können sich ändern.",
      sections: [
        { title: "1. Nutzung", body: "Sie müssen MegaClick rechtmäßig nutzen und dürfen den Betrieb nicht stören, keinen unbefugten Zugriff versuchen und keine Rechte anderer verletzen. Einige Funktionen können eine E-Mail-Adresse, Umfrageantworten oder Feedback anfordern." },
        { title: "2. Inhalte und Verfügbarkeit", body: "MegaClick besitzt die Rechte an Marke, Software, Design und eigenen Website-Inhalten. Von Ihnen übermittelte Inhalte bleiben Ihre Inhalte; Sie erteilen jedoch die erforderlichen Rechte für Empfang, Speicherung und Nutzung gemäß Datenschutzerklärung und Ihren Einwilligungen. Während der Entwicklung können Funktionen geändert, eingeschränkt oder eingestellt werden." },
        { title: "3. Änderungen und Kontakt", body: "Drittanbieter und regionale Verfügbarkeit können Funktionen beeinflussen. Soweit gesetzlich zulässig, wird keine dauerhafte Verfügbarkeit oder völlige Fehlerfreiheit zugesichert. Gesetzlich unverzichtbare Rechte bleiben bestehen. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Datenschutzerklärung",
      updated: LEGAL_UPDATED,
      intro: "MegaClick kann E-Mail-Adresse, Umfrageantworten, Feedback, Sprache, Einwilligungsentscheidungen und für den Betrieb der Website erforderliche technische Informationen erfassen. Diese Erklärung beschreibt die aktuelle Implementierung und kann aktualisiert werden.",
      sections: [
        { title: "1. Verwendung", body: "Informationen können für Start- und Demo-Benachrichtigungen, Feedbackanalyse, Produktverbesserung, Nachfrage- und Preisbewertung, Qualität, Sicherheit und gesetzliche Pflichten verwendet werden. Umfragedaten werden nur übermittelt, wenn die Umfrage abgeschlossen und die erforderliche Einwilligung erteilt wurde." },
        { title: "2. Speicherung und Anbieter", body: "Die aktuellen Formulare übermitteln Daten über geschützte Datenbankfunktionen an die Supabase-Infrastruktur. Dienstleister können Informationen verarbeiten, soweit dies für ihre Leistungen erforderlich ist. Wir verkaufen keine an MegaClick übermittelten personenbezogenen Daten." },
        { title: "3. Rechte und Kontakt", body: "Je nach anwendbarem Recht können Sie Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch oder Widerruf optionaler Einwilligungen haben. Informationen werden so lange aufbewahrt, wie es für ihre Zwecke und gesetzliche Pflichten angemessen erforderlich ist. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Cookie-Richtlinie",
      updated: LEGAL_UPDATED,
      intro: "Cookies sind kleine Dateien oder Kennungen, die im Browser gespeichert werden. Die aktuelle Website verwendet hauptsächlich lokalen Browser-Speicher für Sprache und Einwilligungseinstellungen; optionale Analyse kann nach Einwilligung Cookies oder ähnliche Technologien von Drittanbietern verwenden.",
      sections: [
        { title: "1. Notwendige Technologien", body: "Wir können notwendige Technologien für Sicherheit, Navigation, Formulare und den grundlegenden Betrieb verwenden. Sprache und Einwilligungseinstellungen werden lokal im Browser gespeichert." },
        { title: "2. Analyse und Marketing", body: "Wenn Google Analytics oder ein anderer Analysedienst konfiguriert ist, werden dessen Skripte erst nach entsprechender Einwilligung geladen. Die aktuelle Website benötigt kein Marketing-Tracking für ihren Betrieb; künftige Technologien müssen Einwilligungsentscheidungen und geltendes Recht beachten." },
        { title: "3. Verwaltung und Änderungen", body: "Sie können Einwilligungen über die Datenschutzeinstellungen der Website ändern und Cookies oder lokalen Speicher über den Browser löschen oder blockieren. Die aktuelle Version steht auf dieser Seite. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
  },
  ar: {
    terms: {
      title: "شروط الاستخدام",
      updated: LEGAL_UPDATED,
      intro: "MegaClick منصة قيد التطوير للألعاب والتجارب التفاعلية. باستخدام الموقع أو إرسال المعلومات، فإنك توافق على هذه الشروط وسياسة الخصوصية وملفات تعريف الارتباط. قد تتغير الميزات والأسعار والتوافر والمناطق المدعومة.",
      sections: [
        { title: "1. الاستخدام", body: "يجب استخدام MegaClick بطريقة قانونية، ويحظر تعطيل الخدمة أو محاولة الوصول غير المصرح به أو انتهاك حقوق الآخرين. قد تطلب بعض الميزات عنوان البريد الإلكتروني أو إجابات الاستبيان أو الملاحظات." },
        { title: "2. المحتوى والتوافر", body: "تحتفظ MegaClick بحقوق الاسم والعلامة والبرمجيات والتصميم ومحتوى الموقع الأصلي. يبقى المحتوى الذي ترسله ملكاً لك، مع منح MegaClick الصلاحيات اللازمة لاستلامه وتخزينه واستخدامه وفق سياسة الخصوصية والموافقات التي تقدمها. قد تتغير الميزات أو تتوقف أثناء التطوير." },
        { title: "3. التغييرات والتواصل", body: "قد تؤثر خدمات الجهات الخارجية والتوافر الإقليمي في بعض الميزات. بالقدر الذي يسمح به القانون، لا نضمن التوافر المستمر أو خلو الخدمة من الأخطاء. لا تحد هذه الشروط من الحقوق التي لا يجوز استبعادها قانوناً. للتواصل: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "سياسة الخصوصية",
      updated: LEGAL_UPDATED,
      intro: "قد تجمع MegaClick عنوان البريد الإلكتروني وإجابات الاستبيانات والملاحظات واللغة واختيارات الموافقة والمعلومات التقنية اللازمة لتشغيل الموقع. تعكس هذه السياسة التنفيذ الحالي وقد يتم تحديثها.",
      sections: [
        { title: "1. استخدام المعلومات", body: "قد نستخدم المعلومات لإرسال تحديثات الإطلاق أو العرض التجريبي، وتحليل الملاحظات، وتحسين المنتج، وتقييم الطلب والأسعار، والحفاظ على الجودة والأمان والامتثال للالتزامات القانونية. لا تُرسل بيانات الاستبيان إلا بعد إكماله وتقديم الموافقة المطلوبة." },
        { title: "2. التخزين ومقدمو الخدمات", body: "ترسل النماذج الحالية البيانات إلى بنية Supabase التحتية عبر وظائف قاعدة بيانات محمية. قد يعالج مقدمو الخدمات المعلومات عندما يكون ذلك ضرورياً لتقديم خدماتهم. لا نبيع المعلومات الشخصية المرسلة إلى MegaClick." },
        { title: "3. الحقوق والتواصل", body: "وفقاً للقانون المطبق، قد تكون لك حقوق الوصول والتصحيح والحذف وتقييد المعالجة والاعتراض وسحب الموافقات الاختيارية. نحتفظ بالمعلومات للمدة المعقولة اللازمة لأغراضها والالتزامات القانونية. للتواصل: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "سياسة ملفات تعريف الارتباط",
      updated: LEGAL_UPDATED,
      intro: "ملفات تعريف الارتباط هي ملفات أو معرّفات صغيرة يخزنها المتصفح. يستخدم الموقع حالياً بشكل أساسي التخزين المحلي لحفظ اللغة وتفضيلات الموافقة؛ وقد تستخدم التحليلات الاختيارية ملفات تعريف ارتباط أو تقنيات مشابهة بعد الحصول على الموافقة.",
      sections: [
        { title: "1. التقنيات الضرورية", body: "قد نستخدم تقنيات ضرورية للأمان والتنقل والنماذج وتشغيل الموقع الأساسي. يتم حفظ اللغة وتفضيلات الموافقة محلياً في المتصفح." },
        { title: "2. التحليلات والتسويق", body: "إذا تم إعداد Google Analytics أو خدمة تحليلات أخرى، فلن يتم تحميل نصوص التحليلات إلا بعد موافقة التحليلات. لا يحتاج التنفيذ الحالي إلى تتبع تسويقي لتشغيل الموقع؛ وأي تقنية مستقبلية يجب أن تحترم اختيارات الموافقة والقانون." },
        { title: "3. الإدارة والتغييرات", body: "يمكنك تغيير اختيارات الموافقة من إعدادات الخصوصية في الموقع، كما يمكنك حذف أو حظر ملفات تعريف الارتباط والتخزين المحلي من إعدادات المتصفح. النسخة الحالية منشورة في هذه الصفحة. للتواصل: megaclick.quiz@gmail.com." },
      ],
    },
  },
  zh: {
    terms: {
      title: "服务条款",
      updated: LEGAL_UPDATED,
      intro: "MegaClick 是一个正在开发中的互动游戏和体验平台。使用网站或提交信息即表示你同意本条款以及隐私和 Cookie 政策。功能、价格、可用性和支持地区可能发生变化。",
      sections: [
        { title: "1. 网站使用", body: "你应以合法方式使用 MegaClick，不得干扰服务、尝试未经授权的访问或侵犯他人权利。部分功能可能要求提供电子邮件、问卷回答或反馈。" },
        { title: "2. 内容与可用性", body: "MegaClick 对其名称、品牌、软件、设计和原创网站内容拥有相应权利。你提交的内容仍归你所有，但你授予 MegaClick 为接收、存储和按照隐私政策及你的同意使用这些内容所必需的权限。开发期间功能可能改变、受限或停止。" },
        { title: "3. 变更与联系", body: "第三方服务和地区可用性可能影响部分功能。在法律允许的范围内，我们不保证服务始终可用或完全无错误。本条款不限制法律不得排除的权利。联系：megaclick.quiz@gmail.com。" },
      ],
    },
    privacy: {
      title: "隐私政策",
      updated: LEGAL_UPDATED,
      intro: "MegaClick 可能收集电子邮件、问卷回答、反馈、语言、同意选择以及运行网站所需的技术信息。本政策基于当前网站实现，并可能随着服务发展而更新。",
      sections: [
        { title: "1. 信息用途", body: "我们可能使用信息来发送上线或演示通知、分析反馈、改进产品、评估需求和价格、维护质量与安全以及履行法律义务。只有在完成问卷并提供所需同意后，问卷数据才会提交。" },
        { title: "2. 存储与服务商", body: "当前表单通过受保护的数据库函数将数据提交至 Supabase 基础设施。服务商可能在提供相关服务所需的范围内处理信息。我们不会出售提交给 MegaClick 的个人信息。" },
        { title: "3. 权利与联系", body: "根据适用法律，你可能拥有访问、更正、删除、限制处理、反对处理或撤回可选同意的权利。我们会在实现收集目的和履行法律义务所合理需要的期限内保存信息。联系：megaclick.quiz@gmail.com。" },
      ],
    },
    cookies: {
      title: "Cookie 政策",
      updated: LEGAL_UPDATED,
      intro: "Cookie 是浏览器保存的小型文件或标识符。当前网站主要使用本地浏览器存储来记住语言和同意偏好；在获得同意后，可选分析可能使用第三方 Cookie 或类似技术。",
      sections: [
        { title: "1. 必要技术", body: "我们可能使用网站运行、安全、导航和表单所必需的技术。语言和同意偏好会保存在浏览器的本地存储中。" },
        { title: "2. 分析与营销", body: "如果网站配置了 Google Analytics 或其他分析服务，分析脚本只会在获得相应同意后加载。当前网站运行不需要营销跟踪；未来增加的技术应遵守同意选择和适用法律。" },
        { title: "3. 管理与变更", body: "你可以通过网站的隐私设置修改同意选择，也可以在浏览器中删除或阻止 Cookie 和本地存储。当前版本发布在本页面。联系：megaclick.quiz@gmail.com。" },
      ],
    },
  },
  ja: {
    terms: {
      title: "利用規約",
      updated: LEGAL_UPDATED,
      intro: "MegaClickはインタラクティブなゲームや体験のための開発中のプラットフォームです。サイトの利用または情報の送信により、本規約およびプライバシー・Cookieポリシーに同意したものとします。機能、価格、提供地域、利用可能性は変更される場合があります。",
      sections: [
        { title: "1. 利用", body: "MegaClickは適法な目的で利用し、サービスの妨害、不正アクセスの試み、第三者の権利侵害を行わないでください。一部の機能ではメールアドレス、アンケート回答、フィードバックを求める場合があります。" },
        { title: "2. コンテンツと提供状況", body: "MegaClickの名称、ブランド、ソフトウェア、デザイン、オリジナルコンテンツに関する権利はMegaClickまたは権利者に帰属します。送信したコンテンツの権利はあなたに残りますが、プライバシーポリシーと同意に従って受信、保存、利用するために必要な権限をMegaClickに付与します。開発中は機能が変更・制限・終了される場合があります。" },
        { title: "3. 変更と連絡", body: "第三者サービスや地域による提供状況が機能に影響する場合があります。法律で許される範囲で、常時利用可能であることや完全にエラーがないことを保証しません。法的に排除できない権利を制限するものではありません。連絡先：megaclick.quiz@gmail.com。" },
      ],
    },
    privacy: {
      title: "プライバシーポリシー",
      updated: LEGAL_UPDATED,
      intro: "MegaClickは、メールアドレス、アンケート回答、フィードバック、言語、同意の選択、サイト運営に必要な技術情報を収集する場合があります。本ポリシーは現在の実装を基にしており、サービスの発展に伴い更新される場合があります。",
      sections: [
        { title: "1. 利用目的", body: "情報は、ローンチやデモの通知、フィードバック分析、製品改善、需要や価格の評価、品質・安全性の維持、法的義務への対応に利用する場合があります。アンケートデータは、アンケートを完了し必要な同意を提供した場合にのみ送信されます。" },
        { title: "2. 保存とサービス提供者", body: "現在のフォームは保護されたデータベース関数を通じてSupabaseのインフラにデータを送信します。サービス提供者はサービス提供に必要な範囲で情報を処理する場合があります。MegaClickに送信された個人情報を販売することはありません。" },
        { title: "3. 権利と連絡", body: "適用法により、アクセス、訂正、削除、処理の制限、異議申立て、任意の同意の撤回などの権利を有する場合があります。情報は目的達成と法的義務のために合理的に必要な期間保持します。連絡先：megaclick.quiz@gmail.com。" },
      ],
    },
    cookies: {
      title: "Cookieポリシー",
      updated: LEGAL_UPDATED,
      intro: "Cookieはブラウザに保存される小さなファイルまたは識別子です。現在のサイトは主に言語と同意設定を記憶するためにブラウザのローカルストレージを使用し、同意後の任意分析では第三者のCookie等を使用する場合があります。",
      sections: [
        { title: "1. 必要な技術", body: "安全性、ナビゲーション、フォーム、基本的なサイト機能に必要な技術を使用する場合があります。言語と同意設定はブラウザのローカルストレージに保存されます。" },
        { title: "2. 分析とマーケティング", body: "Google Analytics等の分析サービスが設定されている場合、分析スクリプトは分析への同意後にのみ読み込まれます。現在のサイトはマーケティング追跡を必要としません。将来の技術も同意の選択と適用法に従う必要があります。" },
        { title: "3. 管理と変更", body: "サイトのプライバシー設定から同意を変更でき、ブラウザ設定からCookieやローカルストレージを削除・ブロックできます。最新版は本ページに掲載します。連絡先：megaclick.quiz@gmail.com。" },
      ],
    },
  },
  ko: {
    terms: {
      title: "이용약관",
      updated: LEGAL_UPDATED,
      intro: "MegaClick은 인터랙티브 게임과 경험을 위한 개발 중인 플랫폼입니다. 사이트를 이용하거나 정보를 제출하면 본 약관과 개인정보 및 쿠키 정책에 동의하는 것입니다. 기능, 가격, 제공 지역 및 이용 가능성은 변경될 수 있습니다.",
      sections: [
        { title: "1. 이용", body: "MegaClick을 합법적으로 사용하고 서비스 방해, 무단 접근 시도 또는 타인의 권리 침해를 해서는 안 됩니다. 일부 기능은 이메일 주소, 설문 답변 또는 피드백을 요청할 수 있습니다." },
        { title: "2. 콘텐츠와 제공", body: "MegaClick의 이름, 브랜드, 소프트웨어, 디자인 및 원본 콘텐츠에 관한 권리는 MegaClick 또는 권리자에게 있습니다. 제출한 콘텐츠의 권리는 귀하에게 남지만 개인정보 처리방침과 동의에 따라 수신·보관·사용하는 데 필요한 권한을 MegaClick에 부여합니다. 개발 중 기능은 변경·제한·중단될 수 있습니다." },
        { title: "3. 변경 및 문의", body: "제3자 서비스와 지역별 제공 여부가 기능에 영향을 줄 수 있습니다. 법이 허용하는 범위에서 항상 이용 가능하거나 오류가 없음을 보장하지 않습니다. 법적으로 배제할 수 없는 권리는 제한되지 않습니다. 문의: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "개인정보 처리방침",
      updated: LEGAL_UPDATED,
      intro: "MegaClick은 이메일 주소, 설문 답변, 피드백, 언어, 동의 선택 및 사이트 운영에 필요한 기술 정보를 수집할 수 있습니다. 본 방침은 현재 구현을 기준으로 하며 서비스가 발전함에 따라 변경될 수 있습니다.",
      sections: [
        { title: "1. 이용 목적", body: "정보는 출시 및 데모 알림, 피드백 분석, 제품 개선, 수요와 가격 평가, 품질 및 보안 유지, 법적 의무 이행에 사용될 수 있습니다. 설문 데이터는 설문을 완료하고 필요한 동의를 제공한 경우에만 제출됩니다." },
        { title: "2. 보관 및 서비스 제공자", body: "현재 양식은 보호된 데이터베이스 함수를 통해 Supabase 인프라로 데이터를 전송합니다. 서비스 제공자는 서비스 제공에 필요한 범위에서 정보를 처리할 수 있습니다. MegaClick에 제출된 개인정보를 판매하지 않습니다." },
        { title: "3. 권리 및 문의", body: "적용 법률에 따라 열람, 정정, 삭제, 처리 제한, 이의 제기 또는 선택적 동의 철회의 권리가 있을 수 있습니다. 정보는 목적 달성과 법적 의무에 합리적으로 필요한 기간 동안 보관됩니다. 문의: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "쿠키 정책",
      updated: LEGAL_UPDATED,
      intro: "쿠키는 브라우저에 저장되는 작은 파일 또는 식별자입니다. 현재 사이트는 언어와 동의 설정을 기억하기 위해 주로 로컬 저장소를 사용하며, 동의 후 선택적 분석에서 제3자 쿠키 또는 유사 기술을 사용할 수 있습니다.",
      sections: [
        { title: "1. 필수 기술", body: "보안, 탐색, 양식 및 기본적인 사이트 운영에 필요한 기술을 사용할 수 있습니다. 언어와 동의 설정은 브라우저의 로컬 저장소에 보관됩니다." },
        { title: "2. 분석 및 마케팅", body: "Google Analytics 등의 분석 서비스가 설정된 경우 분석 스크립트는 분석 동의 후에만 로드됩니다. 현재 사이트는 마케팅 추적 없이도 작동하며, 향후 기술은 동의 선택과 관련 법률을 준수해야 합니다." },
        { title: "3. 관리 및 변경", body: "사이트의 개인정보 설정에서 동의를 변경할 수 있으며 브라우저 설정에서 쿠키와 로컬 저장소를 삭제하거나 차단할 수 있습니다. 최신 버전은 이 페이지에 게시됩니다. 문의: megaclick.quiz@gmail.com." },
      ],
    },
  },
  pt: {
    terms: {
      title: "Termos de Serviço",
      updated: LEGAL_UPDATED,
      intro: "A MegaClick é uma plataforma em desenvolvimento para jogos e experiências interativas. Ao usar o site ou enviar informações, você concorda com estes termos e com as políticas de privacidade e cookies. Recursos, preços, disponibilidade e regiões suportadas podem mudar.",
      sections: [
        { title: "1. Uso", body: "Você deve usar a MegaClick de forma legal e não pode interferir no serviço, tentar acesso não autorizado ou violar direitos de terceiros. Alguns recursos podem solicitar e-mail, respostas de pesquisa ou feedback." },
        { title: "2. Conteúdo e disponibilidade", body: "A MegaClick mantém os direitos sobre sua marca, software, design e conteúdo original. O conteúdo enviado continua sendo seu, mas você concede as permissões necessárias para recebê-lo, armazená-lo e usá-lo conforme a Política de Privacidade e seus consentimentos. Recursos podem ser alterados, limitados ou encerrados durante o desenvolvimento." },
        { title: "3. Alterações e contato", body: "Serviços de terceiros e disponibilidade regional podem afetar recursos. Na medida permitida pela lei, não garantimos disponibilidade contínua ou ausência total de erros. Direitos que não podem ser excluídos por lei permanecem. Contato: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Política de Privacidade",
      updated: LEGAL_UPDATED,
      intro: "A MegaClick pode coletar e-mail, respostas de pesquisas, feedback, idioma, escolhas de consentimento e informações técnicas necessárias ao funcionamento do site. Esta política reflete a implementação atual e pode ser atualizada.",
      sections: [
        { title: "1. Uso das informações", body: "As informações podem ser usadas para avisos de lançamento e demonstração, análise de feedback, melhoria do produto, avaliação de demanda e preços, qualidade, segurança e obrigações legais. Dados de pesquisa só são enviados quando a pesquisa é concluída e o consentimento exigido é fornecido." },
        { title: "2. Armazenamento e fornecedores", body: "Os formulários atuais enviam dados à infraestrutura da Supabase por funções protegidas de banco de dados. Fornecedores podem processar informações quando necessário para prestar seus serviços. Não vendemos informações pessoais enviadas à MegaClick." },
        { title: "3. Direitos e contato", body: "Conforme a lei aplicável, você pode ter direitos de acesso, correção, exclusão, limitação, oposição ou retirada de consentimentos opcionais. As informações são mantidas pelo período razoavelmente necessário para suas finalidades e obrigações legais. Contato: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Política de Cookies",
      updated: LEGAL_UPDATED,
      intro: "Cookies são pequenos arquivos ou identificadores armazenados pelo navegador. O site atual usa principalmente armazenamento local para lembrar idioma e preferências de consentimento; análises opcionais podem usar cookies de terceiros após o consentimento.",
      sections: [
        { title: "1. Tecnologias necessárias", body: "Podemos usar tecnologias necessárias para segurança, navegação, formulários e funcionamento básico. O idioma e as preferências de consentimento são armazenados localmente no navegador." },
        { title: "2. Análise e marketing", body: "Se Google Analytics ou outro serviço de análise estiver configurado, os scripts de análise só serão carregados após o consentimento correspondente. O site atual não precisa de rastreamento de marketing para funcionar; tecnologias futuras devem respeitar o consentimento e a legislação." },
        { title: "3. Controle e alterações", body: "Você pode alterar suas escolhas nas configurações de privacidade do site e excluir ou bloquear cookies e armazenamento local nas configurações do navegador. A versão atual está nesta página. Contato: megaclick.quiz@gmail.com." },
      ],
    },
  },
  it: {
    terms: {
      title: "Termini di Servizio",
      updated: LEGAL_UPDATED,
      intro: "MegaClick è una piattaforma in sviluppo per giochi ed esperienze interattive. Utilizzando il sito o inviando informazioni, accetti questi termini e le policy su privacy e cookie. Funzioni, prezzi, disponibilità e regioni supportate possono cambiare.",
      sections: [
        { title: "1. Utilizzo", body: "Devi usare MegaClick in modo lecito e non interferire con il servizio, tentare accessi non autorizzati o violare i diritti altrui. Alcune funzioni possono richiedere e-mail, risposte ai sondaggi o feedback." },
        { title: "2. Contenuti e disponibilità", body: "MegaClick conserva i diritti su marchio, software, design e contenuti originali. Il contenuto che invii resta tuo, ma concedi le autorizzazioni necessarie per riceverlo, conservarlo e utilizzarlo secondo l'Informativa sulla Privacy e i consensi forniti. Le funzioni possono essere modificate, limitate o interrotte durante lo sviluppo." },
        { title: "3. Modifiche e contatto", body: "Servizi di terze parti e disponibilità regionali possono influire sulle funzioni. Nei limiti consentiti dalla legge, non garantiamo disponibilità continua o assenza completa di errori. Restano validi i diritti che non possono essere esclusi. Contatto: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Informativa sulla Privacy",
      updated: LEGAL_UPDATED,
      intro: "MegaClick può raccogliere e-mail, risposte ai sondaggi, feedback, lingua, scelte di consenso e informazioni tecniche necessarie al funzionamento del sito. Questa informativa riflette l'implementazione attuale e può essere aggiornata.",
      sections: [
        { title: "1. Utilizzo delle informazioni", body: "Le informazioni possono essere usate per notifiche di lancio e demo, analisi dei feedback, miglioramento del prodotto, valutazione della domanda e dei prezzi, qualità, sicurezza e obblighi legali. I dati del sondaggio vengono inviati solo dopo il completamento e il consenso richiesto." },
        { title: "2. Conservazione e fornitori", body: "I moduli attuali inviano i dati all'infrastruttura Supabase tramite funzioni di database protette. I fornitori possono trattare informazioni quando necessario per i loro servizi. Non vendiamo le informazioni personali inviate a MegaClick." },
        { title: "3. Diritti e contatto", body: "In base alla legge applicabile potresti avere diritti di accesso, rettifica, cancellazione, limitazione, opposizione o revoca dei consensi facoltativi. Conserviamo le informazioni per il periodo ragionevolmente necessario alle finalità e agli obblighi di legge. Contatto: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Informativa sui Cookie",
      updated: LEGAL_UPDATED,
      intro: "I cookie sono piccoli file o identificatori salvati dal browser. Il sito attuale utilizza soprattutto l'archiviazione locale per ricordare lingua e preferenze di consenso; l'analisi facoltativa può usare cookie di terze parti dopo il consenso.",
      sections: [
        { title: "1. Tecnologie necessarie", body: "Possiamo usare tecnologie necessarie per sicurezza, navigazione, moduli e funzionamento di base. Lingua e preferenze di consenso sono conservate localmente nel browser." },
        { title: "2. Analisi e marketing", body: "Se Google Analytics o un altro servizio di analisi è configurato, gli script vengono caricati solo dopo il consenso all'analisi. Il sito attuale non richiede tracciamento marketing per funzionare; eventuali tecnologie future devono rispettare consenso e legge." },
        { title: "3. Gestione e modifiche", body: "Puoi modificare le scelte nelle impostazioni privacy del sito e cancellare o bloccare cookie e archiviazione locale nelle impostazioni del browser. La versione attuale è pubblicata in questa pagina. Contatto: megaclick.quiz@gmail.com." },
      ],
    },
  },
  ru: {
    terms: {
      title: "Условия использования",
      updated: LEGAL_UPDATED,
      intro: "MegaClick — платформа в разработке для интерактивных игр и впечатлений. Используя сайт или отправляя информацию, вы соглашаетесь с этими условиями, политикой конфиденциальности и политикой cookies. Функции, цены, доступность и поддерживаемые регионы могут меняться.",
      sections: [
        { title: "1. Использование", body: "Используйте MegaClick законно и не нарушайте работу сервиса, не пытайтесь получить несанкционированный доступ и не нарушайте права других лиц. Некоторые функции могут запрашивать email, ответы на опрос или отзывы." },
        { title: "2. Контент и доступность", body: "MegaClick сохраняет права на название, бренд, программное обеспечение, дизайн и оригинальный контент сайта. Права на отправленный вами контент остаются у вас, но вы предоставляете необходимые разрешения для получения, хранения и использования такого контента согласно Политике конфиденциальности и вашим согласиям. В период разработки функции могут изменяться, ограничиваться или прекращаться." },
        { title: "3. Изменения и связь", body: "Сторонние сервисы и региональная доступность могут влиять на функции. В пределах, разрешённых законом, мы не гарантируем постоянную доступность или полное отсутствие ошибок. Права, которые нельзя исключить по закону, сохраняются. Контакт: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Политика конфиденциальности",
      updated: LEGAL_UPDATED,
      intro: "MegaClick может собирать email, ответы на опросы, отзывы, язык, выбор согласий и техническую информацию, необходимую для работы сайта. Политика отражает текущую реализацию и может обновляться.",
      sections: [
        { title: "1. Использование информации", body: "Информация может использоваться для уведомлений о запуске и демо, анализа отзывов, улучшения продукта, оценки спроса и цен, качества, безопасности и выполнения закона. Данные опроса отправляются только после его завершения и предоставления требуемого согласия." },
        { title: "2. Хранение и поставщики", body: "Текущие формы передают данные в инфраструктуру Supabase через защищённые функции базы данных. Поставщики могут обрабатывать информацию в объёме, необходимом для оказания услуг. Мы не продаём персональные данные, отправленные MegaClick." },
        { title: "3. Права и связь", body: "В зависимости от применимого закона у вас могут быть права на доступ, исправление, удаление, ограничение обработки, возражение или отзыв необязательного согласия. Информация хранится разумно необходимый срок для целей обработки и выполнения закона. Контакт: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Политика cookies",
      updated: LEGAL_UPDATED,
      intro: "Cookies — небольшие файлы или идентификаторы, сохраняемые браузером. Текущий сайт в основном использует локальное хранилище для языка и настроек согласия; необязательная аналитика после согласия может использовать cookies или похожие технологии третьих сторон.",
      sections: [
        { title: "1. Необходимые технологии", body: "Мы можем использовать технологии, необходимые для безопасности, навигации, форм и базовой работы сайта. Язык и настройки согласия сохраняются локально в браузере." },
        { title: "2. Аналитика и маркетинг", body: "Если настроен Google Analytics или другой аналитический сервис, его скрипты загружаются только после соответствующего согласия. Текущему сайту не нужен маркетинговый трекинг для работы; будущие технологии должны учитывать согласие и закон." },
        { title: "3. Управление и изменения", body: "Вы можете изменить согласия через настройки конфиденциальности сайта, а также удалить или заблокировать cookies и локальное хранилище в браузере. Актуальная версия опубликована на этой странице. Контакт: megaclick.quiz@gmail.com." },
      ],
    },
  },
  hi: {
    terms: {
      title: "सेवा की शर्तें",
      updated: LEGAL_UPDATED,
      intro: "MegaClick इंटरैक्टिव गेम और अनुभवों के लिए विकासाधीन प्लेटफ़ॉर्म है। साइट का उपयोग या जानकारी भेजना इन शर्तों तथा गोपनीयता और कुकी नीतियों की स्वीकृति है। सुविधाएँ, कीमतें, उपलब्धता और समर्थित क्षेत्र बदल सकते हैं।",
      sections: [
        { title: "1. उपयोग", body: "MegaClick का उपयोग कानूनी तरीके से करें और सेवा में बाधा, अनधिकृत पहुँच का प्रयास या दूसरों के अधिकारों का उल्लंघन न करें। कुछ सुविधाएँ ईमेल, सर्वे उत्तर या प्रतिक्रिया मांग सकती हैं।" },
        { title: "2. सामग्री और उपलब्धता", body: "MegaClick के नाम, ब्रांड, सॉफ्टवेयर, डिजाइन और मूल सामग्री के अधिकार MegaClick या उसके लाइसेंसदाताओं के हैं। आपकी भेजी सामग्री आपके पास रहती है, लेकिन गोपनीयता नीति और आपकी सहमति के अनुसार उसे प्राप्त, संग्रहीत और उपयोग करने के लिए आवश्यक अनुमति MegaClick को मिलती है। विकास के दौरान सुविधाएँ बदली, सीमित या बंद हो सकती हैं।" },
        { title: "3. बदलाव और संपर्क", body: "तीसरे पक्ष की सेवाएँ और क्षेत्रीय उपलब्धता कुछ सुविधाओं को प्रभावित कर सकती हैं। कानून की अनुमति तक हम निरंतर उपलब्धता या पूर्ण त्रुटिहीनता की गारंटी नहीं देते। कानूनी रूप से अनिवार्य अधिकार बने रहते हैं। संपर्क: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "गोपनीयता नीति",
      updated: LEGAL_UPDATED,
      intro: "MegaClick ईमेल, सर्वे उत्तर, प्रतिक्रिया, भाषा, सहमति विकल्प और वेबसाइट चलाने के लिए आवश्यक तकनीकी जानकारी एकत्र कर सकता है। यह नीति वर्तमान कार्यान्वयन पर आधारित है और सेवा के विकास के साथ बदल सकती है।",
      sections: [
        { title: "1. जानकारी का उपयोग", body: "जानकारी का उपयोग लॉन्च या डेमो सूचनाओं, प्रतिक्रिया विश्लेषण, उत्पाद सुधार, मांग और मूल्यांकन, गुणवत्ता, सुरक्षा तथा कानूनी दायित्वों के लिए किया जा सकता है। सर्वे डेटा तभी भेजा जाता है जब सर्वे पूरा हो और आवश्यक सहमति दी गई हो।" },
        { title: "2. भंडारण और सेवा प्रदाता", body: "वर्तमान फॉर्म सुरक्षित डेटाबेस फ़ंक्शनों के माध्यम से Supabase अवसंरचना को डेटा भेजते हैं। सेवा प्रदाता अपनी सेवाएँ देने के लिए आवश्यक सीमा तक जानकारी संसाधित कर सकते हैं। MegaClick को भेजी गई व्यक्तिगत जानकारी हम बेचते नहीं हैं।" },
        { title: "3. अधिकार और संपर्क", body: "लागू कानून के अनुसार आपको पहुँच, सुधार, हटाने, प्रसंस्करण सीमित करने, आपत्ति या वैकल्पिक सहमति वापस लेने के अधिकार हो सकते हैं। जानकारी को उसके उद्देश्यों और कानूनी दायित्वों के लिए उचित अवधि तक रखा जाता है। संपर्क: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "कुकी नीति",
      updated: LEGAL_UPDATED,
      intro: "कुकी ब्राउज़र में संग्रहीत छोटी फ़ाइलें या पहचानकर्ता हैं। वर्तमान साइट मुख्य रूप से भाषा और सहमति प्राथमिकताओं के लिए स्थानीय स्टोरेज का उपयोग करती है; सहमति के बाद वैकल्पिक विश्लेषण तीसरे पक्ष की कुकी या समान तकनीक का उपयोग कर सकता है।",
      sections: [
        { title: "1. आवश्यक तकनीक", body: "सुरक्षा, नेविगेशन, फ़ॉर्म और मूल साइट संचालन के लिए आवश्यक तकनीकों का उपयोग किया जा सकता है। भाषा और सहमति विकल्प ब्राउज़र में स्थानीय रूप से संग्रहीत होते हैं।" },
        { title: "2. विश्लेषण और मार्केटिंग", body: "यदि Google Analytics या कोई अन्य विश्लेषण सेवा कॉन्फ़िगर है, तो संबंधित सहमति के बाद ही उसके स्क्रिप्ट लोड होते हैं। वर्तमान साइट को मार्केटिंग ट्रैकिंग की आवश्यकता नहीं है; भविष्य की तकनीकों को सहमति और लागू कानून का पालन करना होगा।" },
        { title: "3. नियंत्रण और बदलाव", body: "आप साइट की गोपनीयता सेटिंग से सहमति बदल सकते हैं और ब्राउज़र से कुकी तथा स्थानीय स्टोरेज हटा या ब्लॉक कर सकते हैं। वर्तमान संस्करण इस पृष्ठ पर है। संपर्क: megaclick.quiz@gmail.com." },
      ],
    },
  },
  tr: {
    terms: {
      title: "Kullanım Koşulları",
      updated: LEGAL_UPDATED,
      intro: "MegaClick, etkileşimli oyunlar ve deneyimler için geliştirilmekte olan bir platformdur. Siteyi kullanarak veya bilgi göndererek bu koşulları, gizlilik ve çerez politikalarını kabul edersiniz. Özellikler, fiyatlar, kullanılabilirlik ve desteklenen bölgeler değişebilir.",
      sections: [
        { title: "1. Kullanım", body: "MegaClick'i yasal şekilde kullanmalı; hizmeti bozma, yetkisiz erişim girişimi veya başkalarının haklarını ihlal etme eylemlerinde bulunmamalısınız. Bazı özellikler e-posta, anket yanıtları veya geri bildirim isteyebilir." },
        { title: "2. İçerik ve kullanılabilirlik", body: "MegaClick adı, markası, yazılımı, tasarımı ve özgün site içeriği üzerindeki hakları korur. Gönderdiğiniz içerik size ait kalır; ancak Gizlilik Politikası ve verdiğiniz izinler doğrultusunda içeriği almak, saklamak ve kullanmak için gerekli izinleri MegaClick'e verirsiniz. Geliştirme sırasında özellikler değiştirilebilir, sınırlandırılabilir veya kaldırılabilir." },
        { title: "3. Değişiklikler ve iletişim", body: "Üçüncü taraf hizmetleri ve bölgesel kullanılabilirlik bazı özellikleri etkileyebilir. Yasaların izin verdiği ölçüde sürekli kullanılabilirlik veya tamamen hatasız çalışma garanti edilmez. Kanunen hariç tutulamayacak haklar saklıdır. İletişim: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Gizlilik Politikası",
      updated: LEGAL_UPDATED,
      intro: "MegaClick e-posta adresi, anket yanıtları, geri bildirim, dil, onay tercihleri ve sitenin çalışması için gerekli teknik bilgileri toplayabilir. Bu politika mevcut uygulamayı yansıtır ve hizmet geliştikçe güncellenebilir.",
      sections: [
        { title: "1. Bilgilerin kullanımı", body: "Bilgiler lansman veya demo bildirimleri, geri bildirim analizi, ürün geliştirme, talep ve fiyat değerlendirmesi, kalite, güvenlik ve yasal yükümlülükler için kullanılabilir. Anket verileri yalnızca anket tamamlanıp gerekli onay verildiğinde gönderilir." },
        { title: "2. Saklama ve hizmet sağlayıcılar", body: "Mevcut formlar verileri korumalı veritabanı işlevleri aracılığıyla Supabase altyapısına gönderir. Hizmet sağlayıcılar hizmetlerini sunmak için gerekli ölçüde bilgileri işleyebilir. MegaClick'e gönderilen kişisel bilgileri satmıyoruz." },
        { title: "3. Haklar ve iletişim", body: "Uygulanabilir hukuka göre erişim, düzeltme, silme, işlemeyi kısıtlama, itiraz veya isteğe bağlı onayı geri çekme haklarınız olabilir. Bilgiler amaçları ve yasal yükümlülükler için makul ölçüde gerekli süre boyunca saklanır. İletişim: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Çerez Politikası",
      updated: LEGAL_UPDATED,
      intro: "Çerezler tarayıcıda saklanan küçük dosyalar veya tanımlayıcılardır. Mevcut site dil ve onay tercihlerini hatırlamak için esas olarak yerel depolama kullanır; isteğe bağlı analiz, onaydan sonra üçüncü taraf çerezleri veya benzer teknolojileri kullanabilir.",
      sections: [
        { title: "1. Gerekli teknolojiler", body: "Güvenlik, gezinme, formlar ve temel site işlevleri için gerekli teknolojiler kullanılabilir. Dil ve onay tercihleri tarayıcıda yerel olarak saklanır." },
        { title: "2. Analiz ve pazarlama", body: "Google Analytics veya başka bir analiz hizmeti yapılandırılmışsa analiz komut dosyaları yalnızca ilgili onaydan sonra yüklenir. Mevcut sitenin çalışması için pazarlama takibi gerekmez; gelecekteki teknolojiler onay tercihleri ve yasaya uymalıdır." },
        { title: "3. Yönetim ve değişiklikler", body: "Onay tercihlerinizi sitenin gizlilik ayarlarından değiştirebilir, çerezleri ve yerel depolamayı tarayıcı ayarlarından silebilir veya engelleyebilirsiniz. Güncel sürüm bu sayfada yayımlanır. İletişim: megaclick.quiz@gmail.com." },
      ],
    },
  },
  nl: {
    terms: {
      title: "Gebruiksvoorwaarden",
      updated: LEGAL_UPDATED,
      intro: "MegaClick is een platform in ontwikkeling voor interactieve spellen en ervaringen. Door de website te gebruiken of informatie te versturen accepteert u deze voorwaarden en het privacy- en cookiebeleid. Functies, prijzen, beschikbaarheid en ondersteunde regio's kunnen veranderen.",
      sections: [
        { title: "1. Gebruik", body: "Gebruik MegaClick op een wettige manier en verstoor de dienst niet, probeer geen ongeautoriseerde toegang te verkrijgen en schend geen rechten van anderen. Sommige functies kunnen een e-mailadres, enquêteantwoorden of feedback vragen." },
        { title: "2. Inhoud en beschikbaarheid", body: "MegaClick behoudt de rechten op haar naam, merk, software, ontwerp en originele website-inhoud. Inhoud die u indient blijft van u, maar u geeft de benodigde toestemming om deze te ontvangen, op te slaan en te gebruiken volgens het privacybeleid en uw toestemmingen. Functies kunnen tijdens de ontwikkeling worden gewijzigd, beperkt of beëindigd." },
        { title: "3. Wijzigingen en contact", body: "Diensten van derden en regionale beschikbaarheid kunnen functies beïnvloeden. Voor zover wettelijk toegestaan garanderen we geen voortdurende beschikbaarheid of volledige foutloosheid. Wettelijke rechten die niet kunnen worden uitgesloten blijven gelden. Contact: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Privacybeleid",
      updated: LEGAL_UPDATED,
      intro: "MegaClick kan e-mail, enquêteantwoorden, feedback, taal, toestemmingskeuzes en technische informatie die nodig is om de website te laten werken verzamelen. Dit beleid beschrijft de huidige implementatie en kan worden bijgewerkt.",
      sections: [
        { title: "1. Gebruik van informatie", body: "Informatie kan worden gebruikt voor meldingen over lancering en demo, analyse van feedback, productverbetering, beoordeling van vraag en prijzen, kwaliteit, beveiliging en wettelijke verplichtingen. Enquêtegegevens worden alleen verzonden nadat de enquête is voltooid en de vereiste toestemming is gegeven." },
        { title: "2. Opslag en dienstverleners", body: "De huidige formulieren sturen gegevens via beveiligde databasefuncties naar de Supabase-infrastructuur. Dienstverleners kunnen informatie verwerken wanneer dat nodig is om hun diensten te leveren. We verkopen geen persoonsgegevens die aan MegaClick zijn verstrekt." },
        { title: "3. Rechten en contact", body: "Afhankelijk van de toepasselijke wet kunt u rechten hebben op inzage, correctie, verwijdering, beperking, bezwaar of intrekking van optionele toestemming. Informatie wordt bewaard zolang dat redelijkerwijs nodig is voor de doelen en wettelijke verplichtingen. Contact: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Cookiebeleid",
      updated: LEGAL_UPDATED,
      intro: "Cookies zijn kleine bestanden of identificatoren die door de browser worden opgeslagen. De huidige website gebruikt vooral lokale opslag om taal en toestemmingsvoorkeuren te onthouden; optionele analytics kan na toestemming cookies of vergelijkbare technologie van derden gebruiken.",
      sections: [
        { title: "1. Noodzakelijke technologie", body: "We kunnen technologie gebruiken die nodig is voor beveiliging, navigatie, formulieren en de basiswerking. Taal en toestemmingsvoorkeuren worden lokaal in de browser opgeslagen." },
        { title: "2. Analytics en marketing", body: "Als Google Analytics of een andere analysetool is geconfigureerd, worden analysescripts pas na de betreffende toestemming geladen. De huidige website heeft geen marketingtracking nodig om te functioneren; toekomstige technologie moet toestemming en toepasselijk recht respecteren." },
        { title: "3. Beheer en wijzigingen", body: "U kunt uw keuzes wijzigen via de privacyinstellingen van de website en cookies of lokale opslag verwijderen of blokkeren via uw browser. De huidige versie staat op deze pagina. Contact: megaclick.quiz@gmail.com." },
      ],
    },
  },
  pl: {
    terms: {
      title: "Warunki korzystania",
      updated: LEGAL_UPDATED,
      intro: "MegaClick to rozwijana platforma do interaktywnych gier i doświadczeń. Korzystając z witryny lub przesyłając informacje, akceptujesz te warunki oraz politykę prywatności i cookies. Funkcje, ceny, dostępność i obsługiwane regiony mogą się zmieniać.",
      sections: [
        { title: "1. Korzystanie", body: "Korzystaj z MegaClick zgodnie z prawem; nie zakłócaj działania usługi, nie próbuj uzyskać nieautoryzowanego dostępu i nie naruszaj praw innych osób. Niektóre funkcje mogą wymagać adresu e-mail, odpowiedzi z ankiety lub opinii." },
        { title: "2. Treści i dostępność", body: "MegaClick zachowuje prawa do nazwy, marki, oprogramowania, projektu i oryginalnych treści witryny. Przesłane przez Ciebie treści pozostają Twoje, ale udzielasz MegaClick niezbędnych uprawnień do ich odbioru, przechowywania i wykorzystania zgodnie z Polityką prywatności i udzielonymi zgodami. Funkcje mogą być zmieniane, ograniczane lub wyłączane." },
        { title: "3. Zmiany i kontakt", body: "Usługi zewnętrzne i dostępność regionalna mogą wpływać na funkcje. W zakresie dozwolonym prawem nie gwarantujemy stałej dostępności ani całkowitego braku błędów. Prawa, których nie można wyłączyć prawnie, pozostają zachowane. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Polityka prywatności",
      updated: LEGAL_UPDATED,
      intro: "MegaClick może zbierać e-mail, odpowiedzi z ankiet, opinie, język, wybory dotyczące zgody oraz informacje techniczne potrzebne do działania witryny. Polityka odzwierciedla obecne rozwiązanie i może być aktualizowana.",
      sections: [
        { title: "1. Wykorzystanie informacji", body: "Informacje mogą służyć do powiadomień o uruchomieniu i wersji demonstracyjnej, analizy opinii, ulepszania produktu, oceny popytu i cen, jakości, bezpieczeństwa oraz obowiązków prawnych. Dane ankiety są wysyłane dopiero po jej ukończeniu i udzieleniu wymaganej zgody." },
        { title: "2. Przechowywanie i dostawcy", body: "Obecne formularze wysyłają dane do infrastruktury Supabase za pośrednictwem chronionych funkcji bazy danych. Dostawcy mogą przetwarzać informacje w zakresie potrzebnym do świadczenia usług. Nie sprzedajemy danych osobowych przesłanych do MegaClick." },
        { title: "3. Prawa i kontakt", body: "W zależności od prawa możesz mieć prawo do dostępu, poprawienia, usunięcia, ograniczenia, sprzeciwu lub wycofania opcjonalnej zgody. Informacje przechowujemy przez rozsądny okres potrzebny do realizacji celów i obowiązków prawnych. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Polityka plików cookie",
      updated: LEGAL_UPDATED,
      intro: "Cookies to małe pliki lub identyfikatory zapisywane przez przeglądarkę. Obecna witryna używa głównie pamięci lokalnej do zapamiętania języka i preferencji zgody; opcjonalna analityka może po uzyskaniu zgody używać cookies lub podobnych technologii stron trzecich.",
      sections: [
        { title: "1. Niezbędne technologie", body: "Możemy używać technologii niezbędnych dla bezpieczeństwa, nawigacji, formularzy i podstawowego działania witryny. Język i preferencje zgody są przechowywane lokalnie w przeglądarce." },
        { title: "2. Analityka i marketing", body: "Jeśli skonfigurowano Google Analytics lub inną usługę analityczną, skrypty analityczne są ładowane dopiero po odpowiedniej zgodzie. Obecna witryna nie potrzebuje śledzenia marketingowego; przyszłe technologie muszą respektować zgody i obowiązujące prawo." },
        { title: "3. Zarządzanie i zmiany", body: "Możesz zmienić wybory w ustawieniach prywatności witryny oraz usunąć lub zablokować cookies i pamięć lokalną w przeglądarce. Aktualna wersja znajduje się na tej stronie. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
  },
  sv: {
    terms: {
      title: "Användarvillkor",
      updated: LEGAL_UPDATED,
      intro: "MegaClick är en plattform under utveckling för interaktiva spel och upplevelser. Genom att använda webbplatsen eller skicka information godkänner du dessa villkor samt integritets- och cookiepolicyn. Funktioner, priser, tillgänglighet och stödda regioner kan ändras.",
      sections: [
        { title: "1. Användning", body: "Använd MegaClick lagligt och stör inte tjänsten, försök inte få obehörig åtkomst och kränk inte andras rättigheter. Vissa funktioner kan begära e-postadress, enkätsvar eller feedback." },
        { title: "2. Innehåll och tillgänglighet", body: "MegaClick behåller rättigheterna till namn, varumärke, programvara, design och eget webbplatsinnehåll. Innehåll du skickar förblir ditt, men du ger MegaClick nödvändiga rättigheter att ta emot, lagra och använda det enligt integritetspolicyn och dina samtycken. Funktioner kan ändras, begränsas eller avslutas under utvecklingen." },
        { title: "3. Ändringar och kontakt", body: "Tredjepartstjänster och regional tillgänglighet kan påverka funktioner. I den utsträckning lagen tillåter garanteras inte ständig tillgänglighet eller fullständig felfrihet. Rättigheter som inte får uteslutas enligt lag påverkas inte. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Integritetspolicy",
      updated: LEGAL_UPDATED,
      intro: "MegaClick kan samla in e-postadress, enkätsvar, feedback, språk, samtyckesval och teknisk information som behövs för webbplatsens funktion. Policyn beskriver den nuvarande implementeringen och kan uppdateras.",
      sections: [
        { title: "1. Användning av information", body: "Information kan användas för lanserings- och demomeddelanden, feedbackanalys, produktförbättring, bedömning av efterfrågan och priser, kvalitet, säkerhet och lagkrav. Enkätdata skickas endast när enkäten är slutförd och erforderligt samtycke har getts." },
        { title: "2. Lagring och leverantörer", body: "De aktuella formulären skickar data till Supabase-infrastrukturen genom skyddade databasfunktioner. Leverantörer kan behandla information när det behövs för deras tjänster. Vi säljer inte personuppgifter som skickas till MegaClick." },
        { title: "3. Rättigheter och kontakt", body: "Beroende på tillämplig lag kan du ha rätt till åtkomst, rättelse, radering, begränsning, invändning eller återkallelse av valfritt samtycke. Information sparas så länge det rimligen behövs för ändamålen och lagkraven. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Cookiepolicy",
      updated: LEGAL_UPDATED,
      intro: "Cookies är små filer eller identifierare som sparas i webbläsaren. Den aktuella webbplatsen använder främst lokal lagring för språk och samtyckesinställningar; valfri analys kan efter samtycke använda cookies eller liknande teknik från tredje part.",
      sections: [
        { title: "1. Nödvändig teknik", body: "Vi kan använda teknik som behövs för säkerhet, navigering, formulär och grundläggande funktion. Språk och samtyckesinställningar sparas lokalt i webbläsaren." },
        { title: "2. Analys och marknadsföring", body: "Om Google Analytics eller annan analystjänst är konfigurerad laddas analysskript först efter motsvarande samtycke. Den aktuella webbplatsen behöver inte marknadsföringsspårning för att fungera; framtida teknik måste följa samtycken och tillämplig lag." },
        { title: "3. Hantering och ändringar", body: "Du kan ändra samtycken via webbplatsens sekretessinställningar och radera eller blockera cookies och lokal lagring i webbläsaren. Den aktuella versionen finns på denna sida. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
  },
  da: {
    terms: {
      title: "Servicevilkår",
      updated: LEGAL_UPDATED,
      intro: "MegaClick er en platform under udvikling til interaktive spil og oplevelser. Ved at bruge webstedet eller indsende oplysninger accepterer du disse vilkår samt privatlivs- og cookiepolitikken. Funktioner, priser, tilgængelighed og understøttede regioner kan ændres.",
      sections: [
        { title: "1. Brug", body: "Brug MegaClick lovligt, og forstyr ikke tjenesten, forsøg ikke at opnå uautoriseret adgang og krænker ikke andres rettigheder. Nogle funktioner kan bede om e-mail, undersøgelsessvar eller feedback." },
        { title: "2. Indhold og tilgængelighed", body: "MegaClick beholder rettighederne til navn, brand, software, design og originalt webstedsindhold. Indhold, du sender, forbliver dit, men du giver MegaClick de nødvendige rettigheder til at modtage, opbevare og bruge det i henhold til privatlivspolitikken og dine samtykker. Funktioner kan ændres, begrænses eller lukkes under udviklingen." },
        { title: "3. Ændringer og kontakt", body: "Tredjepartstjenester og regional tilgængelighed kan påvirke funktioner. I det omfang loven tillader det, garanterer vi ikke konstant tilgængelighed eller fuldstændig fejlfrihed. Rettigheder, der ikke kan fraviges ved lov, består. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Privatlivspolitik",
      updated: LEGAL_UPDATED,
      intro: "MegaClick kan indsamle e-mail, undersøgelsessvar, feedback, sprog, samtykkevalg og tekniske oplysninger, der er nødvendige for webstedets funktion. Politikken beskriver den aktuelle implementering og kan opdateres.",
      sections: [
        { title: "1. Brug af oplysninger", body: "Oplysninger kan bruges til meddelelser om lancering og demo, analyse af feedback, produktforbedring, vurdering af efterspørgsel og priser, kvalitet, sikkerhed og lovkrav. Undersøgelsesdata sendes kun, når undersøgelsen er afsluttet, og det nødvendige samtykke er givet." },
        { title: "2. Opbevaring og leverandører", body: "De aktuelle formularer sender data til Supabase-infrastrukturen via beskyttede databasefunktioner. Leverandører kan behandle oplysninger, når det er nødvendigt for deres tjenester. Vi sælger ikke personoplysninger, der sendes til MegaClick." },
        { title: "3. Rettigheder og kontakt", body: "Afhængigt af gældende lov kan du have ret til indsigt, rettelse, sletning, begrænsning, indsigelse eller tilbagetrækning af valgfrit samtykke. Oplysninger opbevares så længe, det er rimeligt nødvendigt for formålene og lovkravene. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Cookiepolitik",
      updated: LEGAL_UPDATED,
      intro: "Cookies er små filer eller identifikatorer, der gemmes i browseren. Det aktuelle websted bruger primært lokal lagring til sprog og samtykkeindstillinger; valgfri analyse kan efter samtykke bruge tredjepartscookies eller lignende teknologi.",
      sections: [
        { title: "1. Nødvendige teknologier", body: "Vi kan bruge teknologier, der er nødvendige for sikkerhed, navigation, formularer og grundlæggende funktion. Sprog og samtykkevalg gemmes lokalt i browseren." },
        { title: "2. Analyse og marketing", body: "Hvis Google Analytics eller en anden analysetjeneste er konfigureret, indlæses analysescripts først efter det relevante samtykke. Det aktuelle websted behøver ikke marketingtracking for at fungere; fremtidige teknologier skal respektere samtykke og lov." },
        { title: "3. Administration og ændringer", body: "Du kan ændre dine valg via webstedets privatlivsindstillinger og slette eller blokere cookies og lokal lagring i browseren. Den aktuelle version findes på denne side. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
  },
  no: {
    terms: {
      title: "Bruksvilkår",
      updated: LEGAL_UPDATED,
      intro: "MegaClick er en plattform under utvikling for interaktive spill og opplevelser. Ved å bruke nettstedet eller sende informasjon godtar du disse vilkårene samt personvern- og informasjonskapselretningslinjene. Funksjoner, priser, tilgjengelighet og støttede regioner kan endres.",
      sections: [
        { title: "1. Bruk", body: "Bruk MegaClick lovlig og ikke forstyrr tjenesten, forsøk uautorisert tilgang eller krenk andres rettigheter. Enkelte funksjoner kan be om e-postadresse, undersøkelsessvar eller tilbakemelding." },
        { title: "2. Innhold og tilgjengelighet", body: "MegaClick beholder rettighetene til navn, merkevare, programvare, design og originalt nettstedinnhold. Innhold du sender inn forblir ditt, men du gir MegaClick nødvendige rettigheter til å motta, lagre og bruke det i samsvar med personvernerklæringen og dine samtykker. Funksjoner kan endres, begrenses eller avsluttes under utviklingen." },
        { title: "3. Endringer og kontakt", body: "Tredjepartstjenester og regional tilgjengelighet kan påvirke funksjoner. I den grad loven tillater det, garanterer vi ikke kontinuerlig tilgjengelighet eller fullstendig feilfrihet. Rettigheter som ikke kan fravikes etter loven består. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    privacy: {
      title: "Personvernerklæring",
      updated: LEGAL_UPDATED,
      intro: "MegaClick kan samle inn e-postadresse, undersøkelsessvar, tilbakemeldinger, språk, samtykkevalg og teknisk informasjon som trengs for at nettstedet skal fungere. Erklæringen beskriver dagens løsning og kan oppdateres.",
      sections: [
        { title: "1. Bruk av informasjon", body: "Informasjon kan brukes til varsler om lansering og demo, analyse av tilbakemeldinger, produktforbedring, vurdering av etterspørsel og priser, kvalitet, sikkerhet og lovkrav. Undersøkelsesdata sendes bare når undersøkelsen er fullført og nødvendig samtykke er gitt." },
        { title: "2. Lagring og leverandører", body: "De nåværende skjemaene sender data til Supabase-infrastrukturen gjennom beskyttede databasefunksjoner. Leverandører kan behandle informasjon når det er nødvendig for tjenestene deres. Vi selger ikke personopplysninger som sendes til MegaClick." },
        { title: "3. Rettigheter og kontakt", body: "Etter gjeldende lov kan du ha rett til innsyn, retting, sletting, begrensning, innsigelse eller tilbaketrekking av valgfritt samtykke. Informasjon lagres så lenge det er rimelig nødvendig for formålene og lovkravene. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
    cookies: {
      title: "Retningslinjer for informasjonskapsler",
      updated: LEGAL_UPDATED,
      intro: "Informasjonskapsler er små filer eller identifikatorer som lagres i nettleseren. Nettstedet bruker hovedsakelig lokal lagring for språk og samtykkevalg; valgfri analyse kan etter samtykke bruke tredjepartscookies eller lignende teknologi.",
      sections: [
        { title: "1. Nødvendig teknologi", body: "Vi kan bruke teknologi som er nødvendig for sikkerhet, navigasjon, skjemaer og grunnleggende drift. Språk og samtykkevalg lagres lokalt i nettleseren." },
        { title: "2. Analyse og markedsføring", body: "Hvis Google Analytics eller en annen analysetjeneste er konfigurert, lastes analyseskript bare etter relevant samtykke. Nettstedet trenger ikke markedsføringssporing for å fungere; fremtidig teknologi må følge samtykke og lov." },
        { title: "3. Administrasjon og endringer", body: "Du kan endre samtykke via nettstedets personverninnstillinger og slette eller blokkere cookies og lokal lagring i nettleseren. Gjeldende versjon finnes på denne siden. Kontakt: megaclick.quiz@gmail.com." },
      ],
    },
  },
  th: {
    terms: {
      title: "ข้อกำหนดการใช้งาน",
      updated: LEGAL_UPDATED,
      intro: "MegaClick เป็นแพลตฟอร์มที่อยู่ระหว่างการพัฒนาสำหรับเกมและประสบการณ์แบบโต้ตอบ การใช้เว็บไซต์หรือส่งข้อมูลถือว่าคุณยอมรับข้อกำหนดนี้ รวมถึงนโยบายความเป็นส่วนตัวและคุกกี้ ฟีเจอร์ ราคา ความพร้อมใช้งาน และภูมิภาคที่รองรับอาจเปลี่ยนแปลงได้",
      sections: [
        { title: "1. การใช้งาน", body: "โปรดใช้ MegaClick อย่างถูกกฎหมาย ห้ามรบกวนการทำงาน พยายามเข้าถึงโดยไม่ได้รับอนุญาต หรือละเมิดสิทธิของผู้อื่น ฟีเจอร์บางอย่างอาจขออีเมล คำตอบแบบสำรวจ หรือความคิดเห็น" },
        { title: "2. เนื้อหาและความพร้อมใช้งาน", body: "MegaClick ยังคงสิทธิในชื่อ แบรนด์ ซอฟต์แวร์ การออกแบบ และเนื้อหาต้นฉบับของเว็บไซต์ เนื้อหาที่คุณส่งยังเป็นของคุณ แต่คุณให้สิทธิที่จำเป็นแก่ MegaClick ในการรับ จัดเก็บ และใช้เนื้อหาตามนโยบายความเป็นส่วนตัวและความยินยอมของคุณ ฟีเจอร์อาจเปลี่ยนแปลง จำกัด หรือยุติได้ในระหว่างการพัฒนา" },
        { title: "3. การเปลี่ยนแปลงและการติดต่อ", body: "บริการของบุคคลที่สามและความพร้อมใช้งานตามภูมิภาคอาจส่งผลต่อฟีเจอร์ ภายในขอบเขตที่กฎหมายอนุญาต เราไม่รับประกันความพร้อมใช้งานอย่างต่อเนื่องหรือการไม่มีข้อผิดพลาดโดยสมบูรณ์ สิทธิที่กฎหมายไม่อนุญาตให้ตัดออกยังคงมีผล ติดต่อ: megaclick.quiz@gmail.com" },
      ],
    },
    privacy: {
      title: "นโยบายความเป็นส่วนตัว",
      updated: LEGAL_UPDATED,
      intro: "MegaClick อาจเก็บอีเมล คำตอบแบบสำรวจ ความคิดเห็น ภาษา ตัวเลือกความยินยอม และข้อมูลทางเทคนิคที่จำเป็นต่อการทำงานของเว็บไซต์ นโยบายนี้สะท้อนการทำงานปัจจุบันและอาจมีการปรับปรุง",
      sections: [
        { title: "1. การใช้ข้อมูล", body: "ข้อมูลอาจใช้เพื่อแจ้งการเปิดตัวและเดโม วิเคราะห์ความคิดเห็น ปรับปรุงผลิตภัณฑ์ ประเมินความต้องการและราคา รักษาคุณภาพและความปลอดภัย และปฏิบัติตามกฎหมาย ข้อมูลแบบสำรวจจะถูกส่งเมื่อทำแบบสำรวจเสร็จและให้ความยินยอมที่จำเป็นเท่านั้น" },
        { title: "2. การจัดเก็บและผู้ให้บริการ", body: "แบบฟอร์มปัจจุบันส่งข้อมูลไปยังโครงสร้างพื้นฐานของ Supabase ผ่านฟังก์ชันฐานข้อมูลที่มีการป้องกัน ผู้ให้บริการอาจประมวลผลข้อมูลเท่าที่จำเป็นเพื่อให้บริการ เราไม่ขายข้อมูลส่วนบุคคลที่ส่งให้ MegaClick" },
        { title: "3. สิทธิและการติดต่อ", body: "ตามกฎหมายที่ใช้บังคับ คุณอาจมีสิทธิ์เข้าถึง แก้ไข ลบ จำกัด คัดค้าน หรือถอนความยินยอมที่เป็นทางเลือก เราเก็บข้อมูลตราบเท่าที่จำเป็นอย่างสมเหตุสมผลสำหรับวัตถุประสงค์และภาระผูกพันทางกฎหมาย ติดต่อ: megaclick.quiz@gmail.com" },
      ],
    },
    cookies: {
      title: "นโยบายคุกกี้",
      updated: LEGAL_UPDATED,
      intro: "คุกกี้คือไฟล์หรือข้อมูลระบุขนาดเล็กที่เบราว์เซอร์จัดเก็บ เว็บไซต์ปัจจุบันใช้พื้นที่จัดเก็บในเบราว์เซอร์เป็นหลักเพื่อจดจำภาษาและการตั้งค่าความยินยอม และการวิเคราะห์ที่เป็นทางเลือกอาจใช้คุกกี้ของบุคคลที่สามหลังได้รับความยินยอม",
      sections: [
        { title: "1. เทคโนโลยีที่จำเป็น", body: "เราอาจใช้เทคโนโลยีที่จำเป็นต่อความปลอดภัย การนำทาง แบบฟอร์ม และการทำงานพื้นฐาน ภาษาและการตั้งค่าความยินยอมจะถูกเก็บไว้ในเบราว์เซอร์" },
        { title: "2. การวิเคราะห์และการตลาด", body: "หากมีการตั้งค่า Google Analytics หรือบริการวิเคราะห์อื่น สคริปต์จะโหลดหลังได้รับความยินยอมที่เกี่ยวข้องเท่านั้น เว็บไซต์ปัจจุบันไม่จำเป็นต้องใช้การติดตามด้านการตลาด และเทคโนโลยีในอนาคตต้องเคารพตัวเลือกความยินยอมและกฎหมาย" },
        { title: "3. การจัดการและการเปลี่ยนแปลง", body: "คุณสามารถเปลี่ยนความยินยอมผ่านการตั้งค่าความเป็นส่วนตัวของเว็บไซต์ และลบหรือบล็อกคุกกี้และพื้นที่จัดเก็บในเบราว์เซอร์ได้ เวอร์ชันปัจจุบันเผยแพร่ในหน้านี้ ติดต่อ: megaclick.quiz@gmail.com" },
      ],
    },
  },
};
