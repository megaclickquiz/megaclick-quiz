import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MegaClick",
    template: "%s | MegaClick",
  },
  description:
    "MegaClick creates interactive games, quizzes and experiences.",
  applicationName: "MegaClick",
  authors: [{ name: "MegaClick" }],
  creator: "MegaClick",
  publisher: "MegaClick",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout(
  {
    children,
  }: {
    children: React.ReactNode;
  }
) {
  const requestHeaders = await headers();
  const language = requestHeaders.get("x-megaclick-language") || "en";
  const dir = language === "he" || language === "ar" ? "rtl" : "ltr";

  return (
    <html lang={language} dir={dir}>
      <body>{children}</body>
    </html>
  );
}
