import { NextRequest, NextResponse } from "next/server";

const RESPONSE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  ...(process.env.NODE_ENV === "production"
    ? { "Strict-Transport-Security": "max-age=31536000; includeSubDomains" }
    : {}),
};

function jsonResponse(
  body: Record<string, boolean | string>,
  status: number
) {
  return NextResponse.json(body, {
    status,
    headers: RESPONSE_HEADERS,
  });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== request.nextUrl.origin) {
    return jsonResponse({ error: "Invalid request origin." }, 403);
  }

  const contentType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (contentType !== "application/json") {
    return jsonResponse({ error: "Expected an application/json request." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > 8192) {
    return jsonResponse({ error: "Request body is too large." }, 413);
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return jsonResponse({ error: "Security verification is not configured." }, 503);
  }

  let token = "";
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 8192) {
      return jsonResponse({ error: "Request body is too large." }, 413);
    }

    const body = JSON.parse(rawBody) as { token?: unknown };
    if (typeof body.token === "string" && body.token.length <= 4096) {
      token = body.token.trim();
    }
  } catch {
    return jsonResponse({ error: "Invalid security verification request." }, 400);
  }

  if (!token) {
    return jsonResponse({ error: "Security verification is required." }, 400);
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token }),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!response.ok) {
      return jsonResponse(
        { error: "Security verification is temporarily unavailable." },
        502
      );
    }

    const result = (await response.json()) as {
      success?: boolean;
      hostname?: string;
    };

    if (!result.success || result.hostname !== request.nextUrl.hostname) {
      return jsonResponse(
        { error: "Security verification failed. Please try again." },
        400
      );
    }

    return jsonResponse({ success: true }, 200);
  } catch {
    return jsonResponse(
      { error: "Security verification is temporarily unavailable." },
      502
    );
  }
}
