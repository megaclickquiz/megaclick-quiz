import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "MegaClick - משחקים אינטראקטיביים בזמן אמת",
  description:
    "צרו משחקים אינטראקטיביים בחינם בעזרת AI, QR ומערכת IVR.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const GA_ID =
    process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="he" dir="rtl">
      <body>

        <LanguageProvider>
          {children}
        </LanguageProvider>

        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />

            <Script
              id="google-analytics"
              strategy="afterInteractive"
            >
              {`
                window.dataLayer = window.dataLayer || [];

                function gtag(){
                  dataLayer.push(arguments);
                }

                gtag('js', new Date());

                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}

      </body>
    </html>
  );
}
