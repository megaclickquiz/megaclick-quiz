import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MegaClick — Interactive Games & Experiences",
    template: "%s | MegaClick",
  },
  description:
    "Create interactive games and experiences with AI, QR codes and IVR. Build engaging experiences, share them instantly and let participants join from any device.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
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
    siteName: SITE_NAME,
    title: "MegaClick — Interactive Games & Experiences",
    description:
      "Create interactive games and experiences with AI, QR codes and IVR. Build engaging experiences, share them instantly and let participants join from any device.",
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/images/megaclick-logo.png`,
        width: 512,
        height: 512,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MegaClick — Interactive Games & Experiences",
    description:
      "Create interactive games and experiences with AI, QR codes and IVR.",
    images: [`${SITE_URL}/images/megaclick-logo.png`],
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
