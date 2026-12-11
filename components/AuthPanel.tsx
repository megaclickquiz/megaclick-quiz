"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import Logo from "@/components/Logo";
import TurnstileChallenge from "@/components/TurnstileChallenge";
import { getAuthClient } from "@/lib/supabase/auth-client";
import { getAuthTranslation } from "@/lib/auth/translations";

type AuthMode = "login" | "signup" | "forgot" | "reset" | "callback";

function safeNextPath(language: string): string {
  const fallback = `/${language}/library`;
  const requested = new URLSearchParams(window.location.search).get("next");

  if (!requested || requested.startsWith("//")) return fallback;

  try {
    const url = new URL(requested, window.location.origin);
    const allowedPrefix = `/${language}/`;
    if (url.origin !== window.location.origin || !url.pathname.startsWith(allowedPrefix)) {
      return fallback;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

function readableError(error: unknown, fallback: string, messages: ReturnType<typeof getAuthTranslation>) {
  if (!(error instanceof Error)) return fallback;

  const message = error.message.toLowerCase();
  if (message.includes("invalid login credentials")) return messages.invalidCredentials;
  if (message.includes("user already registered")) return messages.alreadyRegistered;
  if (message.includes("email not confirmed")) return messages.emailUnconfirmed;
  if (
    message.includes("provider") &&
    (message.includes("enabled") || message.includes("not found"))
  ) {
    return messages.googleError;
  }
  if (message.includes("not configured") || message.includes("publishable key")) {
    return messages.configError;
  }

  // Do not expose raw provider/database errors to users.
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
  const t = useMemo(() => getAuthTranslation(language), [language]);
  const rtl = language === "he" || language === "ar";
  const captchaConfigured = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
  const captchaMandatory = process.env.NODE_ENV === "production";
  const captchaBlocked = captchaMandatory && !captchaConfigured;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaResetSignal, setCaptchaResetSignal] = useState(0);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [isError, setIsError] = useState(false);
  const [resetSessionReady, setResetSessionReady] = useState(mode !== "reset");
  const [checkingRedirect, setCheckingRedirect] = useState(mode === "callback" || mode === "reset");
  const [resendAvailable, setResendAvailable] = useState(false);

  const handleCaptchaToken = useCallback((token: string | null) => {
    setCaptchaToken(token);
  }, []);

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
          } else {
            setNotice(t.callbackError);
          }
          setIsError(true);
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
  }, [language, mode, router, t]);

  function resetCaptcha() {
    if (!captchaConfigured) return;
    setCaptchaToken(null);
    setCaptchaResetSignal((current) => current + 1);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    setNotice("");
    setIsError(false);

    const needsEmail = mode === "login" || mode === "signup" || mode === "forgot";
    const needsPassword = mode === "login" || mode === "signup" || mode === "reset";

    if (needsEmail && !email.trim()) {
      setNotice(t.required);
      setIsError(true);
      return;
    }

    if (needsPassword && !password) {
      setNotice(t.required);
      setIsError(true);
      return;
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

    if ((captchaMandatory || captchaConfigured) && (!captchaConfigured || !captchaToken)) {
      setNotice(captchaBlocked ? t.configError : t.captchaRequired);
      setIsError(true);
      return;
    }

    setBusy(true);

    try {
      const client = getAuthClient();
      const normalizedEmail = email.trim().toLowerCase();

      if (mode === "login") {
        const { error } = await client.auth.signInWithPassword({
          email: normalizedEmail,
          password,
          options: captchaToken ? { captchaToken } : undefined,
        });
        if (error) throw error;

        router.replace(safeNextPath(language));
        router.refresh();
        return;
      }

      if (mode === "signup") {
        const redirectTo = `${window.location.origin}/${language}/auth/callback?next=${encodeURIComponent(`/${language}/library`)}`;
        const { data, error } = await client.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            emailRedirectTo: redirectTo,
            captchaToken: captchaToken ?? undefined,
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
        setResendAvailable(true);
        return;
      }

      if (mode === "forgot") {
        const redirectTo = `${window.location.origin}/${language}/reset-password`;
        const { error } = await client.auth.resetPasswordForEmail(normalizedEmail, {
          redirectTo,
          captchaToken: captchaToken ?? undefined,
        });
        if (error) throw error;
        setNotice(t.resetSent);
        return;
      }

      if (mode === "reset") {
        const { error } = await client.auth.updateUser({ password });
        if (error) throw error;
        setNotice(t.passwordUpdated);
        window.setTimeout(() => router.replace(`/${language}/login`), 1400);
      }
    } catch (error) {
      if (mode === "login" && error instanceof Error && error.message.toLowerCase().includes("email not confirmed")) {
        setResendAvailable(true);
      }
      setNotice(readableError(error, t.genericError, t));
      setIsError(true);
    } finally {
      setBusy(false);
      resetCaptcha();
    }
  }

  async function resendConfirmation() {
    if (busy) return;

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      setNotice(t.required);
      setIsError(true);
      return;
    }

    if ((captchaMandatory || captchaConfigured) && (!captchaConfigured || !captchaToken)) {
      setNotice(captchaBlocked ? t.configError : t.captchaRequired);
      setIsError(true);
      return;
    }

    setBusy(true);
    setNotice("");
    setIsError(false);

    try {
      const client = getAuthClient();
      const redirectTo = `${window.location.origin}/${language}/auth/callback?next=${encodeURIComponent(`/${language}/library`)}`;
      const { error } = await client.auth.resend({
        type: "signup",
        email: normalizedEmail,
        options: {
          emailRedirectTo: redirectTo,
          captchaToken: captchaToken ?? undefined,
        },
      });

      if (error) throw error;

      setNotice(t.confirmationResent);
      setResendAvailable(true);
    } catch (error) {
      setNotice(readableError(error, t.genericError, t));
      setIsError(true);
    } finally {
      setBusy(false);
      resetCaptcha();
    }
  }

  async function continueWithGoogle() {
    if (busy) return;

    setNotice("");
    setIsError(false);

    if (!acceptedTerms) {
      setNotice(t.mustAcceptTerms);
      setIsError(true);
      return;
    }

    if ((captchaMandatory || captchaConfigured) && (!captchaConfigured || !captchaToken)) {
      setNotice(captchaBlocked ? t.configError : t.captchaRequired);
      setIsError(true);
      return;
    }

    setBusy(true);
    let captchaFailed = false;

    try {
      if (captchaConfigured) {
        const verification = await fetch("/api/auth/verify-google-captcha", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: captchaToken }),
          cache: "no-store",
        });

        if (!verification.ok) {
          captchaFailed = true;
          throw new Error("Security verification failed.");
        }
      }

      const client = getAuthClient();
      const redirectTo = `${window.location.origin}/${language}/auth/callback?next=${encodeURIComponent(`/${language}/library`)}`;
      const { error } = await client.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (error) throw error;
    } catch (error) {
      setNotice(captchaFailed ? t.captchaRequired : readableError(error, t.googleError, t));
      setIsError(true);
      setBusy(false);
      resetCaptcha();
    }
  }

  const title =
    mode === "login" ? t.loginTitle :
    mode === "signup" ? t.signupTitle :
    mode === "forgot" ? t.forgotTitle :
    mode === "reset" ? t.resetTitle : t.verifying;

  const subtitle =
    mode === "login" ? t.loginSubtitle :
    mode === "signup" ? t.signupSubtitle : "";

  const showEmail = mode === "login" || mode === "signup" || mode === "forgot";
  const showPassword = mode === "login" || mode === "signup" || mode === "reset";
  const showGoogle = mode === "login" || mode === "signup";

  return (
    <main
      dir={rtl ? "rtl" : "ltr"}
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#070914] px-4 py-7 text-white sm:px-6 sm:py-10 lg:px-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-44 left-[12%] h-[34rem] w-[34rem] rounded-full bg-violet-500/15 blur-[125px]" />
        <div className="absolute -bottom-56 right-[5%] h-[34rem] w-[34rem] rounded-full bg-cyan-400/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.16),transparent_48%)]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:56px_56px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(420px,500px)] lg:gap-16">
        <section className="relative hidden min-w-0 lg:block">
          <div className="absolute -left-10 top-12 h-72 w-72 rounded-full bg-cyan-400/10 blur-[90px]" />
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(145deg,rgba(19,27,52,0.96),rgba(10,13,27,0.96)_62%,rgba(29,18,49,0.96))] p-8 shadow-[0_32px_100px_rgba(0,0,0,0.45)] xl:p-10">
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/15 blur-[70px]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-200/[0.07] px-3 py-2 text-[10px] font-bold tracking-[0.16em] text-cyan-100/85">
                <ShieldCheck size={14} />
                MEGACLICK · CREATOR STUDIO
              </div>
              <h2 className="mt-8 max-w-lg text-4xl font-black leading-[1.12] tracking-tight text-white xl:text-[46px]">
                {subtitle || t.loginSubtitle}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-300/70">
                {mode === "signup" ? t.loginSubtitle : t.signupSubtitle}
              </p>

              <div className="relative mt-12">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-cyan-300/15 blur-3xl" />
                <div className="relative rotate-[-1.5deg] rounded-[26px] border border-white/10 bg-[#0a1022]/90 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.8)]" />
                      <span className="text-[10px] font-bold tracking-[0.18em] text-white/65">LIVE QUIZ PREVIEW</span>
                    </div>
                    <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-bold text-white/45">01 / 04</span>
                  </div>
                  <div className="mt-7 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-400 to-cyan-300 text-lg font-black text-[#0b1020]">?</div>
                    <div className="flex-1 space-y-2">
                      <div className="h-2.5 w-4/5 rounded-full bg-white/75" />
                      <div className="h-2 w-2/5 rounded-full bg-white/20" />
                    </div>
                  </div>
                  <div className="mt-7 grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-3 rounded-2xl border border-violet-300/20 bg-violet-400/[0.09] p-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-300/20 text-[11px] font-black text-violet-100">A</span>
                      <span className="h-2 flex-1 rounded-full bg-white/35" />
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[11px] font-black text-white/65">B</span>
                      <span className="h-2 flex-1 rounded-full bg-white/20" />
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[11px] font-black text-white/65">C</span>
                      <span className="h-2 flex-1 rounded-full bg-white/20" />
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[11px] font-black text-white/65">D</span>
                      <span className="h-2 flex-1 rounded-full bg-white/20" />
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 left-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#11192c]/95 px-4 py-3 shadow-xl">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <div className="text-[9px] font-bold tracking-[0.16em] text-white/40">ACCOUNT SPACE</div>
                    <div className="mt-0.5 text-xs font-bold text-white/90">MEGACLICK STUDIO</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="relative z-10 w-full max-w-[500px] justify-self-center">
        <div className="mb-7 flex justify-center">
          <Link
            href={`/${language}`}
            aria-label={t.backToSite}
            className="rounded-2xl outline-none transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <Logo />
          </Link>
        </div>

        <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(155deg,rgba(17,22,39,0.97),rgba(8,10,20,0.98))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:rounded-[34px]">
          <div className="h-[3px] w-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400" />
          <div className="p-6 sm:p-9">
            <div className="mb-7 text-center">
              <h1 className="text-2xl font-black tracking-tight text-white sm:text-[28px]">{title}</h1>
              {subtitle && <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-white/60">{subtitle}</p>}
              {(mode === "callback" || (mode === "reset" && checkingRedirect)) && (
                <p className="mt-2 text-sm text-white/60">{t.verifying}</p>
              )}
            </div>

            {mode === "callback" || (mode === "reset" && checkingRedirect) ? (
              <div className="flex flex-col items-center gap-4 py-8" role="status" aria-live="polite">
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-cyan-300" />
                <p className="text-sm text-white/70">{t.verifying}</p>
                {notice && <p role="alert" className="text-center text-sm text-rose-200">{notice}</p>}
                {isError && (
                  <Link href={`/${language}/login`} className="text-sm font-semibold text-cyan-200 hover:text-white">
                    {t.backToLogin}
                  </Link>
                )}
              </div>
            ) : mode === "reset" && !resetSessionReady ? (
              <div className="py-5 text-center">
                <p role="alert" className="text-sm leading-6 text-rose-200">{notice || t.resetInvalid}</p>
                <Link href={`/${language}/forgot-password`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">
                  <ArrowLeft size={15} />{t.sendReset}
                </Link>
              </div>
            ) : (
              <>
                {showGoogle && (
                  <label className="mb-6 flex cursor-pointer items-start gap-3 text-xs leading-5 text-white/65">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(event) => setAcceptedTerms(event.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-cyan-400"
                    />
                    <span>
                      {t.terms}{" "}
                      <Link href={`/${language}/legal/terms`} className="font-semibold text-cyan-200 underline decoration-cyan-200/40 underline-offset-4 hover:text-white">{t.termsLink}</Link>
                      {" · "}
                      <Link href={`/${language}/legal/privacy`} className="font-semibold text-cyan-200 underline decoration-cyan-200/40 underline-offset-4 hover:text-white">{t.privacyLink}</Link>
                    </span>
                  </label>
                )}

                {showGoogle && (
                  <>
                    <button
                      type="button"
                      onClick={continueWithGoogle}
                      disabled={busy || captchaBlocked}
                      className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white px-4 text-sm font-bold text-[#15151c] shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-200 text-xs font-black text-blue-600">G</span>
                      {t.google}
                    </button>
                    <div className="my-5 flex items-center gap-3 text-[11px] font-medium text-white/35">
                      <span className="h-px flex-1 bg-white/10" />
                      {t.continueEmail}
                      <span className="h-px flex-1 bg-white/10" />
                    </div>
                  </>
                )}

                <form onSubmit={submit} className="space-y-4">
                  {showEmail && (
                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold text-white/75">{t.email}</span>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        dir="ltr"
                        required
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          setResendAvailable(false);
                        }}
                        className="h-12 w-full rounded-xl border border-white/12 bg-black/35 px-4 text-left text-sm text-white outline-none transition placeholder:text-white/25 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/10"
                      />
                    </label>
                  )}

                  {showPassword && (
                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold text-white/75">{t.password}</span>
                      <input
                        type="password"
                        name="password"
                        autoComplete={mode === "reset" || mode === "signup" ? "new-password" : "current-password"}
                        minLength={mode === "login" ? undefined : 8}
                        dir="ltr"
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="h-12 w-full rounded-xl border border-white/12 bg-black/35 px-4 text-left text-sm text-white outline-none transition placeholder:text-white/25 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/10"
                      />
                    </label>
                  )}

                  {(mode === "signup" || mode === "reset") && (
                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold text-white/75">{t.confirmPassword}</span>
                      <input
                        type="password"
                        name="confirmPassword"
                        autoComplete="new-password"
                        minLength={8}
                        dir="ltr"
                        required
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        className="h-12 w-full rounded-xl border border-white/12 bg-black/35 px-4 text-left text-sm text-white outline-none transition placeholder:text-white/25 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/10"
                      />
                    </label>
                  )}

                  {mode === "login" && (
                    <div className="text-end">
                      <Link href={`/${language}/forgot-password`} className="text-xs font-semibold text-cyan-200 hover:text-white">
                        {t.forgot}
                      </Link>
                    </div>
                  )}

                  {captchaBlocked && (mode === "login" || mode === "signup" || mode === "forgot") && (
                    <p role="alert" className="rounded-xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-xs leading-5 text-amber-100">
                      {t.configError}
                    </p>
                  )}

                  {captchaConfigured && (mode === "login" || mode === "signup" || mode === "forgot") && (
                    <div className="rounded-xl border border-white/10 bg-white/[0.025] px-3 py-3">
                      <div className="mb-2 flex items-center justify-center gap-2 text-[11px] text-white/55">
                        <ShieldCheck size={14} className="text-cyan-200" />
                        {t.captchaRequired}
                      </div>
                      <TurnstileChallenge onToken={handleCaptchaToken} resetSignal={captchaResetSignal} />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 px-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(59,130,246,.2)] transition hover:brightness-110 hover:shadow-[0_10px_35px_rgba(34,211,238,.2)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {busy ? t.loading :
                      mode === "login" ? t.login :
                      mode === "signup" ? t.signup :
                      mode === "forgot" ? t.sendReset : t.savePassword}
                  </button>
                </form>

                {notice && (
                  <p
                    role={isError ? "alert" : "status"}
                    aria-live="polite"
                    className={`mt-4 rounded-xl border px-4 py-3 text-xs leading-5 ${
                      isError
                        ? "border-rose-300/20 bg-rose-300/[0.07] text-rose-100"
                        : "border-emerald-300/20 bg-emerald-300/[0.07] text-emerald-100"
                    }`}
                  >
                    {notice}
                  </p>
                )}

                {resendAvailable && (mode === "signup" || mode === "login") && (
                  <div className="mt-3 text-center">
                    <button
                      type="button"
                      onClick={resendConfirmation}
                      disabled={busy || !email.trim()}
                      className="text-xs font-semibold text-cyan-200 underline decoration-cyan-200/35 underline-offset-4 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {busy ? t.loading : t.resendConfirmation}
                    </button>
                  </div>
                )}

                <div className="mt-6 border-t border-white/10 pt-5 text-center text-xs text-white/50">
                  {mode === "login" && (
                    <>{t.noAccount}{" "}<Link href={`/${language}/signup`} className="font-bold text-cyan-200 hover:text-white">{t.createAccount}</Link></>
                  )}
                  {mode === "signup" && (
                    <>{t.haveAccount}{" "}<Link href={`/${language}/login`} className="font-bold text-cyan-200 hover:text-white">{t.backToLogin}</Link></>
                  )}
                  {(mode === "forgot" || mode === "reset") && (
                    <Link href={`/${language}/login`} className="font-bold text-cyan-200 hover:text-white">{t.backToLogin}</Link>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <Link href={`/${language}`} className="text-xs font-medium text-white/45 transition hover:text-cyan-200">
            {t.backToSite}
          </Link>
        </div>
        </section>
      </div>
    </main>
  );
}
