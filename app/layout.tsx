import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://megaclick-quiz.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MegaClick — Interactive Games & Experiences",
    template: "%s | MegaClick",
  },
  description:
    "Create interactive games and experiences with AI, QR codes and IVR. Build engaging experiences, share them instantly and let participants join from any device.",
  applicationName: "MegaClick",
  keywords: [
    "MegaClick", "interactive games", "interactive experiences", "quiz platform",
    "online quiz", "AI quiz", "AI games", "QR games", "IVR games",
    "educational games", "interactive learning", "multiplayer quiz",
  ],
  authors: [{ name: "MegaClick" }],
  creator: "MegaClick",
  publisher: "MegaClick",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    siteName: "MegaClick",
    title: "MegaClick — Interactive Games & Experiences",
    description:
      "Create interactive games and experiences with AI, QR codes and IVR. Build engaging experiences and let participants join from any device.",
    images: [{ url: "/images/megaclick-logo.png", width: 512, height: 512, alt: "MegaClick" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MegaClick — Interactive Games & Experiences",
    description: "Create interactive games and experiences with AI, QR codes and IVR.",
    images: ["/images/megaclick-logo.png"],
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const requestHeaders = headers();
  const language = requestHeaders.get("x-megaclick-language") || "en";
  const dir = language === "he" || language === "ar" ? "rtl" : "ltr";

  return (
    <html lang={language} dir={dir}>
      <body>{children}</body>
    </html>
  );
}
