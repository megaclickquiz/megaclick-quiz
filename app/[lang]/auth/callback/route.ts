import { NextRequest, NextResponse } from "next/server";
import { supportedLanguages } from "@/lib/languages";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type RouteContext = { params: Promise<{ lang: string }> };

function safeNextUrl(request: NextRequest, language: string): URL {
  const fallback = new URL(`/${language}/library`, request.url);
  const requested = request.nextUrl.searchParams.get("next");
  if (!requested || requested.startsWith("//")) return fallback;
  try {
    const target = new URL(requested, request.url);
    if (target.origin !== request.nextUrl.origin) return fallback;
    if (!target.pathname.startsWith(`/${language}/`)) return fallback;
    if (target.pathname.startsWith(`/${language}/auth/callback`)) return fallback;
    return target;
  } catch {
    return fallback;
  }
}

function failureUrl(request: NextRequest, language: string): URL {
  const next = request.nextUrl.searchParams.get("next");
  if (next === `/${language}/reset-password`) {
    return new URL(`/${language}/reset-password`, request.url);
  }
  return new URL(`/${language}/login?auth_error=callback`, request.url);
}

export const dynamic = "force-dynamic";

function redirectNoStore(destination: URL) {
  const response = NextResponse.redirect(destination, 303);
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  response.headers.set("Pragma", "no-cache");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("X-Content-Type-Options", "nosniff");
  if (process.env.NODE_ENV === "production") {
    response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  return response;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { lang } = await context.params;
  if (!supportedLanguages.includes(lang as (typeof supportedLanguages)[number])) {
    return redirectNoStore(new URL("/en/login?auth_error=callback", request.url));
  }

  const code = request.nextUrl.searchParams.get("code");
  const authError = request.nextUrl.searchParams.get("error");
  if (!code || authError) return redirectNoStore(failureUrl(request, lang));

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (error || !data.session) return redirectNoStore(failureUrl(request, lang));
    return redirectNoStore(safeNextUrl(request, lang));
  } catch {
    return redirectNoStore(failureUrl(request, lang));
  }
}
