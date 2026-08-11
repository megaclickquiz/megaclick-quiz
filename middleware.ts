import { NextRequest, NextResponse } from "next/server";

import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
} from "@/lib/i18n";

const LEGACY_ROUTES = [
  "/demo",
  "/coming-soon",
  "/legal/terms",
  "/legal/privacy",
  "/legal/cookies",
];

function getBrowserLanguage(
  request: NextRequest
) {
  const header =
    request.headers.get("accept-language") || "";

  const candidates = header
    .split(",")
    .map((item) =>
      item
        .split(";")[0]
        .trim()
        .split("-")[0]
        .toLowerCase()
    );

  for (const candidate of candidates) {
    if (isSupportedLanguage(candidate)) {
      return candidate;
    }
  }

  return DEFAULT_LANGUAGE;
}

function getPreferredLanguage(
  request: NextRequest
) {
  const cookie =
    request.cookies.get(
      "megaclick-language"
    )?.value;

  if (
    cookie &&
    isSupportedLanguage(cookie)
  ) {
    return cookie;
  }

  return getBrowserLanguage(request);
}

export function middleware(
  request: NextRequest
) {
  const { pathname } = request.nextUrl;

  /*
   * Ignore Next.js internals and static files.
   */
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  /*
   * Already localized.
   */
  const firstSegment =
    pathname.split("/").filter(Boolean)[0];

  if (
    firstSegment &&
    isSupportedLanguage(firstSegment)
  ) {
    return NextResponse.next();
  }

  /*
   * Redirect the homepage.
   *
   * Example:
   * /
   * →
   * /he
   * /en
   * etc.
   */
  if (pathname === "/") {
    const language =
      getPreferredLanguage(request);

    const url =
      request.nextUrl.clone();

    url.pathname = `/${language}`;

    const response =
      NextResponse.redirect(url);

    response.cookies.set(
      "megaclick-language",
      language,
      {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      }
    );

    return response;
  }

  /*
   * Redirect old non-localized URLs.
   *
   * /demo
   * →
   * /en/demo
   *
   * /legal/privacy
   * →
   * /en/legal/privacy
   */
  if (
    LEGACY_ROUTES.some(
      (route) =>
        pathname === route ||
        pathname.startsWith(`${route}/`)
    )
  ) {
    const language =
      getPreferredLanguage(request);

    const url =
      request.nextUrl.clone();

    url.pathname =
      `/${language}${pathname}`;

    return NextResponse.redirect(url);
  }

  /*
   * Any other unknown non-localized path:
   * keep it available for Next.js to handle.
   */
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
