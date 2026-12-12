"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import Logo from "@/components/Logo";
import TurnstileChallenge from "@/components/TurnstileChallenge";
import { getAuthClient } from "@/lib/supabase/auth-client";
import { getAuthTranslation } from "@/lib/auth/translations";

type AuthMode = "login" | "signup" | "forgot" | "reset";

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
  if (message.includes("already registered") || message.includes("user already registered")) return messages.alreadyRegistered;
  if (message.includes("over_email_send_rate_limit") || message.includes("email rate limit") || message.includes("too many requests")) return messages.emailRateLimited;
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
  const googleAuthEnabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true";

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
  const [checkingRedirect, setCheckingRedirect] = useState(mode === "reset");
  const [resendAvailable, setResendAvailable] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const handleCaptchaToken = useCallback((token: string | null) => {
    setCaptchaToken(token);
  }, []);

  useEffect(() => {
    if (mode !== "reset") return;
    let active = true;

    async function verifyRecoverySession() {
      try {
        const client = getAuthClient();
        const { data, error } = await client.auth.getUser();
        if (!active) return;
        if (error || !data.user) {
          setResetSessionReady(false);
          setNotice(t.resetInvalid);
          setIsError(true);
          return;
        }
        setResetSessionReady(true);
      } catch (error) {
        if (!active) return;
        setNotice(readableError(error, t.genericError, t));
        setIsError(true);
        setResetSessionReady(false);
      } finally {
        if (active) setCheckingRedirect(false);
      }
    }

    void verifyRecoverySession();
    return () => { active = false; };
  }, [mode, t]);

  useEffect(() => {
    if (mode !== "login") return;
    const url = new URL(window.location.href);
    if (url.searchParams.get("auth_error") !== "callback") return;
    setNotice(t.callbackError);
    setIsError(true);
    url.searchParams.delete("auth_error");
    window.history.replaceState(window.history.state, "", url.toString());
  }, [mode, t.callbackError]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setTimeout(() => {
      setResendCooldown((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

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
        const redirectTo = `${window.location.origin}/${language}/auth/callback?next=${encodeURIComponent(`/${language}/reset-password`)}`;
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
    if (busy || resendCooldown > 0) return;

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
      setResendCooldown(30);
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
    mode === "forgot" ? t.forgotTitle : t.resetTitle;

  const subtitle =
    mode === "login" ? t.loginSubtitle :
    mode === "signup" ? t.signupSubtitle : "";

  const showEmail = mode === "login" || mode === "signup" || mode === "forgot";
  const showPassword = mode === "login" || mode === "signup" || mode === "reset";
  const showGoogle = googleAuthEnabled && (mode === "login" || mode === "signup");
  const showTerms = mode === "signup" || showGoogle;

  return (
    <main
      dir={rtl ? "rtl" : "ltr"}
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#0b1220] px-4 py-7 text-[#edf2f8] sm:px-6 sm:py-10 lg:px-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-44 left-[12%] h-[34rem] w-[34rem] rounded-full bg-[#5d79a8]/10 blur-[125px]" />
        <div className="absolute -bottom-56 right-[5%] h-[34rem] w-[34rem] rounded-full bg-[#548c8d]/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.16),transparent_48%)]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:56px_56px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(420px,500px)] lg:gap-16">
        <section className="relative hidden min-w-0 lg:block">
          <div className="absolute -left-10 top-12 h-72 w-72 rounded-full bg-[#548c8d]/10 blur-[90px]" />
          <div className="relative overflow-hidden rounded-[26px] border border-[#2b3d53] bg-[#142136] p-8 shadow-xl shadow-black/20 xl:p-10">
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#5d79a8]/10 blur-[70px]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#4e6b86] bg-[#1c3047] px-3 py-2 text-[10px] font-semibold tracking-[0.12em] text-[#b5c8db]">
                <ShieldCheck size={14} />
                MEGACLICK · CREATOR STUDIO
              </div>
              <h2 className="mt-8 max-w-lg text-4xl font-semibold leading-[1.12] tracking-tight text-white xl:text-[46px]">
                {subtitle || t.loginSubtitle}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[#aab8c9]">
                {mode === "signup" ? t.loginSubtitle : t.signupSubtitle}
              </p>

              <div className="relative mt-12">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-cyan-300/15 blur-3xl" />
                <div className="relative rounded-[18px] border border-[#30435a] bg-[#0d1828] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#83bfa9]" />
                      <span className="text-[10px] font-bold tracking-[0.18em] text-[#aab8c9]">LIVE QUIZ PREVIEW</span>
                    </div>
                    <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-bold text-[#8fa0b5]">01 / 04</span>
                  </div>
                  <div className="mt-7 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#627da8] text-lg font-semibold text-white">?</div>
                    <div className="flex-1 space-y-2">
                      <div className="h-2.5 w-4/5 rounded-full bg-white/75" />
                      <div className="h-2 w-2/5 rounded-full bg-white/20" />
                    </div>
                  </div>
                  <div className="mt-7 grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-3 rounded-2xl border border-[#506887]/45 bg-[#627da8]/10 p-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#627da8]/25 text-[11px] font-semibold text-[#d0dced]">A</span>
                      <span className="h-2 flex-1 rounded-full bg-white/35" />
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[11px] font-black text-[#aab8c9]">B</span>
                      <span className="h-2 flex-1 rounded-full bg-white/20" />
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[11px] font-black text-[#aab8c9]">C</span>
                      <span className="h-2 flex-1 rounded-full bg-white/20" />
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[11px] font-black text-[#aab8c9]">D</span>
                      <span className="h-2 flex-1 rounded-full bg-white/20" />
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 left-7 flex items-center gap-3 rounded-xl border border-[#30435a] bg-[#17263a] px-4 py-3 shadow-xl">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#548c8d]/15 text-[#a9c8c5]">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <div className="text-[9px] font-semibold tracking-[0.12em] text-[#8698ad]">ACCOUNT SPACE</div>
                    <div className="mt-0.5 text-xs font-semibold text-[#e5edf6]">MEGACLICK STUDIO</div>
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
            className="rounded-2xl outline-none transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#91a8cf]"
          >
            <Logo />
          </Link>
        </div>

        <div className="overflow-hidden rounded-[24px] border border-[#2b3d53] bg-[#111e30] shadow-[0_24px_75px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:rounded-[28px]">
          <div className="h-[3px] w-full bg-gradient-to-r from-[#748ab6] via-[#627da8] to-[#548c8d]" />
          <div className="p-6 sm:p-9">
            <div className="mb-7 text-center">
              <h1 className="text-2xl font-semibold tracking-tight text-[#f2f5fa] sm:text-[28px]">{title}</h1>
              {subtitle && <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#aab8c9]">{subtitle}</p>}
              {mode === "reset" && checkingRedirect && (
                <p className="mt-2 text-sm text-[#aab8c9]">{t.verifying}</p>
              )}
            </div>

            {mode === "reset" && checkingRedirect ? (
              <div className="flex flex-col items-center gap-4 py-8" role="status" aria-live="polite">
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-cyan-300" />
                <p className="text-sm text-white/70">{t.verifying}</p>
                {notice && <p role="alert" className="text-center text-sm text-rose-200">{notice}</p>}
                {isError && (
                  <Link href={`/${language}/login`} className="text-sm font-semibold text-[#a9c8c5] hover:text-[#f2f5fa]">
                    {t.backToLogin}
                  </Link>
                )}
              </div>
            ) : mode === "reset" && !resetSessionReady ? (
              <div className="py-5 text-center">
                <p role="alert" className="text-sm leading-6 text-rose-200">{notice || t.resetInvalid}</p>
                <Link href={`/${language}/forgot-password`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#a9c8c5] hover:text-[#f2f5fa]">
                  <ArrowLeft size={15} />{t.sendReset}
                </Link>
              </div>
            ) : (
              <>
                {showTerms && (
                  <label className="mb-6 flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#aab8c9]">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(event) => setAcceptedTerms(event.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#8198bc]"
                    />
                    <span>
                      {t.terms}{" "}
                      <Link href={`/${language}/legal/terms`} className="font-semibold text-[#a9c8c5] underline decoration-cyan-200/40 underline-offset-4 hover:text-[#f2f5fa]">{t.termsLink}</Link>
                      {" · "}
                      <Link href={`/${language}/legal/privacy`} className="font-semibold text-[#a9c8c5] underline decoration-cyan-200/40 underline-offset-4 hover:text-[#f2f5fa]">{t.privacyLink}</Link>
                    </span>
                  </label>
                )}

                {showGoogle && (
                  <>
                    <button
                      type="button"
                      onClick={continueWithGoogle}
                      disabled={busy || captchaBlocked}
                      className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#d7e0ea] bg-white px-4 text-sm font-bold text-[#15151c] shadow-sm transition hover:bg-[#e6edf5] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-200 text-xs font-black text-blue-600">G</span>
                      {t.google}
                    </button>
                    <div className="my-5 flex items-center gap-3 text-[11px] font-medium text-[#8394aa]">
                      <span className="h-px flex-1 bg-white/10" />
                      {t.continueEmail}
                      <span className="h-px flex-1 bg-white/10" />
                    </div>
                  </>
                )}

                <form onSubmit={submit} className="space-y-4">
                  {showEmail && (
                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold text-[#c3cede]">{t.email}</span>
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
                          setResendCooldown(0);
                        }}
                        className="h-12 w-full rounded-xl border border-[#35485f] bg-[#0d1828] px-4 text-left text-sm text-white outline-none transition placeholder:text-[#718198] focus:border-[#8198bc] focus:ring-2 focus:ring-[#7891b8]/[0.12]"
                      />
                    </label>
                  )}

                  {showPassword && (
                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold text-[#c3cede]">{t.password}</span>
                      <input
                        type="password"
                        name="password"
                        autoComplete={mode === "reset" || mode === "signup" ? "new-password" : "current-password"}
                        minLength={mode === "login" ? undefined : 8}
                        dir="ltr"
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="h-12 w-full rounded-xl border border-[#35485f] bg-[#0d1828] px-4 text-left text-sm text-white outline-none transition placeholder:text-[#718198] focus:border-[#8198bc] focus:ring-2 focus:ring-[#7891b8]/[0.12]"
                      />
                    </label>
                  )}

                  {(mode === "signup" || mode === "reset") && (
                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold text-[#c3cede]">{t.confirmPassword}</span>
                      <input
                        type="password"
                        name="confirmPassword"
                        autoComplete="new-password"
                        minLength={8}
                        dir="ltr"
                        required
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        className="h-12 w-full rounded-xl border border-[#35485f] bg-[#0d1828] px-4 text-left text-sm text-white outline-none transition placeholder:text-[#718198] focus:border-[#8198bc] focus:ring-2 focus:ring-[#7891b8]/[0.12]"
                      />
                    </label>
                  )}

                  {mode === "login" && (
                    <div className="text-end">
                      <Link href={`/${language}/forgot-password`} className="text-xs font-semibold text-[#a9c8c5] hover:text-[#f2f5fa]">
                        {t.forgot}
                      </Link>
                    </div>
                  )}

                  {captchaBlocked && (mode === "login" || mode === "signup" || mode === "forgot") && (
                    <p role="alert" className="rounded-xl border border-[#806b42] bg-[#3a3325] px-4 py-3 text-xs leading-5 text-[#e2ce9a]">
                      {t.configError}
                    </p>
                  )}

                  {captchaConfigured && (mode === "login" || mode === "signup" || mode === "forgot") && (
                    <div className="rounded-xl border border-[#30435a] bg-[#0d1828] px-3 py-3">
                      <div className="mb-2 flex items-center justify-center gap-2 text-[11px] text-white/55">
                        <ShieldCheck size={14} className="text-[#a9c8c5]" />
                        {t.captchaRequired}
                      </div>
                      <TurnstileChallenge onToken={handleCaptchaToken} resetSignal={captchaResetSignal} />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#748ab6] via-[#627da8] to-[#548c8d] px-4 text-sm font-extrabold text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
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
                        ? "border-[#714551] bg-[#3b2630] text-[#e4b6bd]"
                        : "border-[#416b61] bg-[#203b36] text-[#b7dacc]"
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
                      disabled={busy || !email.trim() || resendCooldown > 0}
                      className="text-xs font-semibold text-[#a9c8c5] underline decoration-cyan-200/35 underline-offset-4 transition hover:text-[#f2f5fa] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {busy ? t.loading : resendCooldown > 0 ? `${t.resendConfirmation} (${resendCooldown}s)` : t.resendConfirmation}
                    </button>
                  </div>
                )}

                <div className="mt-6 border-t border-[#2d4057] pt-5 text-center text-xs text-white/50">
                  {mode === "login" && (
                    <>{t.noAccount}{" "}<Link href={`/${language}/signup`} className="font-bold text-[#a9c8c5] hover:text-[#f2f5fa]">{t.createAccount}</Link></>
                  )}
                  {mode === "signup" && (
                    <>{t.haveAccount}{" "}<Link href={`/${language}/login`} className="font-bold text-[#a9c8c5] hover:text-[#f2f5fa]">{t.backToLogin}</Link></>
                  )}
                  {(mode === "forgot" || mode === "reset") && (
                    <Link href={`/${language}/login`} className="font-bold text-[#a9c8c5] hover:text-[#f2f5fa]">{t.backToLogin}</Link>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <Link href={`/${language}`} className="text-xs font-medium text-[#8fa0b5] transition hover:text-[#a9c8c5]">
            {t.backToSite}
          </Link>
        </div>
        </section>
      </div>
    </main>
  );
}
