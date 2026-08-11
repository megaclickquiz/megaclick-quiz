import type { Metadata } from "next";
import "./globals.css";

import { LanguageProvider } from "@/components/LanguageProvider";
import ConsentGate from "@/components/ConsentGate";
import AnalyticsLoader from "@/components/AnalyticsLoader";

export const metadata: Metadata = {
  title: "MegaClick",
  description:
    "Interactive games and experiences with AI, QR and IVR.",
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