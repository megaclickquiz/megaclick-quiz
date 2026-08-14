import { NextRequest, NextResponse } from "next/server";

const LANGUAGES = [
  "he", "en", "es", "fr", "de", "ar", "zh", "ja", "ko",
  "pt", "it", "ru", "hi", "tr", "nl", "pl", "sv", "da", "no", "th",
] as const;

type Language = (typeof LANGUAGES)[number];

const LEGACY_ROUTES = ["demo", "coming-soon", "legal/terms", "legal/privacy", "legal/cookies"];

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

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  if (isLanguage(first)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-megaclick-language", first);

    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });
    response.cookies.set("megaclick-language", first, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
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
