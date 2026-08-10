export type SupportedLanguage =
  | "he"
  | "en"
  | "es"
  | "fr"
  | "de"
  | "ar"
  | "zh"
  | "ja"
  | "ko"
  | "pt"
  | "it"
  | "ru"
  | "hi"
  | "tr"
  | "nl"
  | "pl"
  | "sv"
  | "da"
  | "no"
  | "th";

export const CONSENT_VERSION = "2026-08-10-v3";

export type SurveyConsent = {
  terms_privacy_consent: boolean;
  data_usage_consent: boolean;
  email_updates_consent: boolean;
};

const consentTexts: Record<
  SupportedLanguage,
  {
    termsPrivacy: string;
    dataUsage: string;
    emailUpdates: string;
    required: string;
    termsLabel: string;
    privacyLabel: string;
    termsPrivacyPrefix: string;
    termsPrivacyJoiner: string;
    termsPrivacySuffix: string;
  }
> = {
  he: {
    termsPrivacy:
      "אני מאשר/ת שקראתי ואני מסכים/ה לתנאי השימוש ולמדיניות הפרטיות של MegaClick.",
    dataUsage:
      "אני מסכים/ה ש-MegaClick תשתמש בתשובות ובמשוב שאשלח לצורך בקרת איכות, ניתוח, שיפור ותמחור המוצר, הבנת הביקוש וקבלת החלטות לגבי פיתוח והשקת השירות.",
    emailUpdates:
      "אני מסכים/ה ש-MegaClick תשמור את כתובת האימייל שלי ותשלח אליה עדכונים בנוגע להתפתחות האתר, השירות והשקת MegaClick.",
    required: "שדה חובה",
    termsLabel: "תנאי השימוש",
    privacyLabel: "מדיניות הפרטיות",
    termsPrivacyPrefix: "אני מאשר/ת שקראתי ואני מסכים/ה ל",
    termsPrivacyJoiner: "ול",
    termsPrivacySuffix: "של MegaClick.",
  },

  en: {
    termsPrivacy:
      "I confirm that I have read and agree to the MegaClick Terms of Service and Privacy Policy.",
    dataUsage:
      "I agree that MegaClick may use the answers and feedback I submit for quality control, analysis, product improvement and pricing, understanding demand, and making decisions about the development and launch of the service.",
    emailUpdates:
      "I agree that MegaClick may store my email address and send me updates about the development of the website, the service, and the launch of MegaClick.",
    required: "Required",
    termsLabel: "Terms of Service",
    privacyLabel: "Privacy Policy",
    termsPrivacyPrefix: "I confirm that I have read and agree to the",
    termsPrivacyJoiner: "and",
    termsPrivacySuffix: "of MegaClick.",
  },

  es: {
    termsPrivacy:
      "Confirmo que he leído y acepto los Términos de servicio y la Política de privacidad de MegaClick.",
    dataUsage:
      "Acepto que MegaClick pueda utilizar las respuestas y comentarios que envío para control de calidad, análisis, mejora y precios del producto, comprender la demanda y tomar decisiones sobre el desarrollo y lanzamiento del servicio.",
    emailUpdates:
      "Acepto que MegaClick almacene mi dirección de correo electrónico y me envíe actualizaciones sobre el desarrollo del sitio web, el servicio y el lanzamiento de MegaClick.",
    required: "Obligatorio",
    termsLabel: "Términos de servicio",
    privacyLabel: "Política de privacidad",
    termsPrivacyPrefix: "Confirmo que he leído y acepto los",
    termsPrivacyJoiner: "y la",
    termsPrivacySuffix: "de MegaClick.",
  },

  fr: {
    termsPrivacy:
      "Je confirme avoir lu et accepté les Conditions d'utilisation et la Politique de confidentialité de MegaClick.",
    dataUsage:
      "J'accepte que MegaClick utilise les réponses et commentaires que j'envoie à des fins de contrôle qualité, d'analyse, d'amélioration et de tarification du produit, de compréhension de la demande et de prise de décisions concernant le développement et le lancement du service.",
    emailUpdates:
      "J'accepte que MegaClick conserve mon adresse e-mail et m'envoie des mises à jour concernant le développement du site, du service et le lancement de MegaClick.",
    required: "Obligatoire",
    termsLabel: "Conditions d’utilisation",
    privacyLabel: "Politique de confidentialité",
    termsPrivacyPrefix: "Je confirme avoir lu et accepté les",
    termsPrivacyJoiner: "et la",
    termsPrivacySuffix: "de MegaClick.",
  },

  de: {
    termsPrivacy:
      "Ich bestätige, dass ich die Nutzungsbedingungen und die Datenschutzrichtlinie von MegaClick gelesen habe und ihnen zustimme.",
    dataUsage:
      "Ich stimme zu, dass MegaClick meine übermittelten Antworten und mein Feedback zur Qualitätskontrolle, Analyse, Produktverbesserung und Preisgestaltung, zur Einschätzung der Nachfrage sowie für Entscheidungen über die Entwicklung und Einführung des Dienstes verwenden darf.",
    emailUpdates:
      "Ich stimme zu, dass MegaClick meine E-Mail-Adresse speichert und mir Updates über die Entwicklung der Website, des Dienstes und den Start von MegaClick sendet.",
    required: "Erforderlich",
    termsLabel: "Nutzungsbedingungen",
    privacyLabel: "Datenschutzerklärung",
    termsPrivacyPrefix: "Ich bestätige, dass ich die",
    termsPrivacyJoiner: "und die",
    termsPrivacySuffix: "von MegaClick gelesen habe und ihnen zustimme.",
  },

  ar: {
    termsPrivacy:
      "أؤكد أنني قرأت شروط الاستخدام وسياسة الخصوصية الخاصة بـ MegaClick وأوافق عليهما.",
    dataUsage:
      "أوافق على أن تستخدم MegaClick الإجابات والملاحظات التي أرسلها لأغراض مراقبة الجودة والتحليل وتحسين المنتج وتحديد الأسعار وفهم الطلب واتخاذ القرارات المتعلقة بتطوير الخدمة وإطلاقها.",
    emailUpdates:
      "أوافق على أن تحتفظ MegaClick بعنوان بريدي الإلكتروني وأن ترسل إليّ تحديثات حول تطوير الموقع والخدمة وإطلاق MegaClick.",
    required: "مطلوب",
    termsLabel: "شروط الاستخدام",
    privacyLabel: "سياسة الخصوصية",
    termsPrivacyPrefix: "أؤكد أنني قرأت",
    termsPrivacyJoiner: "و",
    termsPrivacySuffix: "الخاصة بـ MegaClick وأوافق عليهما.",
  },

  zh: {
    termsPrivacy:
      "我确认已阅读并同意 MegaClick 的服务条款和隐私政策。",
    dataUsage:
      "我同意 MegaClick 使用我提交的回答和反馈，用于质量控制、分析、产品改进和定价、了解需求，以及制定有关服务开发和发布的决策。",
    emailUpdates:
      "我同意 MegaClick 保存我的电子邮件地址，并向我发送有关网站、服务开发以及 MegaClick 发布的更新。",
    required: "必填",
    termsLabel: "服务条款",
    privacyLabel: "隐私政策",
    termsPrivacyPrefix: "我确认已阅读并同意",
    termsPrivacyJoiner: "和",
    termsPrivacySuffix: "MegaClick 的相关政策。",
  },

  ja: {
    termsPrivacy:
      "MegaClickの利用規約およびプライバシーポリシーを読み、同意することを確認します。",
    dataUsage:
      "MegaClickが、私が送信した回答やフィードバックを品質管理、分析、製品の改善および価格設定、需要の把握、サービスの開発と開始に関する意思決定のために使用することに同意します。",
    emailUpdates:
      "MegaClickが私のメールアドレスを保存し、ウェブサイト、サービスの開発およびMegaClickの開始に関する最新情報を送信することに同意します。",
    required: "必須",
    termsLabel: "利用規約",
    privacyLabel: "プライバシーポリシー",
    termsPrivacyPrefix: "MegaClickの",
    termsPrivacyJoiner: "および",
    termsPrivacySuffix: "を読み、同意することを確認します。",
  },

  ko: {
    termsPrivacy:
      "MegaClick의 이용약관 및 개인정보 처리방침을 읽었으며 이에 동의함을 확인합니다.",
    dataUsage:
      "MegaClick이 제가 제출한 답변과 피드백을 품질 관리, 분석, 제품 개선 및 가격 책정, 수요 파악, 서비스 개발 및 출시와 관련된 의사결정에 사용할 수 있음에 동의합니다.",
    emailUpdates:
      "MegaClick이 제 이메일 주소를 저장하고 웹사이트와 서비스의 개발 및 MegaClick 출시와 관련된 업데이트를 보낼 수 있음에 동의합니다.",
    required: "필수",
    termsLabel: "이용약관",
    privacyLabel: "개인정보 처리방침",
    termsPrivacyPrefix: "MegaClick의",
    termsPrivacyJoiner: "및",
    termsPrivacySuffix: "을 읽었으며 이에 동의함을 확인합니다.",
  },

  pt: {
    termsPrivacy:
      "Confirmo que li e concordo com os Termos de Serviço e a Política de Privacidade da MegaClick.",
    dataUsage:
      "Concordo que a MegaClick possa utilizar as respostas e comentários que envio para controle de qualidade, análise, melhoria e definição de preços do produto, compreensão da demanda e decisões relacionadas ao desenvolvimento e lançamento do serviço.",
    emailUpdates:
      "Concordo que a MegaClick armazene meu endereço de e-mail e envie atualizações sobre o desenvolvimento do site, do serviço e o lançamento da MegaClick.",
    required: "Obrigatório",
    termsLabel: "Termos de Serviço",
    privacyLabel: "Política de Privacidade",
    termsPrivacyPrefix: "Confirmo que li e concordo com os",
    termsPrivacyJoiner: "e a",
    termsPrivacySuffix: "da MegaClick.",
  },

  it: {
    termsPrivacy:
      "Confermo di aver letto e accettato i Termini di Servizio e l'Informativa sulla Privacy di MegaClick.",
    dataUsage:
      "Acconsento all'utilizzo da parte di MegaClick delle risposte e dei feedback che invio per il controllo qualità, l'analisi, il miglioramento e la definizione dei prezzi del prodotto, la comprensione della domanda e le decisioni relative allo sviluppo e al lancio del servizio.",
    emailUpdates:
      "Acconsento che MegaClick conservi il mio indirizzo e-mail e mi invii aggiornamenti sullo sviluppo del sito, del servizio e sul lancio di MegaClick.",
    required: "Obbligatorio",
    termsLabel: "Termini di Servizio",
    privacyLabel: "Informativa sulla Privacy",
    termsPrivacyPrefix: "Confermo di aver letto e accettato i",
    termsPrivacyJoiner: "e l’",
    termsPrivacySuffix: "di MegaClick.",
  },

  ru: {
    termsPrivacy:
      "Я подтверждаю, что прочитал(а) и согласен(на) с Условиями использования и Политикой конфиденциальности MegaClick.",
    dataUsage:
      "Я соглашаюсь с тем, что MegaClick может использовать мои ответы и отзывы для контроля качества, анализа, улучшения продукта и ценообразования, понимания спроса и принятия решений о разработке и запуске сервиса.",
    emailUpdates:
      "Я соглашаюсь с тем, что MegaClick может хранить мой адрес электронной почты и отправлять мне обновления о разработке сайта, сервиса и запуске MegaClick.",
    required: "Обязательно",
    termsLabel: "Условия использования",
    privacyLabel: "Политика конфиденциальности",
    termsPrivacyPrefix: "Я подтверждаю, что прочитал(а) и согласен(на) с",
    termsPrivacyJoiner: "и",
    termsPrivacySuffix: "MegaClick.",
  },

  hi: {
    termsPrivacy:
      "मैं पुष्टि करता/करती हूँ कि मैंने MegaClick की सेवा की शर्तें और गोपनीयता नीति पढ़ ली हैं और उनसे सहमत हूँ।",
    dataUsage:
      "मैं सहमत हूँ कि MegaClick मेरे द्वारा भेजे गए उत्तरों और प्रतिक्रिया का उपयोग गुणवत्ता नियंत्रण, विश्लेषण, उत्पाद सुधार और मूल्य निर्धारण, मांग को समझने तथा सेवा के विकास और लॉन्च से संबंधित निर्णय लेने के लिए कर सकता है।",
    emailUpdates:
      "मैं सहमत हूँ कि MegaClick मेरा ईमेल पता संग्रहीत कर सकता है और वेबसाइट, सेवा के विकास तथा MegaClick के लॉन्च से संबंधित अपडेट भेज सकता है।",
    required: "आवश्यक",
    termsLabel: "सेवा की शर्तें",
    privacyLabel: "गोपनीयता नीति",
    termsPrivacyPrefix: "मैं पुष्टि करता/करती हूँ कि मैंने",
    termsPrivacyJoiner: "और",
    termsPrivacySuffix: "MegaClick की नीतियाँ पढ़ ली हैं और उनसे सहमत हूँ।",
  },

  tr: {
    termsPrivacy:
      "MegaClick Kullanım Koşullarını ve Gizlilik Politikasını okuduğumu ve kabul ettiğimi onaylıyorum.",
    dataUsage:
      "MegaClick'in gönderdiğim yanıtları ve geri bildirimleri kalite kontrolü, analiz, ürün geliştirme ve fiyatlandırma, talebi anlama ve hizmetin geliştirilmesi ile piyasaya sunulmasına ilişkin kararlar için kullanmasını kabul ediyorum.",
    emailUpdates:
      "MegaClick'in e-posta adresimi saklamasını ve web sitesi, hizmet geliştirme ve MegaClick'in lansmanı hakkında güncellemeler göndermesini kabul ediyorum.",
    required: "Gerekli",
    termsLabel: "Kullanım Koşulları",
    privacyLabel: "Gizlilik Politikası",
    termsPrivacyPrefix: "MegaClick",
    termsPrivacyJoiner: "ve",
    termsPrivacySuffix: "koşullarını ve gizlilik politikasını okuduğumu ve kabul ettiğimi onaylıyorum.",
  },

  nl: {
    termsPrivacy:
      "Ik bevestig dat ik de Gebruiksvoorwaarden en het Privacybeleid van MegaClick heb gelezen en ermee akkoord ga.",
    dataUsage:
      "Ik ga ermee akkoord dat MegaClick mijn ingezonden antwoorden en feedback gebruikt voor kwaliteitscontrole, analyse, productverbetering en prijsstelling, het begrijpen van de vraag en beslissingen over de ontwikkeling en lancering van de dienst.",
    emailUpdates:
      "Ik ga ermee akkoord dat MegaClick mijn e-mailadres opslaat en mij updates stuurt over de ontwikkeling van de website, de dienst en de lancering van MegaClick.",
    required: "Verplicht",
    termsLabel: "Gebruiksvoorwaarden",
    privacyLabel: "Privacybeleid",
    termsPrivacyPrefix: "Ik bevestig dat ik de",
    termsPrivacyJoiner: "en het",
    termsPrivacySuffix: "van MegaClick heb gelezen en ermee akkoord ga.",
  },

  pl: {
    termsPrivacy:
      "Potwierdzam, że przeczytałem/am i akceptuję Warunki korzystania oraz Politykę prywatności MegaClick.",
    dataUsage:
      "Zgadzam się, aby MegaClick wykorzystywał moje przesłane odpowiedzi i opinie do kontroli jakości, analizy, ulepszania produktu i ustalania cen, badania popytu oraz podejmowania decyzji dotyczących rozwoju i uruchomienia usługi.",
    emailUpdates:
      "Zgadzam się, aby MegaClick przechowywał mój adres e-mail i wysyłał mi aktualizacje dotyczące rozwoju strony, usługi i uruchomienia MegaClick.",
    required: "Wymagane",
    termsLabel: "Warunki korzystania",
    privacyLabel: "Polityka prywatności",
    termsPrivacyPrefix: "Potwierdzam, że przeczytałem/am i akceptuję",
    termsPrivacyJoiner: "oraz",
    termsPrivacySuffix: "MegaClick.",
  },

  sv: {
    termsPrivacy:
      "Jag bekräftar att jag har läst och godkänner MegaClicks användarvillkor och integritetspolicy.",
    dataUsage:
      "Jag godkänner att MegaClick använder mina inskickade svar och min feedback för kvalitetskontroll, analys, produktförbättring och prissättning, för att förstå efterfrågan samt för beslut om utveckling och lansering av tjänsten.",
    emailUpdates:
      "Jag godkänner att MegaClick lagrar min e-postadress och skickar uppdateringar om utvecklingen av webbplatsen, tjänsten och lanseringen av MegaClick.",
    required: "Obligatoriskt",
    termsLabel: "Användarvillkor",
    privacyLabel: "Integritetspolicy",
    termsPrivacyPrefix: "Jag bekräftar att jag har läst och godkänner MegaClicks",
    termsPrivacyJoiner: "och",
    termsPrivacySuffix: ".",
  },

  da: {
    termsPrivacy:
      "Jeg bekræfter, at jeg har læst og accepterer MegaClicks servicevilkår og privatlivspolitik.",
    dataUsage:
      "Jeg accepterer, at MegaClick må bruge mine indsendte svar og feedback til kvalitetskontrol, analyse, produktforbedring og prisfastsættelse, forståelse af efterspørgsel samt beslutninger om udvikling og lancering af tjenesten.",
    emailUpdates:
      "Jeg accepterer, at MegaClick gemmer min e-mailadresse og sender mig opdateringer om udviklingen af webstedet, tjenesten og lanceringen af MegaClick.",
    required: "Påkrævet",
    termsLabel: "Servicevilkår",
    privacyLabel: "Privatlivspolitik",
    termsPrivacyPrefix: "Jeg bekræfter, at jeg har læst og accepterer MegaClicks",
    termsPrivacyJoiner: "og",
    termsPrivacySuffix: ".",
  },

  no: {
    termsPrivacy:
      "Jeg bekrefter at jeg har lest og godtar MegaClicks bruksvilkår og personvernerklæring.",
    dataUsage:
      "Jeg samtykker til at MegaClick kan bruke svarene og tilbakemeldingene jeg sender inn til kvalitetskontroll, analyse, produktforbedring og prissetting, forståelse av etterspørsel og beslutninger om utvikling og lansering av tjenesten.",
    emailUpdates:
      "Jeg samtykker til at MegaClick lagrer e-postadressen min og sender meg oppdateringer om utviklingen av nettstedet, tjenesten og lanseringen av MegaClick.",
    required: "Påkrevd",
    termsLabel: "Bruksvilkår",
    privacyLabel: "Personvernerklæring",
    termsPrivacyPrefix: "Jeg bekrefter at jeg har lest og godtar MegaClicks",
    termsPrivacyJoiner: "og",
    termsPrivacySuffix: ".",
  },

  th: {
    termsPrivacy:
      "ข้าพเจ้าขอยืนยันว่าได้อ่านและยอมรับข้อกำหนดการใช้งานและนโยบายความเป็นส่วนตัวของ MegaClick",
    dataUsage:
      "ข้าพเจ้ายินยอมให้ MegaClick ใช้คำตอบและความคิดเห็นที่ส่งมาเพื่อการควบคุมคุณภาพ การวิเคราะห์ การปรับปรุงผลิตภัณฑ์และการกำหนดราคา การทำความเข้าใจความต้องการ และการตัดสินใจเกี่ยวกับการพัฒนาและเปิดตัวบริการ",
    emailUpdates:
      "ข้าพเจ้ายินยอมให้ MegaClick จัดเก็บที่อยู่อีเมลของข้าพเจ้าและส่งข้อมูลอัปเดตเกี่ยวกับการพัฒนาเว็บไซต์ บริการ และการเปิดตัว MegaClick",
    required: "จำเป็น",
    termsLabel: "ข้อกำหนดการใช้งาน",
    privacyLabel: "นโยบายความเป็นส่วนตัว",
    termsPrivacyPrefix: "ข้าพเจ้าขอยืนยันว่าได้อ่านและยอมรับ",
    termsPrivacyJoiner: "และ",
    termsPrivacySuffix: "ของ MegaClick",
  },
};

export function getSurveyConsentText(language: string) {
  const normalized = language
    ?.split("-")[0]
    .toLowerCase() as SupportedLanguage;

  return consentTexts[normalized] ?? consentTexts.en;
}

export function getDefaultSurveyConsent(): SurveyConsent {
  return {
    terms_privacy_consent: false,
    data_usage_consent: false,
    email_updates_consent: false,
  };
}

export function validateSurveyConsent(
  consent: SurveyConsent,
  requireDataUsage = true
) {
  return (
    consent.terms_privacy_consent === true &&
    consent.email_updates_consent === true &&
    (!requireDataUsage ||
      consent.data_usage_consent === true)
  );
}

export default getSurveyConsentText;