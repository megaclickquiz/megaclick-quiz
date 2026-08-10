"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Check,
  Sparkles,
  Mail,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import {
  CONSENT_VERSION,
  getSurveyConsentText,
} from "@/lib/privacyConsent";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
  email: string;
  language: string;
};

type Option = {
  value: string;
  label: string;
};

type CustomSelectProps = {
  value: string;
  placeholder: string;
  options: Option[];
  onChange: (value: string) => void;
};

function CustomSelect({
  value,
  placeholder,
  options,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);

  const selectedOption = options.find(
    (option) => option.value === value
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`
          flex
          w-full
          items-center
          justify-between
          rounded-2xl
          border
          px-4
          py-4
          text-left
          transition-all
          duration-200
          outline-none
          ${
            open
              ? "border-cyan-400/50 bg-white/[0.08] shadow-[0_0_30px_rgba(34,211,238,0.08)]"
              : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]"
          }
        `}
      >
        <span
          className={
            selectedOption
              ? "text-white"
              : "text-white/40"
          }
        >
          {selectedOption?.label ?? placeholder}
        </span>

        <ChevronDown
          size={19}
          className={`
            shrink-0
            text-white/50
            transition-transform
            duration-200
            ${open ? "rotate-180 text-cyan-300" : ""}
          `}
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />

            <motion.div
              initial={{
                opacity: 0,
                y: -8,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 4,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -8,
                scale: 0.98,
              }}
              transition={{
                duration: 0.15,
              }}
              className="
                absolute
                left-0
                right-0
                z-50
                overflow-hidden
                rounded-2xl
                border
                border-white/10
                bg-slate-900/95
                p-1.5
                shadow-2xl
                shadow-black/40
                backdrop-blur-2xl
              "
            >
              {options.map((option) => {
                const selected =
                  option.value === value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setOpen(false);
                    }}
                    className={`
                      flex
                      w-full
                      items-center
                      justify-between
                      rounded-xl
                      px-4
                      py-3
                      text-left
                      text-sm
                      transition-colors
                      ${
                        selected
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-white/80 hover:bg-white/[0.07] hover:text-white"
                      }
                    `}
                  >
                    <span>{option.label}</span>

                    {selected && (
                      <Check
                        size={17}
                        className="text-cyan-300"
                      />
                    )}
                  </button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ComingSoonSurvey({
  current,
  email,
  language,
}: Props) {
  /*
   * IMPORTANT:
   *
   * All consent text comes from privacyConsent.ts.
   * The component does not contain translated consent
   * strings of its own.
   */
  const consent = getSurveyConsentText(language);

  /*
   * Normalize the language for small UI labels.
   */
  const normalizedLanguage =
    language?.split("-")[0].toLowerCase();

  /*
   * The email is shown during the entire process.
   * It is never removed until the final submission succeeds.
   */
  const normalizedEmail =
    email.trim().toLowerCase();

  const [surveyChoice, setSurveyChoice] =
    useState<"yes" | "no" | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [done, setDone] =
    useState(false);

  const [error, setError] =
    useState("");

  /*
   * Consent #1:
   * Terms + Privacy.
   *
   * Always required.
   */
  const [termsPrivacyConsent, setTermsPrivacyConsent] =
    useState(false);

  /*
   * Consent #2:
   * Survey data usage.
   *
   * Required only when survey = YES.
   */
  const [dataUsageConsent, setDataUsageConsent] =
    useState(false);

  /*
   * Consent #3:
   * Email updates.
   *
   * Optional.
   */
  const [emailUpdatesConsent, setEmailUpdatesConsent] =
    useState(false);

  const [answers, setAnswers] =
    useState({
      user_type: "",
      visit_reason: "",
      usage_frequency: "",
      favorite_feature: "",
      expected_price: "",
      biggest_need: "",
    });

  function updateAnswer(
    key: keyof typeof answers,
    value: string
  ) {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  const userTypeOptions: Option[] = [
    {
      value: "teacher",
      label: current.userTeacher,
    },
    {
      value: "student",
      label: current.userStudent,
    },
    {
      value: "business",
      label: current.userBusiness,
    },
    {
      value: "parent",
      label: current.userParent,
    },
    {
      value: "other",
      label: current.userOther,
    },
  ];

  const visitReasonOptions: Option[] = [
    {
      value: "education",
      label: current.reasonEducation,
    },
    {
      value: "business",
      label: current.reasonBusiness,
    },
    {
      value: "events",
      label: current.reasonEvents,
    },
    {
      value: "marketing",
      label: current.reasonMarketing,
    },
    {
      value: "curious",
      label: current.reasonCurious,
    },
    {
      value: "other",
      label: current.reasonOther,
    },
  ];

  const usageOptions: Option[] = [
    {
      value: "daily",
      label: current.daily,
    },
    {
      value: "weekly",
      label: current.weekly,
    },
    {
      value: "monthly",
      label: current.monthly,
    },
    {
      value: "rarely",
      label: current.rarely,
    },
  ];

  const featureOptions: Option[] = [
    {
      value: "ai",
      label: current.featureAI,
    },
    {
      value: "qr",
      label: current.featureQR,
    },
    {
      value: "ivr",
      label: current.featureIVR,
    },
    {
      value: "documents",
      label: current.featureDocuments,
    },
    {
      value: "manual",
      label: current.featureManual,
    },
  ];

  const priceOptions: Option[] = [
    {
      value: "free",
      label: current.priceFree,
    },
    {
      value: "5",
      label: current.price5,
    },
    {
      value: "10",
      label: current.price10,
    },
    {
      value: "20",
      label: current.price20,
    },
    {
      value: "50",
      label: current.price50,
    },
    {
      value: "100+",
      label: current.price100,
    },
  ];

  const isSurveyComplete =
    Boolean(
      answers.user_type &&
        answers.visit_reason &&
        answers.usage_frequency &&
        answers.favorite_feature &&
        answers.expected_price &&
        answers.biggest_need.trim()
    );

  /*
   * FINAL SUBMISSION RULES
   *
   * YES:
   *   Terms + Privacy      -> required
   *   Data Usage           -> required
   *   Email Updates        -> optional
   *
   * NO:
   *   Terms + Privacy      -> required
   *   Email Updates        -> optional
   *   Data Usage           -> not shown / false
   */
  const canSubmit =
    surveyChoice !== null &&
    Boolean(normalizedEmail) &&
    termsPrivacyConsent &&
    (
      surveyChoice === "no" ||
      (
        surveyChoice === "yes" &&
        isSurveyComplete &&
        dataUsageConsent
      )
    );

  /*
   * Small UI labels.
   *
   * These are NOT consent texts.
   * The actual consent wording always comes from
   * privacyConsent.ts.
   */
  const uiText: Record<
    string,
    {
      yes: string;
      no: string;
      optional: string;
      emailLabel: string;
      changeChoice: string;
      submitEmail: string;
      submitSurvey: string;
      submitError: string;
    }
  > = {
    he: {
      yes: "כן, אשמח לענות",
      no: "לא תודה",
      optional: "לא חובה",
      emailLabel: "האימייל שלך",
      changeChoice: "שנה בחירה",
      submitEmail: "המשך עם האימייל",
      submitSurvey: "שלח סקר",
      submitError: "אירעה שגיאה בשליחה. נסה שוב.",
    },

    en: {
      yes: "Yes, I'd love to help",
      no: "No, thanks",
      optional: "Optional",
      emailLabel: "Your email",
      changeChoice: "Change choice",
      submitEmail: "Continue with email",
      submitSurvey: "Submit survey",
      submitError: "Something went wrong. Please try again.",
    },

    es: {
      yes: "Sí, me gustaría ayudar",
      no: "No, gracias",
      optional: "Opcional",
      emailLabel: "Tu correo electrónico",
      changeChoice: "Cambiar elección",
      submitEmail: "Continuar con el correo",
      submitSurvey: "Enviar encuesta",
      submitError: "Ha ocurrido un error. Inténtalo de nuevo.",
    },

    fr: {
      yes: "Oui, je souhaite aider",
      no: "Non, merci",
      optional: "Facultatif",
      emailLabel: "Votre e-mail",
      changeChoice: "Modifier le choix",
      submitEmail: "Continuer avec l'e-mail",
      submitSurvey: "Envoyer le sondage",
      submitError: "Une erreur est survenue. Veuillez réessayer.",
    },

    de: {
      yes: "Ja, gerne",
      no: "Nein, danke",
      optional: "Optional",
      emailLabel: "Deine E-Mail-Adresse",
      changeChoice: "Auswahl ändern",
      submitEmail: "Mit E-Mail fortfahren",
      submitSurvey: "Umfrage senden",
      submitError: "Ein Fehler ist aufgetreten. Bitte versuche es erneut.",
    },

    ar: {
      yes: "نعم، يسعدني المساعدة",
      no: "لا، شكرًا",
      optional: "اختياري",
      emailLabel: "بريدك الإلكتروني",
      changeChoice: "تغيير الاختيار",
      submitEmail: "المتابعة باستخدام البريد الإلكتروني",
      submitSurvey: "إرسال الاستبيان",
      submitError: "حدث خطأ. يرجى المحاولة مرة أخرى.",
    },

    zh: {
      yes: "是的，我愿意帮忙",
      no: "不用了，谢谢",
      optional: "可选",
      emailLabel: "您的电子邮箱",
      changeChoice: "更改选择",
      submitEmail: "使用邮箱继续",
      submitSurvey: "提交问卷",
      submitError: "发生错误，请重试。",
    },

    ja: {
      yes: "はい、協力したいです",
      no: "いいえ、結構です",
      optional: "任意",
      emailLabel: "メールアドレス",
      changeChoice: "選択を変更",
      submitEmail: "メールアドレスで続ける",
      submitSurvey: "アンケートを送信",
      submitError: "エラーが発生しました。もう一度お試しください。",
    },

    ko: {
      yes: "네, 참여하고 싶어요",
      no: "아니요, 괜찮습니다",
      optional: "선택 사항",
      emailLabel: "이메일 주소",
      changeChoice: "선택 변경",
      submitEmail: "이메일로 계속하기",
      submitSurvey: "설문 제출",
      submitError: "오류가 발생했습니다. 다시 시도해 주세요.",
    },

    pt: {
      yes: "Sim, quero ajudar",
      no: "Não, obrigado(a)",
      optional: "Opcional",
      emailLabel: "Seu e-mail",
      changeChoice: "Alterar escolha",
      submitEmail: "Continuar com o e-mail",
      submitSurvey: "Enviar pesquisa",
      submitError: "Ocorreu um erro. Tente novamente.",
    },

    it: {
      yes: "Sì, voglio aiutare",
      no: "No, grazie",
      optional: "Facoltativo",
      emailLabel: "La tua e-mail",
      changeChoice: "Modifica scelta",
      submitEmail: "Continua con l'e-mail",
      submitSurvey: "Invia sondaggio",
      submitError: "Si è verificato un errore. Riprova.",
    },

    ru: {
      yes: "Да, я хочу помочь",
      no: "Нет, спасибо",
      optional: "Необязательно",
      emailLabel: "Ваш адрес электронной почты",
      changeChoice: "Изменить выбор",
      submitEmail: "Продолжить с электронной почтой",
      submitSurvey: "Отправить опрос",
      submitError: "Произошла ошибка. Попробуйте снова.",
    },

    hi: {
      yes: "हाँ, मैं मदद करना चाहता/चाहती हूँ",
      no: "नहीं, धन्यवाद",
      optional: "वैकल्पिक",
      emailLabel: "आपका ईमेल",
      changeChoice: "चयन बदलें",
      submitEmail: "ईमेल के साथ जारी रखें",
      submitSurvey: "सर्वे भेजें",
      submitError: "एक त्रुटि हुई। कृपया फिर प्रयास करें।",
    },

    tr: {
      yes: "Evet, yardımcı olmak isterim",
      no: "Hayır, teşekkürler",
      optional: "İsteğe bağlı",
      emailLabel: "E-posta adresiniz",
      changeChoice: "Seçimi değiştir",
      submitEmail: "E-posta ile devam et",
      submitSurvey: "Anketi gönder",
      submitError: "Bir hata oluştu. Lütfen tekrar deneyin.",
    },

    nl: {
      yes: "Ja, ik help graag",
      no: "Nee, bedankt",
      optional: "Optioneel",
      emailLabel: "Je e-mailadres",
      changeChoice: "Keuze wijzigen",
      submitEmail: "Doorgaan met e-mail",
      submitSurvey: "Enquête verzenden",
      submitError: "Er is iets misgegaan. Probeer het opnieuw.",
    },

    pl: {
      yes: "Tak, chętnie pomogę",
      no: "Nie, dziękuję",
      optional: "Opcjonalne",
      emailLabel: "Twój adres e-mail",
      changeChoice: "Zmień wybór",
      submitEmail: "Kontynuuj z e-mailem",
      submitSurvey: "Wyślij ankietę",
      submitError: "Wystąpił błąd. Spróbuj ponownie.",
    },

    sv: {
      yes: "Ja, jag hjälper gärna till",
      no: "Nej, tack",
      optional: "Valfritt",
      emailLabel: "Din e-postadress",
      changeChoice: "Ändra val",
      submitEmail: "Fortsätt med e-post",
      submitSurvey: "Skicka undersökning",
      submitError: "Något gick fel. Försök igen.",
    },

    da: {
      yes: "Ja, jeg vil gerne hjælpe",
      no: "Nej tak",
      optional: "Valgfrit",
      emailLabel: "Din e-mail",
      changeChoice: "Skift valg",
      submitEmail: "Fortsæt med e-mail",
      submitSurvey: "Send undersøgelse",
      submitError: "Der opstod en fejl. Prøv igen.",
    },

    no: {
      yes: "Ja, jeg vil gjerne hjelpe",
      no: "Nei, takk",
      optional: "Valgfritt",
      emailLabel: "Din e-post",
      changeChoice: "Endre valg",
      submitEmail: "Fortsett med e-post",
      submitSurvey: "Send undersøkelse",
      submitError: "Noe gikk galt. Prøv igjen.",
    },

    th: {
      yes: "ใช่ ฉันยินดีช่วย",
      no: "ไม่ ขอบคุณ",
      optional: "ไม่บังคับ",
      emailLabel: "อีเมลของคุณ",
      changeChoice: "เปลี่ยนตัวเลือก",
      submitEmail: "ดำเนินการต่อด้วยอีเมล",
      submitSurvey: "ส่งแบบสำรวจ",
      submitError: "เกิดข้อผิดพลาด โปรดลองอีกครั้ง",
    },
  };

  const text =
    uiText[normalizedLanguage] ??
    uiText.en;

  async function submitComingSoon() {
    if (
      loading ||
      done ||
      !canSubmit ||
      !normalizedEmail
    ) {
      return;
    }

    setError("");
    setLoading(true);

    const wantsSurvey =
      surveyChoice === "yes";

    try {
      const { error } =
        await supabase.rpc(
          "submit_coming_soon",
          {
            /*
             * EMAIL
             *
             * Always submitted.
             */
            p_email: normalizedEmail,

            /*
             * LANGUAGE
             */
            p_language: language,

            /*
             * SURVEY
             *
             * If NO -> every survey field is NULL.
             */
            p_user_type: wantsSurvey
              ? answers.user_type
              : null,

            p_visit_reason: wantsSurvey
              ? answers.visit_reason
              : null,

            p_usage_frequency: wantsSurvey
              ? answers.usage_frequency
              : null,

            p_favorite_feature: wantsSurvey
              ? answers.favorite_feature
              : null,

            p_expected_price: wantsSurvey
              ? answers.expected_price
              : null,

            p_biggest_need: wantsSurvey
              ? answers.biggest_need.trim()
              : null,

            /*
             * CONSENT #1
             *
             * Always required.
             */
            p_privacy_consent:
              termsPrivacyConsent,

            /*
             * CONSENT #2
             *
             * Only meaningful when survey = YES.
             *
             * When NO we explicitly save false.
             */
            p_data_usage_consent:
              wantsSurvey
                ? dataUsageConsent
                : false,

            /*
             * CONSENT #3
             *
             * Optional in both flows.
             */
            p_email_updates_consent:
              emailUpdatesConsent,

            /*
             * Central consent version.
             */
            p_consent_version:
              CONSENT_VERSION,
          }
        );

      if (error) {
        console.error(
          "Coming Soon submission error:",
          error
        );

        setError(text.submitError);
        return;
      }

      /*
       * ONLY NOW do we consider the process complete.
       *
       * Until this point the email remains visible.
       */
      setDone(true);
    } catch (error) {
      console.error(
        "Coming Soon submission unexpected error:",
        error
      );

      setError(text.submitError);
    } finally {
      setLoading(false);
    }
  }

  /*
   * SUCCESS
   */
  if (done) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          y: 24,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.45,
        }}
        className="
          mt-10
          rounded-[2rem]
          border
          border-green-400/20
          bg-green-400/10
          p-8
          text-center
          shadow-2xl
          backdrop-blur-2xl
        "
      >
        <div className="mb-3 text-4xl">
          🎉
        </div>

        <h3 className="text-2xl font-bold text-green-300">
          {current.surveyThanksTitle}
        </h3>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/70">
          {current.surveyThanksText}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 24,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.45,
      }}
      className="
        mt-10
        rounded-[2rem]
        border
        border-white/10
        bg-white/[0.04]
        p-6
        shadow-2xl
        backdrop-blur-2xl
        sm:p-8
      "
    >
      {/* ========================================================= */}
      {/* EMAIL — ALWAYS VISIBLE UNTIL FINAL SUBMISSION             */}
      {/* ========================================================= */}

      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2">
          <Mail
            size={17}
            className="text-cyan-300"
          />

          <span className="text-sm font-semibold text-white/70">
            {text.emailLabel}
          </span>
        </div>

        <div
          dir="ltr"
          className="
            rounded-2xl
            border
            border-cyan-400/20
            bg-cyan-400/[0.06]
            px-4
            py-4
            text-sm
            font-medium
            text-white
          "
        >
          {normalizedEmail}
        </div>
      </div>

      {/* ========================================================= */}
      {/* INTRO                                                     */}
      {/* ========================================================= */}

      <div className="mb-8 text-center">
        <div
          className="
            mx-auto
            mb-5
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            border
            border-white/10
            bg-gradient-to-br
            from-cyan-400/20
            to-purple-500/20
          "
        >
          <Sparkles
            size={21}
            className="text-cyan-300"
          />
        </div>

        <h2
          className="
            text-2xl
            font-black
            tracking-tight
            text-white
            sm:text-3xl
          "
        >
          {current.surveyTitle}
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/45 sm:text-base">
          {current.surveySubtitle}
        </p>
      </div>

      {/* ========================================================= */}
      {/* YES / NO                                                  */}
      {/* ========================================================= */}

      {surveyChoice === null && (
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() =>
              setSurveyChoice("yes")
            }
            className="
              rounded-2xl
              border
              border-cyan-400/30
              bg-cyan-400/10
              px-5
              py-4
              font-bold
              text-cyan-200
              transition-all
              hover:scale-[1.01]
              hover:border-cyan-400/50
              hover:bg-cyan-400/15
            "
          >
            {text.yes}
          </button>

          <button
            type="button"
            onClick={() =>
              setSurveyChoice("no")
            }
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/[0.04]
              px-5
              py-4
              font-semibold
              text-white/70
              transition-all
              hover:border-white/20
              hover:bg-white/[0.07]
              hover:text-white
            "
          >
            {text.no}
          </button>
        </div>
      )}

      {/* ========================================================= */}
      {/* SURVEY — ONLY YES                                         */}
      {/* ========================================================= */}

      <AnimatePresence>
        {surveyChoice === "yes" && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              height: "auto",
              y: 0,
            }}
            exit={{
              opacity: 0,
              height: 0,
              y: -10,
            }}
            transition={{
              duration: 0.3,
            }}
            className="overflow-hidden"
          >
            <div className="mb-8 border-t border-white/10 pt-8">
              {/* Question 1 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.userTypeQuestion}
                </label>

                <CustomSelect
                  value={answers.user_type}
                  placeholder={
                    current.selectOption
                  }
                  options={userTypeOptions}
                  onChange={(value) =>
                    updateAnswer(
                      "user_type",
                      value
                    )
                  }
                />
              </div>

              {/* Question 2 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.visitReasonQuestion}
                </label>

                <CustomSelect
                  value={answers.visit_reason}
                  placeholder={
                    current.selectOption
                  }
                  options={visitReasonOptions}
                  onChange={(value) =>
                    updateAnswer(
                      "visit_reason",
                      value
                    )
                  }
                />
              </div>

              {/* Question 3 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.usageQuestion}
                </label>

                <CustomSelect
                  value={answers.usage_frequency}
                  placeholder={
                    current.selectOption
                  }
                  options={usageOptions}
                  onChange={(value) =>
                    updateAnswer(
                      "usage_frequency",
                      value
                    )
                  }
                />
              </div>

              {/* Question 4 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.featureQuestion}
                </label>

                <CustomSelect
                  value={
                    answers.favorite_feature
                  }
                  placeholder={
                    current.selectOption
                  }
                  options={featureOptions}
                  onChange={(value) =>
                    updateAnswer(
                      "favorite_feature",
                      value
                    )
                  }
                />
              </div>

              {/* Question 5 */}

              <div className="mb-7">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.priceQuestion}
                </label>

                <CustomSelect
                  value={
                    answers.expected_price
                  }
                  placeholder={
                    current.selectOption
                  }
                  options={priceOptions}
                  onChange={(value) =>
                    updateAnswer(
                      "expected_price",
                      value
                    )
                  }
                />

                <p className="mt-2 text-xs text-white/30">
                  {current.priceHint}
                </p>
              </div>

              {/* Question 6 */}

              <div className="mb-8">
                <label className="mb-3 block text-sm font-semibold text-white/90">
                  {current.needQuestion}
                </label>

                <textarea
                  rows={5}
                  value={answers.biggest_need}
                  onChange={(e) =>
                    updateAnswer(
                      "biggest_need",
                      e.target.value
                    )
                  }
                  placeholder={
                    current.needPlaceholder
                  }
                  className="
                    w-full
                    resize-none
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.04]
                    px-4
                    py-4
                    text-sm
                    text-white
                    outline-none
                    transition-all
                    placeholder:text-white/25
                    focus:border-cyan-400/50
                    focus:bg-white/[0.06]
                    focus:shadow-[0_0_30px_rgba(34,211,238,0.06)]
                  "
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* CONSENTS                                                  */}
      {/* ========================================================= */}

      {surveyChoice !== null && (
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.25,
          }}
        >
          {/* ===================================================== */}
          {/* 1. TERMS + PRIVACY                                    */}
          {/* ALWAYS SHOWN / REQUIRED                               */}
          {/* ===================================================== */}

          <label className="mb-3 flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.05]">
            <input
              type="checkbox"
              checked={termsPrivacyConsent}
              onChange={(e) =>
                setTermsPrivacyConsent(
                  e.target.checked
                )
              }
              className="
                mt-1
                h-4
                w-4
                shrink-0
                accent-cyan-400
              "
            />

            <span className="text-sm leading-6 text-white/70">
              {consent.termsPrivacy}{" "}
              <span className="text-red-400">
                {consent.required}
              </span>
            </span>
          </label>

          {/* ===================================================== */}
          {/* 2. DATA USAGE                                         */}
          {/* ONLY WHEN YES                                         */}
          {/* ===================================================== */}

          {surveyChoice === "yes" && (
            <label className="mb-3 flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.05]">
              <input
                type="checkbox"
                checked={dataUsageConsent}
                onChange={(e) =>
                  setDataUsageConsent(
                    e.target.checked
                  )
                }
                className="
                  mt-1
                  h-4
                  w-4
                  shrink-0
                  accent-cyan-400
                "
              />

              <span className="text-sm leading-6 text-white/70">
                {consent.dataUsage}{" "}
                <span className="text-red-400">
                  {consent.required}
                </span>
              </span>
            </label>
          )}

          {/* ===================================================== */}
          {/* 3. EMAIL UPDATES                                      */}
          {/* ALWAYS AVAILABLE / OPTIONAL                           */}
          {/* ===================================================== */}

          <label className="mb-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.05]">
            <input
              type="checkbox"
              checked={emailUpdatesConsent}
              onChange={(e) =>
                setEmailUpdatesConsent(
                  e.target.checked
                )
              }
              className="
                mt-1
                h-4
                w-4
                shrink-0
                accent-cyan-400
              "
            />

            <span className="text-sm leading-6 text-white/70">
              {consent.emailUpdates}{" "}
              <span className="text-white/40">
                ({text.optional})
              </span>
            </span>
          </label>

          {/* ===================================================== */}
          {/* ERROR                                                  */}
          {/* ===================================================== */}

          {error && (
            <p className="mb-4 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-center text-sm text-red-300">
              {error}
            </p>
          )}

          {/* ===================================================== */}
          {/* FINAL SUBMIT                                           */}
          {/* ===================================================== */}

          <button
            type="button"
            onClick={submitComingSoon}
            disabled={
              loading || !canSubmit
            }
            className="
              w-full
              rounded-2xl
              bg-gradient-to-r
              from-purple-500
              via-blue-500
              to-cyan-400
              py-4
              font-bold
              text-white
              shadow-lg
              shadow-purple-500/10
              transition-all
              duration-200
              hover:scale-[1.01]
              hover:shadow-purple-500/20
              disabled:cursor-not-allowed
              disabled:opacity-40
              disabled:hover:scale-100
            "
          >
            {loading
              ? current.loading
              : surveyChoice === "yes"
                ? text.submitSurvey
                : text.submitEmail}
          </button>

          {/* ===================================================== */}
          {/* VALIDATION MESSAGE                                    */}
          {/* ===================================================== */}

          {!canSubmit && (
            <p className="mt-4 text-center text-xs text-white/35">
              {surveyChoice === "yes"
                ? !isSurveyComplete
                  ? current.surveySubtitle
                  : consent.required
                : consent.required}
            </p>
          )}

          {/* ===================================================== */}
          {/* CHANGE YES / NO                                       */}
          {/* ===================================================== */}

          {!loading && (
            <button
              type="button"
              onClick={() => {
                setSurveyChoice(null);

                /*
                 * Reset survey-specific consent when
                 * going back to the YES/NO choice.
                 */
                setDataUsageConsent(false);
              }}
              className="
                mt-4
                w-full
                text-center
                text-xs
                text-white/35
                transition
                hover:text-white/70
              "
            >
              {text.changeChoice}
            </button>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}