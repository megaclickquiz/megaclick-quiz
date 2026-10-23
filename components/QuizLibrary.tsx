"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownUp,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Clock3,
  FolderOpen,
  LayoutGrid,
  ListFilter,
  LogOut,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  Share2,
  Sparkles,
  X,
} from "lucide-react";

type Quiz = {
  id: string;
  title: string;
  questionCount: number;
  updatedAt: string;
  owner: "mine" | "shared";
  sharedBy?: string;
};

const copy = {
  he: {
    library: "ספריית החידונים", subtitle: "כל החידונים שלך, במקום אחד.",
    search: "חיפוש לפי שם החידון...", all: "כל החידונים", mine: "החידונים שלי", shared: "שותפו איתי",
    create: "חידון חדש", emptyTitle: "הספרייה שלך מתחילה כאן", emptyText: "כשתיצור חידון, הוא יופיע כאן. אפשר להתחיל מחידון ריק ולהוסיף שאלות בקצב שלך.",
    emptySearch: "לא נמצאו חידונים", emptySearchText: "נסו מילות חיפוש אחרות או עברו ללשונית אחרת.",
    start: "יצירת החידון הראשון", settings: "הגדרות", logout: "התנתקות", sort: "עודכנו לאחרונה",
    questions: "שאלות", updated: "עודכן", edit: "עריכה", play: "הפעלה", more: "פעולות נוספות",
    workspace: "סביבת עבודה", quizzes: "חידונים", help: "מרכז עזרה", settingsNote: "הגדרות החשבון וההתנתקות יופעלו לאחר חיבור מערכת המשתמשים.",
    buildNotice: "סביבת בנייה", buildText: "הספרייה עדיין לא מחוברת לחשבון ולמאגר החידונים. לא יוצגו כאן נתונים מדומים.",
    sharedBy: "שותף על ידי", newQuiz: "חידון חדש",
  },
  en: {
    library: "Quiz library", subtitle: "All your quizzes, in one place.",
    search: "Search quizzes by name...", all: "All quizzes", mine: "My quizzes", shared: "Shared with me",
    create: "New quiz", emptyTitle: "Your library starts here", emptyText: "When you create a quiz, it will appear here. Start with a blank quiz and add questions at your own pace.",
    emptySearch: "No quizzes found", emptySearchText: "Try another search or switch to a different tab.",
    start: "Create your first quiz", settings: "Settings", logout: "Sign out", sort: "Recently updated",
    questions: "questions", updated: "Updated", edit: "Edit", play: "Play", more: "More actions",
    workspace: "Workspace", quizzes: "Quizzes", help: "Help center", settingsNote: "Account settings and sign out will be enabled when account authentication is connected.",
    buildNotice: "Build preview", buildText: "The library is not connected to accounts or quiz storage yet. No sample data is being presented as real.",
    sharedBy: "Shared by", newQuiz: "New quiz",
  },
} as const;

export default function QuizLibrary({ language }: { language: string }) {
  const t = language === "he" ? copy.he : copy.en;
  const rtl = language === "he" || language === "ar";
  const [activeTab, setActiveTab] = useState<"all" | "mine" | "shared">("all");
  const [search, setSearch] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");

  // Connected quiz records will populate this list once auth and the data schema are wired up.
  const quizzes: Quiz[] = [];
  const visibleQuizzes = useMemo(() => quizzes.filter((quiz) => {
    const matchesTab = activeTab === "all" || (activeTab === "mine" ? quiz.owner === "mine" : quiz.owner === "shared");
    return matchesTab && quiz.title.toLocaleLowerCase().includes(search.toLocaleLowerCase());
  }), [activeTab, search]);

  const newQuizHref = `/${language}/editor/new`;

  return (
    <main dir={rtl ? "rtl" : "ltr"} className="min-h-screen bg-[#090b12] text-slate-100">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1600px]">
        <aside className="hidden w-64 shrink-0 border-e border-white/[0.07] bg-white/[0.015] px-5 py-7 lg:flex lg:flex-col">
          <Link href={`/${language}`} className="mb-12 flex items-center gap-3 px-2" aria-label="MegaClick Quiz home">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-950/40">
              <Sparkles size={21} />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-extrabold tracking-tight">MegaClick</span>
              <span className="block text-xs font-medium text-slate-500">QUIZ STUDIO</span>
            </span>
          </Link>

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">{t.workspace}</p>
          <div className="flex items-center gap-3 rounded-xl border border-violet-400/15 bg-violet-500/10 px-3 py-3 text-sm font-semibold text-violet-100">
            <BookOpen size={17} />
            <span>{t.quizzes}</span>
          </div>

          <div className="mt-auto space-y-2">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300"><CircleHelp size={16} />{t.help}</div>
              <p className="text-xs leading-5 text-slate-500">{language === "he" ? "מרכז העבודה שלך לחידונים ופעילויות אינטראקטיביות." : "Your home for quizzes and interactive activities."}</p>
            </div>
            <Link href={`/${language}`} className="block rounded-xl px-3 py-2 text-xs text-slate-500 transition hover:bg-white/5 hover:text-slate-200">
              {language === "he" ? "חזרה לאתר" : "Back to website"}
            </Link>
          </div>
        </aside>

        <section className="min-w-0 flex-1 px-4 pb-12 pt-5 sm:px-7 sm:pt-8 lg:px-10 lg:pt-10">
          <header className="mb-10 flex items-center justify-between gap-4">
            <Link href={`/${language}`} className="flex items-center gap-2 lg:hidden">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400"><Sparkles size={19} /></span>
              <span className="font-extrabold">MegaClick Quiz</span>
            </Link>
            <div className="hidden lg:block">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">MEGACLICK QUIZ / STUDIO</p>
            </div>
            <div className="ms-auto flex items-center gap-2">
              <div className="relative">
                <button onClick={() => setSettingsOpen((open) => !open)} aria-expanded={settingsOpen} aria-label={t.settings} className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white">
                  <Settings2 size={18} />
                </button>
                {settingsOpen && (
                  <div className={`absolute top-12 z-20 w-72 rounded-2xl border border-white/10 bg-[#11141e] p-4 shadow-2xl ${rtl ? "left-0" : "right-0"}`}>
                    <div className="mb-2 flex items-center justify-between">
                      <p className="text-sm font-bold">{t.settings}</p>
                      <button onClick={() => setSettingsOpen(false)} aria-label="Close settings" className="rounded-lg p-1 text-slate-500 hover:bg-white/10"><X size={16} /></button>
                    </div>
                    <p className="text-xs leading-5 text-slate-400">{t.settingsNote}</p>
                    <div className="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-3 text-xs text-slate-500"><LogOut size={14} />{t.logout}</div>
                  </div>
                )}
              </div>
              <button disabled title={t.settingsNote} aria-label={t.logout} className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-600 opacity-70">
                <LogOut size={18} />
              </button>
              <span className="hidden h-9 w-px bg-white/10 sm:block" />
              <div className="hidden items-center gap-2 sm:flex">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-300/20 bg-violet-400/10 text-sm font-bold text-violet-200">M</span>
                <span className="text-xs text-slate-500">{language === "he" ? "החשבון שלי" : "My account"}</span>
              </div>
            </div>
          </header>

          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-violet-300"><span className="h-1.5 w-1.5 rounded-full bg-violet-400" />{t.workspace}</div>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">{t.library}</h1>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">{t.subtitle}</p>
            </div>
            <Link href={newQuizHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-950/30 transition hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-violet-300">
              <Plus size={18} strokeWidth={2.5} />{t.create}
            </Link>
          </div>

          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3 sm:flex-row sm:items-center sm:p-4">
            <label className="relative min-w-0 flex-1">
              <Search size={17} className={`absolute top-1/2 -translate-y-1/2 text-slate-500 ${rtl ? "right-3" : "left-3"}`} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.search} className={`h-11 w-full rounded-xl border border-white/[0.07] bg-[#090b12]/80 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/40 focus:ring-2 focus:ring-violet-400/10 ${rtl ? "pr-10 pl-4" : "pl-10 pr-4"}`} />
            </label>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <div className="flex rounded-xl border border-white/[0.07] bg-[#090b12]/70 p-1">
                {([
                  ["all", t.all],
                  ["mine", t.mine],
                  ["shared", t.shared],
                ] as const).map(([key, label]) => (
                  <button key={key} onClick={() => setActiveTab(key)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition sm:px-4 ${activeTab === key ? "bg-white/10 text-white shadow-sm" : "text-slate-500 hover:text-slate-200"}`}>
                    {label}
                  </button>
                ))}
              </div>
              <button onClick={() => setView((current) => current === "grid" ? "list" : "grid")} aria-label={view === "grid" ? "Switch to list view" : "Switch to grid view"} className="hidden h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] text-slate-400 transition hover:bg-white/5 sm:flex">
                {view === "grid" ? <ListFilter size={17} /> : <LayoutGrid size={17} />}
              </button>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between px-1">
            <p className="text-xs font-semibold text-slate-500">{visibleQuizzes.length} {t.quizzes.toLocaleLowerCase()}</p>
            <button className="flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-slate-300" disabled><ArrowDownUp size={14} />{t.sort}<ChevronDown size={14} /></button>
          </div>

          {visibleQuizzes.length > 0 ? (
            <div className={view === "grid" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-3"}>
              {visibleQuizzes.map((quiz) => (
                <article key={quiz.id} className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-violet-300/20 hover:bg-white/[0.04]">
                  <div className="mb-4 flex h-32 items-center justify-center rounded-xl border border-white/[0.05] bg-gradient-to-br from-violet-500/10 via-blue-500/5 to-cyan-400/10">
                    <FolderOpen size={34} className="text-violet-200/70" />
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate font-bold text-white">{quiz.title}</h2>
                      <p className="mt-1 text-xs text-slate-500">{quiz.questionCount} {t.questions} · {t.updated} {quiz.updatedAt}</p>
                      {quiz.owner === "shared" && <p className="mt-2 flex items-center gap-1 text-xs text-cyan-300"><Share2 size={13} />{t.sharedBy} {quiz.sharedBy}</p>}
                    </div>
                    <button aria-label={t.more} className="rounded-lg p-2 text-slate-500 hover:bg-white/10 hover:text-white"><MoreHorizontal size={18} /></button>
                  </div>
                  <div className="mt-5 flex gap-2 border-t border-white/[0.06] pt-4">
                    <Link href={`/${language}/editor/${quiz.id}`} className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs font-bold hover:bg-white/[0.08]">{t.edit}</Link>
                    <button disabled className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-violet-500/20 px-3 py-2.5 text-xs font-bold text-violet-200/60">{t.play}</button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[360px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/[0.12] bg-white/[0.015] px-6 py-12 text-center">
              <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-[26px] border border-violet-300/15 bg-gradient-to-br from-violet-500/15 to-cyan-400/10 text-violet-200">
                {search ? <Search size={30} /> : <BookOpen size={32} />}
                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-xl border border-[#090b12] bg-violet-500 text-white"><Plus size={15} /></span>
              </div>
              <h2 className="text-xl font-extrabold text-white">{search ? t.emptySearch : t.emptyTitle}</h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{search ? t.emptySearchText : t.emptyText}</p>
              {!search && <Link href={newQuizHref} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-100"><Plus size={17} />{t.start}</Link>}
              {search && <button onClick={() => setSearch("")} className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"><X size={14} />{language === "he" ? "ניקוי החיפוש" : "Clear search"}</button>}
            </div>
          )}

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200/10 bg-amber-300/[0.035] px-4 py-3">
            <Clock3 size={16} className="mt-0.5 shrink-0 text-amber-200/70" />
            <div>
              <p className="text-xs font-bold text-amber-100/90">{t.buildNotice}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{t.buildText}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
