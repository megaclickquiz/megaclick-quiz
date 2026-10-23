"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Eye,
  FileQuestion,
  GripVertical,
  ImagePlus,
  Plus,
  Save,
  Settings2,
  Sparkles,
  Trash2,
  Type,
  X,
} from "lucide-react";

type Question = {
  id: number;
  prompt: string;
  options: string[];
  answer: number;
};

const copy = {
  he: {
    library: "ספריית החידונים", newQuiz: "חידון חדש", draft: "טיוטה חדשה",
    titleLabel: "שם החידון", titlePlaceholder: "לדוגמה: טריוויה לערב צוות",
    descriptionLabel: "תיאור (לא חובה)", descriptionPlaceholder: "על מה החידון הזה?",
    addQuestion: "הוספת שאלה", question: "שאלה", questionPlaceholder: "כתוב את השאלה שלך כאן...",
    option: "תשובה", correct: "תשובה נכונה", questionType: "בחירת תשובה אחת",
    addOption: "הוספת תשובה", removeQuestion: "מחיקת שאלה", addImage: "הוספת תמונה",
    settings: "הגדרות החידון", preview: "תצוגה מקדימה", save: "שמירת טיוטה",
    emptyTitle: "בוא נבנה את החידון שלך", emptyText: "הוסף שאלה ראשונה כדי להתחיל. אפשר להוסיף תשובות ולסמן את התשובה הנכונה.",
    questionCount: "שאלות", untitled: "חידון ללא שם", back: "חזרה לספרייה",
    buildNotice: "השמירה עדיין לא מחוברת", buildText: "אפשר לבנות את מבנה החידון במסך הזה, אך שמירה לחשבון תופעל לאחר שנגדיר התחברות ומבנה נתונים.",
    titleRequired: "יש לתת לחידון שם לפני שממשיכים.", questionRequired: "יש להזין טקסט לשאלה לפני שממשיכים.",
    delete: "מחיקה", close: "סגירה", optionPlaceholder: "תשובה",
  },
  en: {
    library: "Quiz library", newQuiz: "New quiz", draft: "New draft",
    titleLabel: "Quiz title", titlePlaceholder: "For example: Team night trivia",
    descriptionLabel: "Description (optional)", descriptionPlaceholder: "What is this quiz about?",
    addQuestion: "Add question", question: "Question", questionPlaceholder: "Write your question here...",
    option: "Answer", correct: "Correct answer", questionType: "Single choice",
    addOption: "Add answer", removeQuestion: "Delete question", addImage: "Add image",
    settings: "Quiz settings", preview: "Preview", save: "Save draft",
    emptyTitle: "Let's build your quiz", emptyText: "Add your first question to get started. You can add answer choices and mark the correct answer.",
    questionCount: "questions", untitled: "Untitled quiz", back: "Back to library",
    buildNotice: "Saving is not connected yet", buildText: "You can shape the quiz in this editor. Saving to an account will be enabled after authentication and the data schema are set up.",
    titleRequired: "Please add a quiz title first.", questionRequired: "Please enter a question before continuing.",
    delete: "Delete", close: "Close", optionPlaceholder: "Answer",
  },
} as const;

export default function QuizEditor({ language }: { language: string }) {
  const t = language === "he" ? copy.he : copy.en;
  const rtl = language === "he" || language === "ar";
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [notice, setNotice] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);

  function addQuestion() {
    setQuestions((current) => [...current, { id: Date.now(), prompt: "", options: ["", "", "", ""], answer: 0 }]);
    setNotice("");
  }

  function updateQuestion(id: number, patch: Partial<Question>) {
    setQuestions((current) => current.map((question) => question.id === id ? { ...question, ...patch } : question));
  }

  function updateOption(id: number, index: number, value: string) {
    setQuestions((current) => current.map((question) => question.id === id
      ? { ...question, options: question.options.map((option, optionIndex) => optionIndex === index ? value : option) }
      : question));
  }

  function saveDraft() {
    if (!title.trim()) {
      setNotice(t.titleRequired);
      return;
    }
    if (questions.some((question) => !question.prompt.trim())) {
      setNotice(t.questionRequired);
      return;
    }
    setNotice(t.buildText);
  }

  return (
    <main dir={rtl ? "rtl" : "ltr"} className="min-h-screen bg-[#090b12] text-slate-100">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
      </div>
      <header className="relative z-10 flex min-h-[76px] items-center justify-between gap-3 border-b border-white/[0.07] bg-[#090b12]/80 px-4 backdrop-blur-xl sm:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <Link href={`/${language}/library`} aria-label={t.back} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:bg-white/5 hover:text-white"><ArrowLeft size={18} /></Link>
          <div className="min-w-0">
            <p className="truncate text-xs text-slate-500">{t.library} <span className="px-1">/</span> {t.newQuiz}</p>
            <p className="mt-0.5 truncate text-sm font-bold text-white">{title.trim() || t.untitled}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setSettingsOpen((open) => !open)} aria-label={t.settings} className="hidden h-10 items-center gap-2 rounded-xl border border-white/10 px-3 text-xs font-semibold text-slate-300 hover:bg-white/5 sm:flex"><Settings2 size={16} />{t.settings}<ChevronDown size={14} /></button>
          <button onClick={() => setNotice(t.buildText)} className="hidden h-10 items-center gap-2 rounded-xl border border-white/10 px-3 text-xs font-semibold text-slate-300 hover:bg-white/5 sm:flex"><Eye size={16} />{t.preview}</button>
          <button onClick={saveDraft} className="flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-3 text-xs font-bold text-white shadow-lg shadow-violet-950/30 transition hover:brightness-110 sm:px-4"><Save size={16} />{t.save}</button>
        </div>
      </header>

      {settingsOpen && (
        <div className={`absolute top-[68px] z-20 w-72 rounded-2xl border border-white/10 bg-[#11141e] p-4 shadow-2xl ${rtl ? "left-4" : "right-4"}`}>
          <div className="mb-2 flex items-center justify-between"><p className="text-sm font-bold">{t.settings}</p><button onClick={() => setSettingsOpen(false)} aria-label={t.close} className="rounded-lg p-1 text-slate-500 hover:bg-white/10"><X size={16} /></button></div>
          <p className="text-xs leading-5 text-slate-400">{t.buildText}</p>
        </div>
      )}

      <div className="relative mx-auto grid max-w-[1500px] gap-6 px-4 py-6 sm:px-7 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8 lg:px-10 lg:py-10">
        <section className="min-w-0">
          <div className="mb-6 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-200"><Sparkles size={21} /></div>
              <div><p className="text-xs font-semibold text-violet-300">{t.draft}</p><h1 className="mt-1 text-xl font-extrabold">{t.newQuiz}</h1></div>
            </div>
            <label className="mb-5 block">
              <span className="mb-2 block text-xs font-bold text-slate-300">{t.titleLabel}</span>
              <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder={t.titlePlaceholder} className="h-12 w-full rounded-xl border border-white/10 bg-[#090b12] px-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/10" />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-bold text-slate-300">{t.descriptionLabel}</span>
              <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder={t.descriptionPlaceholder} rows={2} className="w-full resize-y rounded-xl border border-white/10 bg-[#090b12] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/10" />
            </label>
          </div>

          {questions.length === 0 ? (
            <div className="flex min-h-[290px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.13] bg-white/[0.015] px-5 py-10 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-300/15 bg-violet-500/10 text-violet-200"><FileQuestion size={28} /></div>
              <h2 className="text-lg font-extrabold">{t.emptyTitle}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">{t.emptyText}</p>
              <button onClick={addQuestion} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-100"><Plus size={17} />{t.addQuestion}</button>
            </div>
          ) : (
            <div className="space-y-4">
              {questions.map((question, index) => (
                <article key={question.id} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-6">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-bold"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-200">{index + 1}</span>{t.question} {index + 1}</div>
                    <div className="flex items-center gap-1">
                      <button aria-label={t.addImage} title={t.addImage} disabled className="rounded-lg p-2 text-slate-600"><ImagePlus size={17} /></button>
                      <button aria-label={t.removeQuestion} title={t.removeQuestion} onClick={() => setQuestions((current) => current.filter((item) => item.id !== question.id))} className="rounded-lg p-2 text-slate-500 transition hover:bg-red-400/10 hover:text-red-300"><Trash2 size={17} /></button>
                      <GripVertical size={17} className="text-slate-700" />
                    </div>
                  </div>
                  <label className="mb-5 block">
                    <span className="mb-2 block text-xs font-semibold text-slate-400">{t.question}</span>
                    <textarea value={question.prompt} onChange={(event) => updateQuestion(question.id, { prompt: event.target.value })} placeholder={t.questionPlaceholder} rows={2} className="w-full resize-y rounded-xl border border-white/10 bg-[#090b12] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-400/50" />
                  </label>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold text-slate-300">{t.option} · {t.correct}</p>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-slate-400"><Check size={13} />{t.questionType}</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {question.options.map((option, optionIndex) => (
                      <label key={optionIndex} className={`flex items-center gap-3 rounded-xl border p-2.5 transition ${question.answer === optionIndex ? "border-emerald-300/30 bg-emerald-300/[0.05]" : "border-white/[0.07] bg-[#090b12]/60"}`}>
                        <input type="radio" name={`answer-${question.id}`} checked={question.answer === optionIndex} onChange={() => updateQuestion(question.id, { answer: optionIndex })} aria-label={`${t.correct}: ${optionIndex + 1}`} className="accent-emerald-400" />
                        <input value={option} onChange={(event) => updateOption(question.id, optionIndex, event.target.value)} placeholder={`${t.optionPlaceholder} ${optionIndex + 1}`} className="min-w-0 flex-1 bg-transparent text-xs text-white outline-none placeholder:text-slate-600" />
                        {question.answer === optionIndex && <Check size={14} className="shrink-0 text-emerald-300" />}
                      </label>
                    ))}
                  </div>
                </article>
              ))}
              <button onClick={addQuestion} className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/[0.14] py-4 text-sm font-bold text-slate-300 transition hover:border-violet-300/30 hover:bg-violet-400/[0.04] hover:text-white"><Plus size={17} />{t.addQuestion}</button>
            </div>
          )}
          {notice && <div role="status" className="mt-4 rounded-xl border border-amber-200/10 bg-amber-300/[0.05] px-4 py-3 text-xs leading-5 text-amber-100/90">{notice}</div>}
        </section>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{t.settings}</p>
            <div className="mt-4 flex items-center justify-between border-b border-white/[0.06] pb-4">
              <div className="flex items-center gap-2 text-sm text-slate-300"><FileQuestion size={16} className="text-violet-300" />{t.questionCount}</div>
              <span className="rounded-lg bg-white/[0.06] px-2.5 py-1 text-xs font-bold">{questions.length}</span>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-400"><span className="flex items-center gap-2"><Type size={16} />{language === "he" ? "סוג שאלה" : "Question type"}</span><span className="text-xs">{t.questionType}</span></div>
            <div className="mt-5 flex items-start gap-2 rounded-xl bg-violet-400/[0.06] p-3 text-xs leading-5 text-slate-400"><CircleHelp size={15} className="mt-0.5 shrink-0 text-violet-300" />{language === "he" ? "אפשר לשנות ולערוך את השאלות לפני שמירה." : "You can edit questions before saving."}</div>
          </div>
          <div className="rounded-2xl border border-amber-200/10 bg-amber-300/[0.035] p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-amber-100/90"><Clock3 size={15} />{t.buildNotice}</div>
            <p className="text-xs leading-5 text-slate-500">{t.buildText}</p>
          </div>
          <Link href={`/${language}/library`} className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"><ArrowLeft size={15} />{t.back}</Link>
        </aside>
      </div>
    </main>
  );
}
