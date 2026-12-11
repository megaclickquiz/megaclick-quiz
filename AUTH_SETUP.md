# MegaClick — הקמת התחברות ואבטחה

המדריך הזה מיועד רק למערכת החשבונות ולאזור האפליקציה החדש. הוא לא דורש לשנות את דף הבית, עמודי השיווק, הדמו או הטפסים הקיימים.

## לפני שמתחילים

- הפרויקט עודכן ל־Next.js 16.5.1 ול־React 19, עם התאמות ל־Proxy ול־API האסינכרוני.
- הספרייה משתמשת בטבלאות חדשות `quizzes` ו־`quiz_shares` וב־RLS; מיגרציות הספרייה כבר הוחלו בפרויקט Supabase.
- חיפוש הספרייה מתבצע דרך RPC מסוג SECURITY INVOKER, כך שאותן מדיניות RLS חלות גם על החיפוש.
- כפתור Google מוסתר כברירת מחדל עד להשלמת הגדרת ספק Google ב־Supabase.
- לא להוסיף מפתח סודי לקוד, ל־GitHub או להודעת ChatGPT.

## 1. משתני סביבה ב־Vercel

ב־Vercel פותחים את הפרויקט **megaclick-quiz** → Settings → Environment Variables.

ודא שקיימים:

| שם | סוג | סביבה |
|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL | כתובת הפרויקט | Preview + Production |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | מפתח ציבורי (מומלץ) | Preview + Production |
| NEXT_PUBLIC_TURNSTILE_SITE_KEY | מפתח ציבורי של Cloudflare | Preview + Production |
| TURNSTILE_SECRET_KEY | סוד שרת של Cloudflare | Preview + Production |

הקוד עדיין תומך ב־NEXT_PUBLIC_SUPABASE_ANON_KEY כחלופה זמנית ל־Publishable Key, אבל עדיף להגדיר את ה־Publishable Key החדש.

**אסור** להוסיף את TURNSTILE_SECRET_KEY, את Google Client Secret או את Supabase service_role/Secret Key תחת משתנה שמתחיל ב־NEXT_PUBLIC_. מפתחות ציבוריים בלבד יכולים להיות כאלה.

פרויקט Supabase:
- Project ref: ksfiajpjzntlcouomkxb
- Project URL: https://ksfiajpjzntlcouomkxb.supabase.co

לאחר הוספת משתני הסביבה, יש ליצור Deployment חדש ל־Preview כדי שהמשתנים ייכנסו לתוקף.

## 2. כתובות חזרה ב־Supabase

פותחים Supabase Dashboard → Authentication → URL Configuration.

**Site URL** צריך להיות כתובת הבסיס של האתר החי, בלי /he או נתיב אחר. את הדומיין המדויק של Production יש לקחת מ־Vercel → Project → Settings → Domains.

תחת Redirect URLs יש להוסיף:
- https://YOUR_PRODUCTION_DOMAIN/**
- http://localhost:3000/** רק אם מתכננים פיתוח מקומי.
- כתובת ה־Preview הקבועה של ענף העבודה, אם רוצים לבדוק התחברות מתוך Preview:
  https://megaclick-quiz-git-feature-auth-foundation-megaclickquiz1.vercel.app/**

אל תוסיף wildcard רחב לכל vercel.app. יש לאפשר רק כתובות שנדרשות בפועל.

המערכת משתמשת בנתיבים:
- callback של אימות/Google: /[language]/auth/callback
- איפוס סיסמה: /[language]/reset-password

Supabase בודק שכתובת redirectTo נמצאת ברשימת ה־Redirect URLs המורשים. ראה [Supabase Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls).

## 3. Google OAuth

### יצירת המפתח ב־Google

1. פותחים [Google Cloud Console](https://console.cloud.google.com/).
2. בוחרים פרויקט קיים או יוצרים פרויקט חדש.
3. נכנסים ל־Google Auth Platform ומגדירים את מסך ההסכמה (OAuth consent screen). לשימוש ציבורי, יש להשלים את פרטי האפליקציה ופרטי יצירת קשר. בזמן בדיקות אפשר להשאיר את האפליקציה במצב Testing ולהוסיף את כתובות הבדיקה כ־Test users; לפני השקה ציבורית ייתכן שיידרש מעבר ל־Production ואימות Google.
4. ב־Clients יוצרים OAuth Client ID מסוג **Web application**.
5. תחת **Authorized JavaScript origins** מוסיפים את כתובת האתר הראשית, לדוגמה https://YOUR_PRODUCTION_DOMAIN. אם בודקים Preview, מוסיפים גם את origin המדויק של Preview. בפיתוח מקומי אפשר להוסיף http://localhost:3000.
6. תחת **Authorized redirect URIs** מוסיפים את כתובת ה־callback של Supabase, בדיוק כך:

    https://ksfiajpjzntlcouomkxb.supabase.co/auth/v1/callback

### חיבור ל־Supabase

1. מעתיקים מ־Google את **Client ID** ואת **Client Secret**.
2. פותחים Supabase Dashboard → Authentication → Providers → Google.
3. מפעילים Google ומדביקים שם את שני הערכים.
4. שומרים.

ה־Client Secret נשאר ב־Supabase בלבד. לא מוסיפים אותו ל־Vercel ולא לקוד. ה־Google OAuth באפליקציה משתמש ב־Supabase PKCE flow וב־callback המקומי של MegaClick. ראה [Supabase Google sign-in](https://supabase.com/docs/guides/auth/social-sign-in/auth-google).

**הצגת כפתור Google באפליקציה:** עד שהספק הוגדר ונבדק בהצלחה, הכפתור מוסתר כדי שלא תופיע אפשרות התחברות שבורה. רק לאחר שהשלמת את ההגדרה ובדקת אותה ב־Preview, הוסף ב־Vercel את המשתנה `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true` לסביבת Preview. לאחר בדיקה מוצלחת אפשר להוסיף אותו גם ל־Production. כשהמשתנה חסר או שווה `false`, ההרשמה וההתחברות באימייל ממשיכות לפעול והכפתור נשאר מוסתר.

## 4. CAPTCHA — Cloudflare Turnstile

השתמש ב־[Cloudflare Turnstile](https://dash.cloudflare.com/) — יש לו Free plan שמתאים גם לרוב אפליקציות ה־Production. נכון לעכשיו התוכנית החינמית כוללת עד 20 widgets, אתגרי אימות ללא הגבלת כמות ועד 10 hostnames לכל widget. [מקור: Cloudflare Plans](https://developers.cloudflare.com/turnstile/plans/).

### יצירת Widget

1. נכנסים ל־Cloudflare Dashboard → Turnstile → Add widget.
2. נותנים שם, למשל MegaClick Auth.
3. בוחרים Managed challenge (ברירת המחדל המומלצת לרוב המקרים).
4. מוסיפים את ה־hostnames המדויקים:
   - דומיין Production.
   - כתובת Preview הקבועה של הענף.
   - localhost רק אם בודקים מקומית.
5. שומרים ומעתיקים את **Site Key** ואת **Secret Key**.

### איפה מכניסים את המפתחות

ב־Vercel → Settings → Environment Variables:
- NEXT_PUBLIC_TURNSTILE_SITE_KEY = Site Key.
- TURNSTILE_SECRET_KEY = Secret Key.

בחר Preview + Production עבור שניהם. ה־Secret Key נשאר בצד השרת בלבד.

### הפעלה ב־Supabase

אחרי ששני המפתחות כבר מוגדרים ב־Vercel:
1. פותחים Supabase → Authentication → Bot and Abuse Protection.
2. מפעילים Enable CAPTCHA protection.
3. בוחרים Cloudflare Turnstile.
4. מדביקים את אותו **Secret Key** של ה־Widget.
5. שומרים.

הקוד מעביר CAPTCHA token ל־Supabase בבקשות הרשמה, התחברות באימייל/סיסמה, שליחה חוזרת של אימות ואיפוס סיסמה. בכפתור Google מתבצע אימות Turnstile בצד השרת לפני תחילת OAuth, בנוסף ל־Before User Created hook.

**חשוב:** ב־Preview וב־Production הדף ייחשב סביבת Production מבחינת Next.js. עד שה־Site Key מוגדר, המסכים חוסמים פעולות התחברות/הרשמה ולא מאפשרים לעקוף CAPTCHA. לכן יש להגדיר את מפתחות Preview לפני בדיקת זרימות ההתחברות.

אל תפעיל את CAPTCHA ב־Supabase לפני שהמפתח הציבורי והסודי מוגדרים ב־Vercel והמפתח הסודי תואם. אחרת Supabase ידחה את בקשות האימות. ראה [Supabase CAPTCHA](https://supabase.com/docs/guides/auth/auth-captcha).

## 5. חסימת כתובות אימייל זמניות

ההגנה מבוצעת ב־Supabase Auth לפני יצירת משתמש חדש, ולא רק בבדיקת JavaScript בדפדפן.

קובץ ה־SQL:
**supabase/auth/INSTALL_DISPOSABLE_EMAIL_HOOK.sql**

הפעולות שלך:
1. פותחים Supabase Dashboard → SQL Editor.
2. פותחים את קובץ ה־SQL מתוך PR #2, קוראים אותו ומוודאים שהקובץ מכיל רק יצירה של schema/function ייעודיים.
3. מריצים את הקובץ פעם אחת.
4. פותחים Supabase Dashboard → Authentication → Hooks.
5. מפעילים **Before User Created** ומגדירים Postgres function:

    pg-functions://postgres/megaclick_auth/block_disposable_email_domains

6. שומרים ומוודאים שה־Hook מופיע כפעיל.

הסקריפט:
- יוצר schema ייעודי megaclick_auth ופונקציה אחת.
- משתמש בברירת המחדל SECURITY INVOKER (ללא הרשאות־על) ומעניק ל־supabase_auth_admin רק את הרשאות השימוש/ההרצה הנדרשות.
- לא מוחק, לא משנה ולא מחליף טבלאות או פונקציות קיימות ב־public.
- חוסם רשימה של ספקי אימייל זמני מוכרים.

ה־Hook של Supabase פועל לפני יצירת משתמש חדש ומאפשר לדחות הרשמה לפי כתובת האימייל; הוא זמין גם בתוכנית Free. [מקור: Before User Created Hook](https://supabase.com/docs/guides/auth/auth-hooks/before-user-created-hook).

רשימת חסימה סטטית לא יכולה לזהות כל ספק זמני בעולם. ייתכן שספק חדש יעבור או שדומיין לגיטימי ייחסם בטעות. יש לתחזק את הרשימה ולבדוק את תוצאותיה. משתמשים קיימים לא נמחקים ולא מושפעים מהרצת ה־Hook.

## 6. שליחת מיילים — SMTP

שרת המייל המובנה של Supabase מיועד לבדיקות: הוא שולח רק לכתובות של חברי הצוות בפרויקט ומוגבל כרגע ל־2 הודעות בשעה. שדרוג Supabase plan לא מעלה את המגבלה הזו; Custom SMTP זמין גם בתוכנית Free. [מקור: Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp).

אפשר להתחיל עם ספק חינמי אחד:
- **Resend Free** — $0, עד 3,000 הודעות בחודש ועד 100 ביום. [מחירון Resend](https://resend.com/pricing).
- **Brevo Free** — $0, עד 300 הודעות ביום. [מגבלות Brevo Free](https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan).

התחל עם Resend Free אם מכסת 100 הודעות ביום מספיקה. אין צורך להוסיף אמצעי תשלום או להפעיל overages. אם המכסה נגמרת, עוצרים ושוקלים את האפשרות החינמית השנייה — לא עוברים אוטומטית לתוכנית בתשלום.

### חיבור SMTP

1. פותחים חשבון בספק שבחרת ונשארים בתוכנית Free.
2. מאמתים דומיין שליחה שבבעלותך (לא דומיין של Vercel). הספק יספק רשומות DNS מסוג SPF ו־DKIM; מוסיפים אותן אצל ספק ה־DNS של הדומיין.
3. לאחר שהדומיין אומת, יוצרים SMTP credentials בספק.
4. מעתיקים את פרטי SMTP מתוך הספק: Host, Port, Username ו־SMTP Password.
5. פותחים Supabase Dashboard → Authentication → SMTP Settings.
6. מפעילים Custom SMTP ומדביקים את פרטי ה־SMTP.
7. מגדירים Sender name, למשל MegaClick, וכתובת שולח בדומיין שאומת, למשל no-reply@YOUR_DOMAIN.
8. שומרים ושולחים בדיקת הרשמה ואיפוס סיסמה לכתובת אמיתית שבבעלותך.

אל תשתמש בסיסמת החשבון הרגילה של ספק המייל; יש להשתמש ב־SMTP credential ייעודי. לעולם אל תשלח את הסיסמה הזו בצ'אט.

לאחר הגדרת Custom SMTP ניתן לבדוק את מגבלת שליחת המיילים תחת Supabase → Authentication → Rate Limits. השאר אותה נמוכה ומתאימה לצורך; אין סיבה להגדיל מכסות לפני שיש צורך.

## 7. בדיקות לפני פתיחת ההרשמה

יש לבצע את כל הבדיקות תחילה ב־Vercel Preview ולא באתר החי:

1. הרשמה עם כתובת אימייל רגילה: מתקבל מייל אימות, הקישור מחזיר ל־MegaClick והמשתמש מגיע לספרייה.
2. הרשמה עם דומיין זמני מוכר: Supabase דוחה אותה לפני יצירת משתמש.
3. התחברות רגילה עם אימייל וסיסמה.
4. שליחת מייל אימות מחדש.
5. איפוס סיסמה וקביעת סיסמה חדשה.
6. Google OAuth: גם כניסה לחשבון קיים וגם הרשמה של משתמש חדש; בשני המקרים יש לאשר תנאים ומדיניות פרטיות.
7. כניסה ל־/[language]/library ללא התחברות: מופנית למסך הכניסה.
8. התנתקות: המשתמש מאבד גישה לאזור המוגן.
9. בדיקת עברית וערבית RTL ובדיקת שאר השפות.

## 8. הערה חשובה על הסכמה לתנאים

מסך ההרשמה דורש סימון של תנאי השימוש ומדיניות הפרטיות, כולל לפני יצירת חשבון דרך Google. בשלב הנוכחי הסימון הוא **תנאי להמשך בצד הממשק בלבד**; אין עדיין טבלת audit שמאחסנת באופן עמיד מי אישר, מתי ואיזו גרסת מסמכים אושרה. אם נדרש תיעוד משפטי/רגולטורי של ההסכמה, צריך לתכנן ולהוסיף טבלת הסכמות נפרדת עם RLS ומדיניות שמירה לפני השקה ציבורית. לא נוצרה טבלה כזו במסגרת השלב הזה.

## 9. מה לא לעשות

- לא להריץ את supabase/MEGACLICK_FINAL.sql הישן — הוא עלול למחוק טבלאות קיימות.
- לא להכניס service_role, Google Client Secret או Turnstile Secret ל־GitHub או למשתני NEXT_PUBLIC_.
- לא לכבות אימות מייל כדי לעקוף בעיית SMTP.
- לא למזג את PR #2 ולא להוסיף קישורים באתר הציבורי לפני בדיקת Preview מלאה ואישור נפרד.
- לא לשדרג שום ספק לתוכנית בתשלום ולא להפעיל חיובים אוטומטיים.

המסמך הזה הוא מדריך בלבד. הוא לא משנה הגדרות Supabase, לא משנה את בסיס הנתונים ולא מבצע פריסה ל־Production.
