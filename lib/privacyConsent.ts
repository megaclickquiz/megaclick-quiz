const texts: Record<string, string> = {
    he: "אני מאשר/ת ל-MegaClick לשמור את כתובת האימייל שלי ואת תשובות הסקר לצורך ניתוח, שיפור השירות ועדכונים הקשורים אליו.",
  
    en: "I confirm that MegaClick may store the email address I provide and my survey answers for analysis, service improvement, and related updates.",
  
    es: "Confirmo que MegaClick puede guardar mi correo electrónico y mis respuestas de la encuesta para análisis, mejora del servicio y actualizaciones relacionadas.",
  
    fr: "Je confirme que MegaClick peut enregistrer mon adresse e-mail et mes réponses au sondage pour l'analyse, l'amélioration du service et les mises à jour associées.",
  
    de: "Ich bestätige, dass MegaClick meine E-Mail-Adresse und meine Umfrageantworten zur Analyse, Verbesserung des Dienstes und für damit verbundene Updates speichern darf.",
  
    ar: "أؤكد أن MegaClick يمكنه حفظ عنوان بريدي الإلكتروني وإجاباتي على الاستبيان لأغراض التحليل وتحسين الخدمة والتحديثات المرتبطة بها.",
  
    zh: "我确认 MegaClick 可以保存我提供的电子邮件地址和调查回答，用于分析、改进服务以及相关更新。",
  
    ja: "MegaClick が、分析、サービス改善、および関連する更新のために、私が提供するメールアドレスとアンケート回答を保存することに同意します。",
  
    ko: "MegaClick이 분석, 서비스 개선 및 관련 업데이트를 위해 제가 제공한 이메일 주소와 설문 답변을 저장할 수 있음에 동의합니다.",
  
    pt: "Confirmo que a MegaClick pode armazenar meu endereço de e-mail e minhas respostas à pesquisa para análise, melhoria do serviço e atualizações relacionadas.",
  
    it: "Confermo che MegaClick può conservare il mio indirizzo e-mail e le mie risposte al sondaggio per analisi, miglioramento del servizio e aggiornamenti correlati.",
  
    ru: "Я подтверждаю, что MegaClick может хранить мой адрес электронной почты и ответы на опрос для анализа, улучшения сервиса и связанных обновлений.",
  
    hi: "मैं पुष्टि करता/करती हूँ कि MegaClick विश्लेषण, सेवा में सुधार और संबंधित अपडेट के लिए मेरे ईमेल पते और सर्वेक्षण के उत्तर सहेज सकता है।",
  
    tr: "MegaClick'in analiz, hizmet geliştirme ve ilgili güncellemeler için sağladığım e-posta adresini ve anket yanıtlarımı saklayabileceğini kabul ediyorum.",
  
    nl: "Ik bevestig dat MegaClick mijn e-mailadres en mijn antwoorden op de enquête mag opslaan voor analyse, serviceverbetering en gerelateerde updates.",
  
    pl: "Potwierdzam, że MegaClick może przechowywać mój adres e-mail i odpowiedzi z ankiety w celu analizy, ulepszania usługi i powiązanych aktualizacji.",
  
    sv: "Jag bekräftar att MegaClick får lagra min e-postadress och mina enkätsvar för analys, förbättring av tjänsten och relaterade uppdateringar.",
  
    da: "Jeg bekræfter, at MegaClick må gemme min e-mailadresse og mine svar på undersøgelsen til analyse, forbedring af tjenesten og relaterede opdateringer.",
  
    no: "Jeg bekrefter at MegaClick kan lagre e-postadressen min og svarene mine i undersøkelsen for analyse, forbedring av tjenesten og relaterte oppdateringer.",
  
    th: "ฉันยืนยันว่า MegaClick สามารถจัดเก็บอีเมลและคำตอบแบบสำรวจของฉันเพื่อการวิเคราะห์ การปรับปรุงบริการ และการอัปเดตที่เกี่ยวข้องได้"
  };
  
  export function getSurveyConsentText(language: string) {
    return texts[language] ?? texts.en;
  }