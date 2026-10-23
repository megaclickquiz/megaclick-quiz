import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizEditor from "@/components/QuizEditor";
import { supportedLanguages } from "@/lib/languages";

export const metadata: Metadata = {
  title: "New Quiz | MegaClick Quiz",
  description: "Create a new quiz in MegaClick Quiz.",
  robots: { index: false, follow: false },
};

export default function NewQuizPage({ params }: { params: { lang: string } }) {
  if (!supportedLanguages.includes(params.lang as (typeof supportedLanguages)[number])) {
    notFound();
  }

  return <QuizEditor language={params.lang} />;
}
