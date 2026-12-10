"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getAuthClient } from "@/lib/supabase/auth-client";

type AuthMode = "login" | "signup" | "forgot" | "reset" | "callback";

const messages = {
  he: {
    brand: "MegaClick",
    loginTitle: "שמחים לראות אותך שוב",
    loginSubtitle: "התחבר לחשבון שלך כדי להמשיך לספריית החידונים.",
    signupTitle: "יוצרים חשבון חדש",
    signupSubtitle: "הצטרף ל-MegaClick והתחל ליצור חידונים.",
    forgotTitle: "איפוס סיסמה",
    forgotSubtitle: "נשלח אליך קישור לאיפוס הסיסמה.",
    resetTitle: "בחירת סיסמה חדשה",
    resetSubtitle: "בחר סיסמה חדשה לחשבון שלך.",
    email: "כתובת אימייל",
    password: "סיסמה",
    confirmPassword: "אימות סיסמה",
    login: "התחברות",
    signup: "יצירת חשבון",
    google: "המשך עם Google",
    forgot: "שכחתי סיסמה",
    sendReset: "שליחת קישור לאיפוס",
    savePassword: "שמירת סיסמה חדשה",
    noAccount: "אין לך חשבון?",
    haveAccount: "כבר יש לך חשבון?",
    createAccount: "יצירת חשבון",
    backToLogin: "חזרה להתחברות",
    terms: "אני מאשר/ת את תנאי השימוש ומדיניות הפרטיות.",
    termsLink: "תנאי שימוש",
    privacyLink: "מדיניות פרטיות",
    checkEmail: "שלחנו לך הודעת אימות. יש לבדוק את תיבת הדואר ולאמת את כתובת האימייל לפני ההתחברות.",
    resetSent: "אם קיימת כתובת כזו במערכת, נשלח אליה קישור לאיפוס הסיסמה.",
    passwordUpdated: "הסיסמה עודכנה בהצלחה. מעבירים אותך להתחברות...",
    callback: "מאמתים את ההתחברות שלך...",
    callbackError: "לא הצלחנו להשלים את ההתחברות. נסה שוב.",
    resetInvalid: "קישור האיפוס אינו תקף או שפג תוקפו. בקש קישור חדש.",
    passwordMismatch: "הסיסמאות אינן תואמות.",
    passwordShort: "הסיסמה צריכה להכיל לפחות 8 תווים.",
    configError: "ההתחברות עדיין לא הוגדרה. יש להשלים את הגדרות Supabase.",
    genericError: "משהו השתבש. נסה שוב בעוד רגע.",
    googleError: "לא ניתן להתחבר דרך Google כרגע. ייתכן שהספק עדיין לא הוגדר.",
    continueEmail: "או באמצעות אימייל",
    required: "יש למלא את השדות הנדרשים.",
    mustAcceptTerms: "יש לאשר את תנאי השימוש ומדיניות הפרטיות כדי להמשיך.",
    invalidCredentials: "כתובת האימייל או הסיסמה אינן נכונות.",
    alreadyRegistered: "כבר קיים חשבון עם כתובת האימייל הזו.",
    emailUnconfirmed: "יש לאמת את כתובת האימייל לפני ההתחברות.",
    loading: "רק רגע...",
  },
  en: {
    brand: "MegaClick",
    loginTitle: "Welcome back",
    loginSubtitle: "Sign in to continue to your quiz library.",
    signupTitle: "Create your account",
    signupSubtitle: "Join MegaClick and start creating quizzes.",
    forgotTitle: "Reset your password",
    forgotSubtitle: "We'll send you a password reset link.",
    resetTitle: "Choose a new password",
    resetSubtitle: "Set a new password for your account.",
    email: "Email address",
    password: "Password",
    confirmPassword: "Confirm password",
    login: "Sign in",
    signup: "Create account",
    google: "Continue with Google",
    forgot: "Forgot password?",
    sendReset: "Send reset link",
    savePassword: "Save new password",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    createAccount: "Create account",
    backToLogin: "Back to sign in",
    terms: "I agree to the Terms of Service and Privacy Policy.",
    termsLink: "Terms of Service",
    privacyLink: "Privacy Policy",
    checkEmail: "We sent you a confirmation email. Check your inbox and verify your email address before signing in.",
    resetSent: "If an account exists for that address, a password reset link has been sent.",
    passwordUpdated: "Your password has been updated. Redirecting to sign in...",
    callback: "Finishing your sign-in...",
    callbackError: "We couldn't complete sign-in. Please try again.",
    resetInvalid: "This reset link is invalid or has expired. Request a new link.",
    passwordMismatch: "The passwords do not match.",
    passwordShort: "Use a password with at least 8 characters.",
    configError: "Authentication is not configured yet. Complete the Supabase setup first.",
    genericError: "Something went wrong. Please try again.",
    googleError: "Google sign-in isn't available yet. The provider may not be configured.",
    continueEmail: "Or continue with email",
    required: "Please complete the required fields.",
    mustAcceptTerms: "Please accept the Terms of Service and Privacy Policy to continue.",
    invalidCredentials: "The email address or password is incorrect.",
    alreadyRegistered: "An account with this email already exists.",
    emailUnconfirmed: "Please verify your email address before signing in.",
    loading: "Please wait...",
  },
} as const;

function safeNextPath(language: string): string {
  const fallback = `/${language}/library`;
  const requested = new URLSearchParams(window.location.search).get("next");

  if (
    requested &&
    requested.startsWith(`/${language}/`) &&
    !requested.startsWith("//")
  ) {
    return requested;
  }

  return fallback;
}

type AuthMessages = { [Key in keyof typeof messages.en]: string };

function readableError(error: unknown, fallback: string, t: AuthMessages): string {
  if (!(error instanceof Error)) return fallback;
  const message = error.message.toLowerCase();

  if (message.includes("invalid login credentials")) return t.invalidCredentials;
  if (message.includes("user already registered")) return t.alreadyRegistered;
  if (message.includes("email not confirmed")) return t.emailUnconfirmed;
  if (message.includes("provider") && message.includes("enabled")) return t.googleError;
  if (message.includes("not configured") || message.includes("publishable key")) return t.configError;

  return fallback;
}

export default function AuthPanel({
  language,
  mode,
}: {
  language: string;
  mode: AuthMode;
}) {
  const router = useRouter();
  const t = language === "he" ? messages.he : messages.en;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [isError, setIsError] = useState(false);
  const [resetSessionReady, setResetSessionReady] = useState(mode !== "reset");
  const [checkingRedirect, setCheckingRedirect] = useState(mode === "callback" || mode === "reset");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  useEffect(() => {
    if (mode !== "callback" && mode !== "reset") return;

    let active = true;

    async function verifyRedirect() {
      try {
        const client = getAuthClient();
        const { data, error } = await client.auth.getUser();

        if (!active) return;

        if (error || !data.user) {
          if (mode === "reset") {
            setResetSessionReady(false);
            setNotice(t.resetInvalid);
            setIsError(true);
          } else {
            setNotice(t.callbackError);
            setIsError(true);
          }
          return;
        }

        if (mode === "callback") {
          router.replace(safeNextPath(language));
          router.refresh();
        } else {
          setResetSessionReady(true);
        }
      } catch (error) {
        if (!active) return;
        setNotice(readableError(error, t.genericError, t));
        setIsError(true);
        if (mode === "reset") setResetSessionReady(false);
      } finally {
        if (active) setCheckingRedirect(false);
      }
    }

    void verifyRedirect();

    return () => {
      active = false;
    };
  }, [language, mode, router, t.callbackError, t.genericError, t.resetInvalid]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setIsError(false);

    if (!email.trim() && (mode === "login" || mode === "signup" || mode === "forgot")) {
      setNotice(t.required);
      setIsError(true);
      return;
    }

    if (mode === "signup" || mode === "login" || mode === "reset") {
      if (!password) {
        setNotice(t.required);
        setIsError(true);
        return;
      }
    }

    if ((mode === "signup" || mode === "reset") && password.length < 8) {
      setNotice(t.passwordShort);
      setIsError(true);
      return;
    }

    if ((mode === "signup" || mode === "reset") && password !== confirmPassword) {
      setNotice(t.passwordMismatch);
      setIsError(true);
      return;
    }

    if (mode === "signup" && !acceptedTerms) {
      setNotice(t.mustAcceptTerms);
      setIsError(true);
      return;
    }

    setBusy(true);

    try {
      const client = getAuthClient();

      if (mode === "login") {
        const { error } = await client.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        router.replace(`/${language}/library`);
        router.refresh();
        return;
      }

      if (mode === "signup") {
        const redirectTo = `${window.location.origin}/${language}/auth/callback?next=${encodeURIComponent(`/${language}/library`)}`;
        const { data, error } = await client.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: redirectTo,
            data: { preferred_language: language },
          },
        });
        if (error) throw error;

        if (data.session) {
          router.replace(`/${language}/library`);
          router.refresh();
          return;
        }

        setNotice(t.checkEmail);
        return;
      }

      if (mode === "forgot") {
        const redirectTo = `${window.location.origin}/${language}/reset-password`;
        const { error } = await client.auth.resetPasswordForEmail(email.trim(), {
          redirectTo,
        });
        if (error) throw error;
        setNotice(t.resetSent);
        return;
      }

      if (mode === "reset") {
        const { error } = await client.auth.updateUser({ password });
        if (error) throw error;
        setNotice(t.passwordUpdated);
        window.setTimeout(() => router.replace(`/${language}/login`), 1200);
      }
    } catch (error) {
      setNotice(readableError(error, t.genericError, t));
      setIsError(true);
    } finally {
      setBusy(false);
    }
  }

  async function continueWithGoogle() {
    setNotice("");
    setIsError(false);
    if (mode === "signup" && !acceptedTerms) {
      setNotice(t.mustAcceptTerms);
      setIsError(true);
      return;
    }
    setBusy(true);

    try {
      const client = getAuthClient();
      const redirectTo = `${window.location.origin}/${language}/auth/callback?next=${encodeURIComponent(`/${language}/library`)}`;
      const { error } = await client.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (error) throw error;
    } catch (error) {
      setNotice(readableError(error, t.googleError, t));
      setIsError(true);
      setBusy(false);
    }
  }

  const title =
    mode === "login" ? t.loginTitle :
    mode === "signup" ? t.signupTitle :
    mode === "forgot" ? t.forgotTitle :
    mode === "reset" ? t.resetTitle : t.callback;

  const subtitle =
    mode === "login" ? t.loginSubtitle :
    mode === "signup" ? t.signupSubtitle :
    mode === "forgot" ? t.forgotSubtitle :
    mode === "reset" ? t.resetSubtitle : "";

  const showEmail = mode === "login" || mode === "signup" || mode === "forgot";
  const showPassword = mode === "login" || mode === "signup" || mode === "reset";
  const showGoogle = mode === "login" || mode === "signup";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090b12] px-4 py-12 text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl" />
        <div className="absolute -bottom-48 right-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <section className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 text-lg font-black text-white shadow-lg shadow-violet-950/40">
            M
          </div>
          <p className="text-sm font-bold tracking-wide text-violet-200">{t.brand}</p>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white">{title}</h1>
          {subtitle && <p className="mt-2 text-sm leading-6 text-slate-400">{subtitle}</p>}
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8">
          {mode === "callback" ? (
            <div className="py-6 text-center">
              <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-violet-300/25 border-t-violet-300" />
              <p className="text-sm text-slate-300">{notice || t.callback}</p>
              {isError && (
                <Link href={`/${language}/login`} className="mt-5 inline-block text-sm font-semibold text-violet-200 hover:text-white">
                  {t.backToLogin}
                </Link>
              )}
            </div>
          ) : mode === "reset" && checkingRedirect ? (
            <div className="py-6 text-center">
              <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-violet-300/25 border-t-violet-300" />
              <p className="text-sm text-slate-300">{t.loading}</p>
            </div>
          ) : mode === "reset" && !resetSessionReady ? (
            <div className="py-4 text-center">
              <p role="alert" className="text-sm leading-6 text-rose-200">{notice || t.resetInvalid}</p>
              <Link href={`/${language}/forgot-password`} className="mt-5 inline-block text-sm font-semibold text-violet-200 hover:text-white">
                {t.sendReset}
              </Link>
            </div>
          ) : (
            <>
              {mode === "signup" && (
                <label className="mb-5 flex items-start gap-3 text-xs leading-5 text-slate-400">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(event) => setAcceptedTerms(event.target.checked)}
                    className="mt-1 accent-violet-400"
                  />
                  <span>
                    {t.terms}{" "}
                    <Link href={`/${language}/legal/terms`} className="text-violet-200 underline underline-offset-2">{t.termsLink}</Link>
                    {" · "}
                    <Link href={`/${language}/legal/privacy`} className="text-violet-200 underline underline-offset-2">{t.privacyLink}</Link>
                  </span>
                </label>
              )}
              {showGoogle && (
                <>
                  <button
                    type="button"
                    onClick={continueWithGoogle}
                    disabled={busy}
                    className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white px-4 text-sm font-bold text-slate-900 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-200 text-xs font-black text-blue-600">G</span>
                    {t.google}
                  </button>
                  <div className="my-5 flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="h-px flex-1 bg-white/10" />
                    {t.continueEmail}
                    <span className="h-px flex-1 bg-white/10" />
                  </div>
                </>
              )}

              <form onSubmit={submit} className="space-y-4">
                {showEmail && (
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-slate-300">{t.email}</span>
                    <input
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="h-12 w-full rounded-xl border border-white/10 bg-[#090b12] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/10"
                    />
                  </label>
                )}

                {showPassword && (
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-slate-300">{t.password}</span>
                    <input
                      type="password"
                      autoComplete={mode === "reset" ? "new-password" : mode === "signup" ? "new-password" : "current-password"}
                      minLength={mode === "login" ? undefined : 8}
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="h-12 w-full rounded-xl border border-white/10 bg-[#090b12] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/10"
                    />
                  </label>
                )}

                {(mode === "signup" || mode === "reset") && (
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-slate-300">{t.confirmPassword}</span>
                    <input
                      type="password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      className="h-12 w-full rounded-xl border border-white/10 bg-[#090b12] px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/10"
                    />
                  </label>
                )}

                {mode === "login" && (
                  <div className="text-end">
                    <Link href={`/${language}/forgot-password`} className="text-xs font-semibold text-violet-200 hover:text-white">
                      {t.forgot}
                    </Link>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-4 text-sm font-bold text-white shadow-lg shadow-violet-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {busy ? t.loading :
                    mode === "login" ? t.login :
                    mode === "signup" ? t.signup :
                    mode === "forgot" ? t.sendReset : t.savePassword}
                </button>
              </form>

              {notice && (
                <p role={isError ? "alert" : "status"} aria-live="polite" className={`mt-4 rounded-xl border px-4 py-3 text-xs leading-5 ${isError ? "border-rose-300/15 bg-rose-300/[0.06] text-rose-200" : "border-emerald-300/15 bg-emerald-300/[0.06] text-emerald-100"}`}>
                  {notice}
                </p>
              )}

              <div className="mt-6 border-t border-white/[0.07] pt-5 text-center text-xs text-slate-400">
                {mode === "login" && (
                  <>{t.noAccount}{" "}<Link href={`/${language}/signup`} className="font-bold text-violet-200 hover:text-white">{t.createAccount}</Link></>
                )}
                {mode === "signup" && (
                  <>{t.haveAccount}{" "}<Link href={`/${language}/login`} className="font-bold text-violet-200 hover:text-white">{t.backToLogin}</Link></>
                )}
                {(mode === "forgot" || mode === "reset") && (
                  <Link href={`/${language}/login`} className="font-bold text-violet-200 hover:text-white">{t.backToLogin}</Link>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
