type SupportedLanguage =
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

const consentTexts: Record<
  SupportedLanguage,
  string
> = {
  he:
    "אני מאשר/ת שקראתי את מדיניות הפרטיות ואת תנאי השימוש, ומסכים/ה לכך ש-MegaClick תאסוף ותשמור את כתובת האימייל ואת התשובות שאשלח במסגרת הסקר, לצורך ניהול הסקר, ניתוח המשוב ועדכונים הקשורים ל-MegaClick. פרטים נוספים זמינים במדיניות הפרטיות.",

  en:
    "I confirm that I have read the Privacy Policy and Terms of Use, and consent to MegaClick collecting and storing my email address and the answers I submit as part of this survey for survey administration, feedback analysis, and MegaClick-related updates. More information is available in the Privacy Policy.",

  es:
    "Confirmo que he leído la Política de Privacidad y los Términos de Uso, y doy mi consentimiento para que MegaClick recopile y almacene mi dirección de correo electrónico y las respuestas que envíe como parte de esta encuesta para administrar la encuesta, analizar los comentarios y enviar actualizaciones relacionadas con MegaClick. Más información está disponible en la Política de Privacidad.",

  fr:
    "Je confirme avoir lu la Politique de confidentialité et les Conditions d'utilisation, et j'accepte que MegaClick collecte et conserve mon adresse e-mail ainsi que les réponses que j'envoie dans le cadre de cette enquête afin d'administrer l'enquête, d'analyser les retours et d'envoyer des mises à jour liées à MegaClick. Plus d'informations sont disponibles dans la Politique de confidentialité.",

  de:
    "Ich bestätige, dass ich die Datenschutzerklärung und die Nutzungsbedingungen gelesen habe, und stimme zu, dass MegaClick meine E-Mail-Adresse sowie meine im Rahmen dieser Umfrage übermittelten Antworten zur Durchführung der Umfrage, zur Analyse des Feedbacks und für Updates zu MegaClick erhebt und speichert. Weitere Informationen finden Sie in der Datenschutzerklärung.",

  ar:
    "أؤكد أنني قرأت سياسة الخصوصية وشروط الاستخدام، وأوافق على أن تقوم MegaClick بجمع وحفظ عنوان بريدي الإلكتروني والإجابات التي أرسلها ضمن هذا الاستبيان لأغراض إدارة الاستبيان وتحليل الملاحظات وإرسال التحديثات المتعلقة بـ MegaClick. تتوفر معلومات إضافية في سياسة الخصوصية.",

  zh:
    "我确认已阅读《隐私政策》和《使用条款》，并同意 MegaClick 收集和保存我在本调查中提交的电子邮件地址及回答，用于管理调查、分析反馈以及发送与 MegaClick 相关的更新。更多信息请参阅《隐私政策》。",

  ja:
    "プライバシーポリシーおよび利用規約を読み、同意したことを確認します。また、アンケートの管理、フィードバックの分析、MegaClick に関する更新情報の提供を目的として、MegaClick が私のメールアドレスおよびこのアンケートで送信する回答を収集・保存することに同意します。詳しくはプライバシーポリシーをご覧ください。",

  ko:
    "개인정보 처리방침 및 이용약관을 읽었음을 확인하며 이에 동의합니다. 또한 설문조사 운영, 의견 분석 및 MegaClick 관련 업데이트 제공을 위해 MegaClick이 제 이메일 주소와 본 설문조사에서 제출하는 답변을 수집하고 보관하는 것에 동의합니다. 자세한 내용은 개인정보 처리방침에서 확인할 수 있습니다.",

  pt:
    "Confirmo que li a Política de Privacidade e os Termos de Uso e concordo que a MegaClick colete e armazene meu endereço de e-mail e as respostas que eu enviar nesta pesquisa para administrar a pesquisa, analisar os comentários e enviar atualizações relacionadas à MegaClick. Mais informações estão disponíveis na Política de Privacidade.",

  it:
    "Confermo di aver letto l'Informativa sulla Privacy e i Termini di Utilizzo e acconsento alla raccolta e conservazione da parte di MegaClick del mio indirizzo e-mail e delle risposte che invierò nell'ambito di questo sondaggio, al fine di gestire il sondaggio, analizzare i feedback e fornire aggiornamenti relativi a MegaClick. Ulteriori informazioni sono disponibili nell'Informativa sulla Privacy.",

  ru:
    "Я подтверждаю, что прочитал(а) Политику конфиденциальности и Условия использования, и соглашаюсь с тем, что MegaClick может собирать и хранить мой адрес электронной почты и ответы, которые я отправляю в рамках этого опроса, для проведения опроса, анализа отзывов и отправки обновлений, связанных с MegaClick. Дополнительная информация доступна в Политике конфиденциальности.",

  hi:
    "मैं पुष्टि करता/करती हूँ कि मैंने गोपनीयता नीति और उपयोग की शर्तें पढ़ ली हैं और सहमत हूँ कि MegaClick इस सर्वेक्षण को संचालित करने, प्रतिक्रियाओं का विश्लेषण करने और MegaClick से संबंधित अपडेट भेजने के लिए मेरा ईमेल पता तथा इस सर्वेक्षण में मेरे द्वारा भेजे गए उत्तर एकत्र और संग्रहीत कर सकता है। अधिक जानकारी गोपनीयता नीति में उपलब्ध है।",

  tr:
    "Gizlilik Politikası'nı ve Kullanım Koşulları'nı okuduğumu onaylıyor ve MegaClick'in anketi yönetmek, geri bildirimleri analiz etmek ve MegaClick ile ilgili güncellemeler göndermek amacıyla e-posta adresimi ve bu ankette gönderdiğim yanıtları toplamasına ve saklamasına izin veriyorum. Daha fazla bilgi Gizlilik Politikası'nda mevcuttur.",

  nl:
    "Ik bevestig dat ik het Privacybeleid en de Gebruiksvoorwaarden heb gelezen en ga ermee akkoord dat MegaClick mijn e-mailadres en de antwoorden die ik in deze enquête indien verzamelt en opslaat voor het beheren van de enquête, het analyseren van feedback en het versturen van updates over MegaClick. Meer informatie is beschikbaar in het Privacybeleid.",

  pl:
    "Potwierdzam, że zapoznałem/am się z Polityką prywatności i Warunkami korzystania oraz wyrażam zgodę na gromadzenie i przechowywanie przez MegaClick mojego adresu e-mail oraz odpowiedzi przesłanych w ramach tej ankiety w celu przeprowadzenia ankiety, analizy opinii i przesyłania aktualizacji dotyczących MegaClick. Więcej informacji znajduje się w Polityce prywatności.",

  sv:
    "Jag bekräftar att jag har läst integritetspolicyn och användarvillkoren och samtycker till att MegaClick samlar in och lagrar min e-postadress och de svar jag skickar inom ramen för denna enkät för att administrera enkäten, analysera feedback och skicka uppdateringar om MegaClick. Mer information finns i integritetspolicyn.",

  da:
    "Jeg bekræfter, at jeg har læst privatlivspolitikken og brugsbetingelserne og accepterer, at MegaClick indsamler og opbevarer min e-mailadresse og de svar, jeg indsender som en del af denne undersøgelse, med henblik på at administrere undersøgelsen, analysere feedback og sende opdateringer om MegaClick. Flere oplysninger findes i privatlivspolitikken.",

  no:
    "Jeg bekrefter at jeg har lest personvernerklæringen og bruksvilkårene, og samtykker til at MegaClick samler inn og lagrer e-postadressen min og svarene jeg sender inn som en del av denne undersøkelsen, for å administrere undersøkelsen, analysere tilbakemeldinger og sende oppdateringer om MegaClick. Mer informasjon finnes i personvernerklæringen.",

  th:
    "ข้าพเจ้าขอยืนยันว่าได้อ่านนโยบายความเป็นส่วนตัวและข้อกำหนดการใช้งานแล้ว และยินยอมให้ MegaClick เก็บรวบรวมและจัดเก็บที่อยู่อีเมลและคำตอบที่ข้าพเจ้าส่งในแบบสำรวจนี้ เพื่อดำเนินการแบบสำรวจ วิเคราะห์ความคิดเห็น และส่งข้อมูลอัปเดตที่เกี่ยวข้องกับ MegaClick สามารถดูข้อมูลเพิ่มเติมได้ในนโยบายความเป็นส่วนตัว",
};

export function getSurveyConsentText(
  language: string
): string {
  const normalized =
    language
      ?.split("-")[0]
      .toLowerCase() as SupportedLanguage;

  return (
    consentTexts[normalized] ??
    consentTexts.en
  );
}

export default getSurveyConsentText;