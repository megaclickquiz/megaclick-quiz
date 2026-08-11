import type { Metadata, Viewport } from "next";
import "./globals.css";

import { LanguageProvider } from "@/components/LanguageProvider";
import ConsentGate from "@/components/ConsentGate";
import AnalyticsLoader from "@/components/AnalyticsLoader";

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
    "MegaClick",
    "interactive games",
    "interactive experiences",
    "quiz platform",
    "online quiz",
    "AI quiz",
    "AI games",
    "QR games",
    "IVR games",
    "educational games",
    "interactive learning",
    "multiplayer quiz",
  ],

  authors: [
    {
      name: "MegaClick",
    },
  ],

  creator: "MegaClick",
  publisher: "MegaClick",

  alternates: {
    canonical: SITE_URL,
  },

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

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "MegaClick",
    title: "MegaClick — Interactive Games & Experiences",
    description:
      "Create interactive games and experiences with AI, QR codes and IVR. Build engaging experiences and let participants join from any device.",
    images: [
      {
        url: "/images/megaclick-logo.png",
        width: 512,
        height: 512,
        alt: "MegaClick",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "MegaClick — Interactive Games & Experiences",
    description:
      "Create interactive games and experiences with AI, QR codes and IVR.",
    images: ["/images/megaclick-logo.png"],
  },

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <LanguageProvider>
          <ConsentGate>
            <AnalyticsLoader />
            {children}
          </ConsentGate>
        </LanguageProvider>
      </body>
    </html>
  );
}
