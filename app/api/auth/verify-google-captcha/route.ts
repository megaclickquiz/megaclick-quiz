import { NextRequest, NextResponse } from "next/server";

const NO_STORE = { "Cache-Control": "no-store, max-age=0" };

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== request.nextUrl.origin) {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403, headers: NO_STORE }
    );
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json(
      { error: "Security verification is not configured." },
      { status: 503, headers: NO_STORE }
    );
  }

  let token = "";
  try {
    const body = (await request.json()) as { token?: unknown };
    if (typeof body.token === "string" && body.token.length <= 4096) {
      token = body.token.trim();
    }
  } catch {
    // Treat an invalid or missing request body as a failed challenge.
  }

  if (!token) {
    return NextResponse.json(
      { error: "Security verification is required." },
      { status: 400, headers: NO_STORE }
    );
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token }),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Security verification is temporarily unavailable." },
        { status: 502, headers: NO_STORE }
      );
    }

    const result = (await response.json()) as { success?: boolean; hostname?: string };

    if (!result.success || result.hostname !== request.nextUrl.hostname) {
      return NextResponse.json(
        { error: "Security verification failed. Please try again." },
        { status: 400, headers: NO_STORE }
      );
    }

    return NextResponse.json({ success: true }, { status: 200, headers: NO_STORE });
  } catch {
    return NextResponse.json(
      { error: "Security verification is temporarily unavailable." },
      { status: 502, headers: NO_STORE }
    );
  }
}
