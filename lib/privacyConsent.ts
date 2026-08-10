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

export type SurveyConsentText = {
  termsPrivacy: string;
  dataUsage: string;
  required: string;
};

const consentTexts: Record<
  SupportedLanguage,
  SurveyConsentText
> = {
  he: {
    termsPrivacy:
      "אני מאשר/ת שקראתי ואני מסכים/ה לתנאי השימוש ולמדיניות הפרטיות של MegaClick.",
    dataUsage:
      "אני מאשר/ת ל-MegaClick לאסוף ולשמור את כתובת האימייל שלי במאגר MegaClick, לשלוח אליי מיילים הקשורים ל-MegaClick, ולהשתמש בתשובות ובמשוב שאמסור לצורך בקרת איכות, שיפור השירות, פיתוח ותכנון מוצרים, ניתוח צרכים, תמחור וקבלת החלטות עסקיות.",
    required: "יש לאשר את שתי האפשרויות כדי לשלוח.",
  },

  en: {
    termsPrivacy:
      "I confirm that I have read and agree to MegaClick's Terms of Service and Privacy Policy.",
    dataUsage:
      "I consent to MegaClick collecting and storing my email address in the MegaClick database, sending me emails related to MegaClick, and using my answers and feedback for quality control, service improvement, product development and planning, needs analysis, pricing, and business decision-making.",
    required:
      "Both options must be accepted before submitting.",
  },

  es: {
    termsPrivacy:
      "Confirmo que he leído y acepto los Términos de Servicio y la Política de Privacidad de MegaClick.",
    dataUsage:
      "Doy mi consentimiento para que MegaClick recopile y almacene mi dirección de correo electrónico en la base de datos de MegaClick, me envíe correos relacionados con MegaClick y utilice mis respuestas y comentarios para el control de calidad, la mejora del servicio, el desarrollo y planificación de productos, el análisis de necesidades, la fijación de precios y la toma de decisiones comerciales.",
    required:
      "Debes aceptar ambas opciones antes de enviar.",
  },

  fr: {
    termsPrivacy:
      "Je confirme avoir lu et accepté les Conditions d'utilisation et la Politique de confidentialité de MegaClick.",
    dataUsage:
      "J'accepte que MegaClick collecte et conserve mon adresse e-mail dans sa base de données, m'envoie des e-mails liés à MegaClick et utilise mes réponses et commentaires à des fins de contrôle qualité, d'amélioration du service, de développement et de planification des produits, d'analyse des besoins, de tarification et de prise de décisions commerciales.",
    required:
      "Les deux options doivent être acceptées avant l'envoi.",
  },

  de: {
    termsPrivacy:
      "Ich bestätige, dass ich die Nutzungsbedingungen und die Datenschutzerklärung von MegaClick gelesen habe und ihnen zustimme.",
    dataUsage:
      "Ich stimme zu, dass MegaClick meine E-Mail-Adresse in der MegaClick-Datenbank erhebt und speichert, mir E-Mails im Zusammenhang mit MegaClick sendet und meine Antworten und mein Feedback zur Qualitätskontrolle, Verbesserung des Dienstes, Produktentwicklung und -planung, Bedarfsanalyse, Preisgestaltung und geschäftlichen Entscheidungsfindung verwendet.",
    required:
      "Beide Optionen müssen vor dem Absenden akzeptiert werden.",
  },

  ar: {
    termsPrivacy:
      "أؤكد أنني قرأت ووافقت على شروط استخدام MegaClick وسياسة الخصوصية.",
    dataUsage:
      "أوافق على أن تقوم MegaClick بجمع عنوان بريدي الإلكتروني وتخزينه في قاعدة بيانات MegaClick، وإرسال رسائل بريد إلكتروني مرتبطة بـ MegaClick إليّ، واستخدام إجاباتي وملاحظاتي لأغراض مراقبة الجودة وتحسين الخدمة وتطوير المنتجات والتخطيط لها وتحليل الاحتياجات والتسعير واتخاذ القرارات التجارية.",
    required:
      "يجب الموافقة على الخيارين قبل الإرسال.",
  },

  zh: {
    termsPrivacy:
      "我确认已阅读并同意 MegaClick 的服务条款和隐私政策。",
    dataUsage:
      "我同意 MegaClick 收集并将我的电子邮件地址存储在 MegaClick 数据库中，向我发送与 MegaClick 相关的电子邮件，并将我的回答和反馈用于质量控制、服务改进、产品开发与规划、需求分析、定价以及业务决策。",
    required:
      "提交前必须同意这两个选项。",
  },

  ja: {
    termsPrivacy:
      "MegaClick の利用規約およびプライバシーポリシーを読み、これらに同意することを確認します。",
    dataUsage:
      "MegaClick が私のメールアドレスを MegaClick のデータベースに収集・保存し、MegaClick に関連するメールを送信し、私の回答やフィードバックを品質管理、サービス改善、製品開発・計画、ニーズ分析、価格設定、事業上の意思決定に利用することに同意します。",
    required:
      "送信する前に両方の項目に同意する必要があります。",
  },

  ko: {
    termsPrivacy:
      "MegaClick의 이용약관 및 개인정보 처리방침을 읽었으며 이에 동의합니다.",
    dataUsage:
      "MegaClick이 제 이메일 주소를 MegaClick 데이터베이스에 수집 및 저장하고, MegaClick과 관련된 이메일을 보내며, 제 답변과 피드백을 품질 관리, 서비스 개선, 제품 개발 및 계획, 요구사항 분석, 가격 책정 및 비즈니스 의사결정에 사용하는 것에 동의합니다.",
    required:
      "제출하기 전에 두 항목 모두에 동의해야 합니다.",
  },

  pt: {
    termsPrivacy:
      "Confirmo que li e aceito os Termos de Serviço e a Política de Privacidade da MegaClick.",
    dataUsage:
      "Concordo que a MegaClick colete e armazene meu endereço de e-mail no banco de dados da MegaClick, envie e-mails relacionados à MegaClick e utilize minhas respostas e comentários para controle de qualidade, melhoria do serviço, desenvolvimento e planejamento de produtos, análise de necessidades, definição de preços e tomada de decisões comerciais.",
    required:
      "As duas opções devem ser aceitas antes do envio.",
  },

  it: {
    termsPrivacy:
      "Confermo di aver letto e accettato i Termini di Servizio e l'Informativa sulla Privacy di MegaClick.",
    dataUsage:
      "Acconsento alla raccolta e conservazione da parte di MegaClick del mio indirizzo e-mail nel database di MegaClick, all'invio di e-mail relative a MegaClick e all'utilizzo delle mie risposte e dei miei feedback per il controllo qualità, il miglioramento del servizio, lo sviluppo e la pianificazione dei prodotti, l'analisi delle esigenze, la definizione dei prezzi e le decisioni aziendali.",
    required:
      "Entrambe le opzioni devono essere accettate prima dell'invio.",
  },

  ru: {
    termsPrivacy:
      "Я подтверждаю, что прочитал(а) и принимаю Условия использования и Политику конфиденциальности MegaClick.",
    dataUsage:
      "Я соглашаюсь с тем, что MegaClick собирает и хранит мой адрес электронной почты в базе данных MegaClick, отправляет мне электронные письма, связанные с MegaClick, и использует мои ответы и отзывы для контроля качества, улучшения сервиса, разработки и планирования продуктов, анализа потребностей, ценообразования и принятия бизнес-решений.",
    required:
      "Перед отправкой необходимо принять оба варианта.",
  },

  hi: {
    termsPrivacy:
      "मैं पुष्टि करता/करती हूँ कि मैंने MegaClick की सेवा की शर्तें और गोपनीयता नीति पढ़ ली हैं और उनसे सहमत हूँ।",
    dataUsage:
      "मैं सहमत हूँ कि MegaClick मेरा ईमेल पता अपने डेटाबेस में एकत्र और संग्रहीत कर सकता है, मुझे MegaClick से संबंधित ईमेल भेज सकता है, और मेरे उत्तरों तथा प्रतिक्रिया का उपयोग गुणवत्ता नियंत्रण, सेवा सुधार, उत्पाद विकास और योजना, आवश्यकताओं के विश्लेषण, मूल्य निर्धारण और व्यावसायिक निर्णयों के लिए कर सकता है।",
    required:
      "सबमिट करने से पहले दोनों विकल्पों को स्वीकार करना आवश्यक है।",
  },

  tr: {
    termsPrivacy:
      "MegaClick Kullanım Koşulları'nı ve Gizlilik Politikası'nı okuduğumu ve kabul ettiğimi onaylıyorum.",
    dataUsage:
      "MegaClick'in e-posta adresimi MegaClick veritabanında toplamasına ve saklamasına, MegaClick ile ilgili e-postalar göndermesine ve yanıtlarımı ve geri bildirimlerimi kalite kontrolü, hizmet geliştirme, ürün geliştirme ve planlama, ihtiyaç analizi, fiyatlandırma ve ticari karar alma amacıyla kullanmasına izin veriyorum.",
    required:
      "Göndermeden önce her iki seçeneğin de kabul edilmesi gerekir.",
  },

  nl: {
    termsPrivacy:
      "Ik bevestig dat ik de Gebruiksvoorwaarden en het Privacybeleid van MegaClick heb gelezen en ermee akkoord ga.",
    dataUsage:
      "Ik geef toestemming aan MegaClick om mijn e-mailadres te verzamelen en op te slaan in de MegaClick-database, mij e-mails over MegaClick te sturen en mijn antwoorden en feedback te gebruiken voor kwaliteitscontrole, verbetering van de service, productontwikkeling en -planning, behoeftenanalyses, prijsstelling en zakelijke besluitvorming.",
    required:
      "Beide opties moeten worden geaccepteerd voordat je verzendt.",
  },

  pl: {
    termsPrivacy:
      "Potwierdzam, że zapoznałem/am się z Regulaminem i Polityką prywatności MegaClick oraz je akceptuję.",
    dataUsage:
      "Wyrażam zgodę na gromadzenie i przechowywanie przez MegaClick mojego adresu e-mail w bazie MegaClick, wysyłanie mi wiadomości e-mail związanych z MegaClick oraz wykorzystywanie moich odpowiedzi i opinii do kontroli jakości, ulepszania usługi, rozwoju i planowania produktów, analizy potrzeb, ustalania cen i podejmowania decyzji biznesowych.",
    required:
      "Przed wysłaniem należy zaakceptować obie opcje.",
  },

  sv: {
    termsPrivacy:
      "Jag bekräftar att jag har läst och godkänner MegaClicks användarvillkor och integritetspolicy.",
    dataUsage:
      "Jag samtycker till att MegaClick samlar in och lagrar min e-postadress i MegaClicks databas, skickar e-postmeddelanden relaterade till MegaClick och använder mina svar och min feedback för kvalitetskontroll, förbättring av tjänsten, produktutveckling och planering, behovsanalys, prissättning och affärsbeslut.",
    required:
      "Båda alternativen måste godkännas innan du skickar.",
  },

  da: {
    termsPrivacy:
      "Jeg bekræfter, at jeg har læst og accepterer MegaClicks brugsbetingelser og privatlivspolitik.",
    dataUsage:
      "Jeg giver samtykke til, at MegaClick indsamler og gemmer min e-mailadresse i MegaClicks database, sender mig e-mails relateret til MegaClick og bruger mine svar og min feedback til kvalitetskontrol, forbedring af tjenesten, produktudvikling og -planlægning, behovsanalyse, prisfastsættelse og forretningsmæssige beslutninger.",
    required:
      "Begge muligheder skal accepteres, før du sender.",
  },

  no: {
    termsPrivacy:
      "Jeg bekrefter at jeg har lest og godtar MegaClicks bruksvilkår og personvernerklæring.",
    dataUsage:
      "Jeg samtykker til at MegaClick samler inn og lagrer e-postadressen min i MegaClicks database, sender meg e-poster knyttet til MegaClick og bruker svarene og tilbakemeldingene mine til kvalitetskontroll, forbedring av tjenesten, produktutvikling og planlegging, behovsanalyse, prissetting og forretningsbeslutninger.",
    required:
      "Begge alternativene må godtas før innsending.",
  },

  th: {
    termsPrivacy:
      "ข้าพเจ้าขอยืนยันว่าได้อ่านและยอมรับข้อกำหนดการใช้งานและนโยบายความเป็นส่วนตัวของ MegaClick แล้ว",
    dataUsage:
      "ข้าพเจ้ายินยอมให้ MegaClick เก็บรวบรวมและจัดเก็บที่อยู่อีเมลของข้าพเจ้าไว้ในฐานข้อมูล MegaClick ส่งอีเมลที่เกี่ยวข้องกับ MegaClick และใช้คำตอบและความคิดเห็นของข้าพเจ้าเพื่อการควบคุมคุณภาพ การปรับปรุงบริการ การพัฒนาและวางแผนผลิตภัณฑ์ การวิเคราะห์ความต้องการ การกำหนดราคา และการตัดสินใจทางธุรกิจ",
    required:
      "ต้องยอมรับทั้งสองตัวเลือกก่อนส่งข้อมูล",
  },
};

export function getSurveyConsentText(
  language: string
): SurveyConsentText {
  const normalized =
    language?.split("-")[0].toLowerCase() as SupportedLanguage;

  return consentTexts[normalized] ?? consentTexts.en;
}

export default getSurveyConsentText;