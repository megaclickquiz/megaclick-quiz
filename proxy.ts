import { NextRequest, NextResponse } from "next/server";
import { refreshSupabaseSession } from "@/lib/supabase/middleware";

const LANGUAGES = [
  "he", "en", "es", "fr", "de", "ar", "zh", "ja", "ko",
  "pt", "it", "ru", "hi", "tr", "nl", "pl", "sv", "da", "no", "th",
] as const;

type Language = (typeof LANGUAGES)[number];

const LEGACY_ROUTES = ["demo", "coming-soon", "legal/terms", "legal/privacy", "legal/cookies"];
const LANGUAGE_COOKIE = {
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

function isLanguage(value: string | undefined): value is Language {
  return !!value && (LANGUAGES as readonly string[]).includes(value);
}

function getPreferredLanguage(request: NextRequest): Language {
  const cookie = request.cookies.get("megaclick-language")?.value;
  if (isLanguage(cookie)) return cookie;

  const header = request.headers.get("accept-language")?.split(",")[0]?.split("-")[0];
  if (isLanguage(header)) return header;

  return "en";
}

function isProtectedSystemPath(segments: string[]) {
  // The library is the only protected application area being introduced here.
  return segments.length >= 2 && segments[1] === "library";
}

function isAccountPath(segments: string[]) {
  return (
    segments.length >= 2 &&
    ["login", "signup", "forgot-password", "reset-password", "auth"].includes(segments[1])
  );
}

function applyAccountSecurityHeaders(response: NextResponse) {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("Cache-Control", "private, no-store, max-age=0");

  if (process.env.NODE_ENV === "production") {
    response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }

  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  if (isLanguage(first)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-megaclick-language", first);

    if (isProtectedSystemPath(segments) || isAccountPath(segments)) {
      const { response, claims } = await refreshSupabaseSession(request, requestHeaders);
      response.cookies.set("megaclick-language", first, LANGUAGE_COOKIE);
      applyAccountSecurityHeaders(response);

      if (isProtectedSystemPath(segments) && !claims?.sub) {
        const loginUrl = request.nextUrl.clone();
        loginUrl.pathname = `/${first}/login`;
        loginUrl.search = "";
        loginUrl.searchParams.set("next", `${pathname}${search}`);

        const redirectResponse = NextResponse.redirect(loginUrl);
        response.cookies.getAll().forEach((cookie) => {
          redirectResponse.cookies.set(cookie);
        });
        redirectResponse.cookies.set("megaclick-language", first, LANGUAGE_COOKIE);
        applyAccountSecurityHeaders(redirectResponse);
        return redirectResponse;
      }

      return response;
    }

    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });
    response.cookies.set("megaclick-language", first, LANGUAGE_COOKIE);
    return response;
  }

  const preferred = getPreferredLanguage(request);

  if (pathname === "/") {
    return NextResponse.redirect(new URL(`/${preferred}`, request.url));
  }

  const legacy = pathname.replace(/^\//, "").replace(/\/$/, "");
  if (LEGACY_ROUTES.includes(legacy)) {
    return NextResponse.redirect(new URL(`/${preferred}/${legacy}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.[^/]+$).*)",
  ],
};
