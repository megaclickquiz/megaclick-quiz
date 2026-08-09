"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const copy: Record<
  string,
  {
    title: string;
    body: string;
    button: string;
  }
> = {
  he: {
    title: "לפני שנמשיך",
    body: "כדי להיכנס לאתר צריך לאשר. לאחר האישור Google Analytics יוכל למדוד שימוש באתר. כששולחים טפסים, אנחנו שומרים את המידע שנשלח בהתאם לאישור שבטופס.",
    button: "אני מאשר/ת וממשיך/ה",
  },

  en: {
    title: "Before you continue",
    body: "You need to accept to enter the site. After acceptance, Google Analytics may measure site usage. When you submit a form, we store the information you submit as described in the form consent.",
    button: "Accept and continue",
  },

  es: {
    title: "Antes de continuar",
    body: "Debes aceptar para entrar al sitio. Después de aceptar, Google Analytics puede medir el uso del sitio. Cuando envías un formulario, guardamos la información que envías según el consentimiento del formulario.",
    button: "Aceptar y continuar",
  },

  fr: {
    title: "Avant de continuer",
    body: "Vous devez accepter pour entrer sur le site. Après acceptation, Google Analytics peut mesurer l'utilisation du site. Lorsque vous envoyez un formulaire, nous enregistrons les informations envoyées selon le consentement du formulaire.",
    button: "Accepter et continuer",
  },

  de: {
    title: "Bevor Sie fortfahren",
    body: "Sie müssen zustimmen, um die Website zu betreten. Nach Ihrer Zustimmung kann Google Analytics die Nutzung der Website messen. Beim Absenden eines Formulars speichern wir die übermittelten Informationen gemäß der Zustimmung im Formular.",
    button: "Akzeptieren und fortfahren",
  },

  ar: {
    title: "قبل المتابعة",
    body: "يجب الموافقة للدخول إلى الموقع. بعد الموافقة، قد يستخدم Google Analytics لقياس استخدام الموقع. عند إرسال نموذج، نحفظ المعلومات التي ترسلها وفقًا للموافقة في النموذج.",
    button: "موافقة ومتابعة",
  },

  zh: {
    title: "继续之前",
    body: "您需要同意才能进入网站。同意后，Google Analytics 可能会衡量网站使用情况。提交表单时，我们会按照表单中的同意内容保存您提交的信息。",
    button: "同意并继续",
  },

  ja: {
    title: "続行する前に",
    body: "サイトに入るには同意が必要です。同意後、Google Analytics がサイトの利用状況を測定する場合があります。フォームを送信すると、フォームの同意内容に従って送信情報を保存します。",
    button: "同意して続行",
  },

  ko: {
    title: "계속하기 전에",
    body: "사이트에 들어가려면 동의해야 합니다. 동의 후 Google Analytics가 사이트 이용을 측정할 수 있습니다. 양식을 제출하면 양식의 동의 내용에 따라 제출한 정보를 저장합니다.",
    button: "동의하고 계속",
  },

  pt: {
    title: "Antes de continuar",
    body: "É necessário aceitar para entrar no site. Após aceitar, o Google Analytics poderá medir o uso do site. Ao enviar um formulário, armazenamos as informações enviadas conforme o consentimento do formulário.",
    button: "Aceitar e continuar",
  },

  it: {
    title: "Prima di continuare",
    body: "Devi accettare per entrare nel sito. Dopo l'accettazione, Google Analytics può misurare l'utilizzo del sito. Quando invii un modulo, conserviamo le informazioni inviate secondo il consenso del modulo.",
    button: "Accetta e continua",
  },

  ru: {
    title: "Перед продолжением",
    body: "Чтобы войти на сайт, необходимо принять условия. После принятия Google Analytics может измерять использование сайта. При отправке формы мы сохраняем отправленную информацию в соответствии с согласием в форме.",
    button: "Принять и продолжить",
  },

  hi: {
    title: "आगे बढ़ने से पहले",
    body: "साइट में प्रवेश करने के लिए आपको सहमति देनी होगी। सहमति के बाद Google Analytics साइट के उपयोग को माप सकता है। फ़ॉर्म भेजने पर हम फ़ॉर्म में दी गई सहमति के अनुसार भेजी गई जानकारी सहेजते हैं।",
    button: "स्वीकार करें और जारी रखें",
  },

  tr: {
    title: "Devam etmeden önce",
    body: "Siteye girmek için kabul etmeniz gerekir. Kabul ettikten sonra Google Analytics site kullanımını ölçebilir. Bir form gönderdiğinizde, formdaki onaya uygun olarak gönderdiğiniz bilgileri saklarız.",
    button: "Kabul et ve devam et",
  },

  nl: {
    title: "Voordat je doorgaat",
    body: "Je moet accepteren om de site te openen. Na acceptatie kan Google Analytics het gebruik van de site meten. Wanneer je een formulier verstuurt, bewaren we de ingezonden informatie volgens de toestemming in het formulier.",
    button: "Accepteren en doorgaan",
  },

  pl: {
    title: "Zanim przejdziesz dalej",
    body: "Aby wejść na stronę, musisz wyrazić zgodę. Po jej wyrażeniu Google Analytics może mierzyć korzystanie ze strony. Po wysłaniu formularza przechowujemy przesłane informacje zgodnie ze zgodą w formularzu.",
    button: "Akceptuję i kontynuuję",
  },

  sv: {
    title: "Innan du fortsätter",
    body: "Du måste godkänna för att gå in på webbplatsen. Efter godkännande kan Google Analytics mäta användningen av webbplatsen. När du skickar ett formulär sparar vi informationen du skickar enligt formulärets samtycke.",
    button: "Godkänn och fortsätt",
  },

  da: {
    title: "Før du fortsætter",
    body: "Du skal acceptere for at gå ind på webstedet. Efter accept kan Google Analytics måle brugen af webstedet. Når du sender en formular, gemmer vi de oplysninger, du sender, i henhold til samtykket i formularen.",
    button: "Accepter og fortsæt",
  },

  no: {
    title: "Før du fortsetter",
    body: "Du må godta for å gå inn på nettstedet. Etter godkjenning kan Google Analytics måle bruken av nettstedet. Når du sender inn et skjema, lagrer vi informasjonen du sender i henhold til samtykket i skjemaet.",
    button: "Godta og fortsett",
  },

  th: {
    title: "ก่อนดำเนินการต่อ",
    body: "คุณต้องยอมรับเพื่อเข้าสู่เว็บไซต์ หลังจากยอมรับ Google Analytics อาจวัดการใช้งานเว็บไซต์ เมื่อส่งแบบฟอร์ม เราจะเก็บข้อมูลที่คุณส่งตามความยินยอมในแบบฟอร์ม",
    button: "ยอมรับและดำเนินการต่อ",
  },
};

export default function ConsentGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const { language } = useLanguage();

  const [accepted, setAccepted] =
    useState<boolean | null>(null);

  const text =
    copy[language] ?? copy.en;

  useEffect(() => {
    setAccepted(
      localStorage.getItem("megaclick-consent") ===
        "accepted-v1"
    );
  }, []);

  function accept() {
    localStorage.setItem(
      "megaclick-consent",
      "accepted-v1"
    );

    setAccepted(true);
  }

  if (accepted === null) {
    return (
      <div
        className="min-h-screen bg-slate-950"
        aria-hidden="true"
      />
    );
  }

  if (!accepted) {
    return (
      <main
        dir={
          language === "he" ||
          language === "ar"
            ? "rtl"
            : "ltr"
        }
        className="
          fixed
          inset-0
          z-[99999]
          flex
          min-h-screen
          items-center
          justify-center
          bg-slate-950
          px-5
          text-white
        "
      >
        <div
          className="
            w-full
            max-w-xl
            rounded-3xl
            border
            border-white/10
            bg-white/[0.05]
            p-7
            shadow-2xl
            backdrop-blur-xl
            sm:p-10
          "
        >
          <h1 className="text-2xl font-black sm:text-3xl">
            {text.title}
          </h1>

          <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
            {text.body}
          </p>

          <button
            type="button"
            onClick={accept}
            className="
              mt-7
              w-full
              rounded-2xl
              bg-gradient-to-r
              from-purple-500
              via-blue-500
              to-cyan-400
              py-4
              font-bold
              text-white
              transition
              hover:scale-[1.01]
            "
          >
            {text.button}
          </button>
        </div>
      </main>
    );
  }

  return (
    <>
      {children}

      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />

          <Script
            id="google-analytics"
            strategy="afterInteractive"
          >
            {`
              window.dataLayer = window.dataLayer || [];

              function gtag() {
                dataLayer.push(arguments);
              }

              gtag('js', new Date());

              gtag('config', '${GA_ID}');
            `}
          </Script>
        </>
      )}
    </>
  );
}