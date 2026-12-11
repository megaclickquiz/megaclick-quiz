"use client";

import {
  useCallback, useEffect, useId, useMemo, useRef, useState,
} from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Search, Plus, LayoutGrid, List, Settings2, Copy, Trash2,
  Clock3, Sparkles, X, ArrowUpDown, BookOpen, RotateCcw, Archive,
  ChevronDown, WandSparkles, FolderOpen, LoaderCircle, PartyPopper, Trash, ArrowUpRight,
} from "lucide-react";
import SignOutButton from "@/components/SignOutButton";
import { getAuthClient } from "@/lib/supabase/auth-client";
import { getLibraryLabels } from "@/lib/library/translations";

const PAGE_SIZE = 24;
const QUIZ_FIELDS = "id,title,description,status,created_at,updated_at,owner_id,deleted_at";

type Quiz = {
  id: string;
  title: string;
  description: string;
  status: "draft" | "published" | "archived";
  created_at: string;
  updated_at: string;
  owner_id: string;
  deleted_at?: string | null;
  shared_permission?: "viewer" | "editor";
};

type Tab = "all" | "shared" | "trash";
type View = "grid" | "list";

export default function QuizLibrary({
  language,
  initialOwned,
  initialShared,
  initialTrash,
  initialHasMore,
  initialSharedOffset,
  setupRequired,
  initialError,
  initialCounts,
}: {
  language: string;
  initialOwned: Quiz[];
  initialShared: Quiz[];
  initialTrash: Quiz[];
  initialHasMore: { owned: boolean; shared: boolean; trash: boolean };
  initialSharedOffset: number;
  setupRequired: boolean;
  initialError: boolean;
  initialCounts: { owned: number; shared: number; trash: number };
}) {
  const t = getLibraryLabels(language);
  const router = useRouter();
  const dialogId = useId();
  const [owned, setOwned] = useState(initialOwned);
  const [shared, setShared] = useState(initialShared);
  const [trash, setTrash] = useState(initialTrash);
  const [hasMoreOwned, setHasMoreOwned] = useState(initialHasMore.owned);
  const [hasMoreShared, setHasMoreShared] = useState(initialHasMore.shared);
  const [hasMoreTrash, setHasMoreTrash] = useState(initialHasMore.trash);
  const [sharedOffset, setSharedOffset] = useState(initialSharedOffset);
  const [tab, setTab] = useState<Tab>("all");
  const [view, setView] = useState<View>("grid");
  const [sort, setSort] = useState("recent");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [quizTitle, setQuizTitle] = useState("");
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(initialError ? t.actionError : "");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [accountEmail, setAccountEmail] = useState("");
  const [counts, setCounts] = useState(initialCounts);
  const dialogRef = useRef<HTMLElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  const all = useMemo(
    () => [...owned, ...shared.filter((item) => !owned.some((own) => own.id === item.id))],
    [owned, shared],
  );
  const source = tab === "shared" ? shared : tab === "trash" ? trash : all;
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase(language);
    const rows = source.filter((item) =>
      `${item.title} ${item.description}`.toLocaleLowerCase(language).includes(needle)
    );
    return [...rows].sort((a, b) => {
      if (sort === "name") return a.title.localeCompare(b.title, language);
      if (sort === "oldest") return Date.parse(a.updated_at) - Date.parse(b.updated_at);
      return Date.parse(b.updated_at) - Date.parse(a.updated_at);
    });
  }, [source, query, sort, language]);

  const canLoadMore = tab === "shared"
    ? hasMoreShared
    : tab === "trash"
      ? hasMoreTrash
      : hasMoreOwned || hasMoreShared;

  const loadMore = useCallback(async () => {
    if (loadingMore || !canLoadMore || setupRequired) return;
    setLoadingMore(true);
    setError("");

    try {
      const client = getAuthClient();
      const { data: authData, error: authError } = await client.auth.getUser();
      if (authError || !authData.user) throw new Error("unauthorized");
      const userId = authData.user.id;

      if (tab === "trash") {
        if (!hasMoreTrash) return;
        const { data, error: fetchError } = await client
          .from("quizzes")
          .select(QUIZ_FIELDS)
          .eq("owner_id", userId)
          .not("deleted_at", "is", null)
          .order("deleted_at", { ascending: false })
          .order("id", { ascending: false })
          .range(trash.length, trash.length + PAGE_SIZE - 1);
        if (fetchError) throw fetchError;
        const rows = (data ?? []) as Quiz[];
        setTrash((current) => [...current, ...rows.filter((row) => !current.some((item) => item.id === row.id))]);
        setHasMoreTrash(rows.length === PAGE_SIZE);
      } else {
        const requests: Promise<void>[] = [];

        if (tab === "all" && hasMoreOwned) {
          requests.push((async () => {
            const { data, error: fetchError } = await client
              .from("quizzes")
              .select(QUIZ_FIELDS)
              .eq("owner_id", userId)
              .is("deleted_at", null)
              .order("updated_at", { ascending: false })
              .order("id", { ascending: false })
              .range(owned.length, owned.length + PAGE_SIZE - 1);
            if (fetchError) throw fetchError;
            const rows = (data ?? []) as Quiz[];
            setOwned((current) => [...current, ...rows.filter((row) => !current.some((item) => item.id === row.id))]);
            setHasMoreOwned(rows.length === PAGE_SIZE);
          })());
        }

        if (hasMoreShared) {
          requests.push((async () => {
            const { data: shareRows, error: sharesError } = await client
              .from("quiz_shares")
              .select("quiz_id,permission,created_at,id")
              .eq("shared_with", userId)
              .order("created_at", { ascending: false })
              .order("id", { ascending: false })
              .range(sharedOffset, sharedOffset + PAGE_SIZE - 1);
            if (sharesError) throw sharesError;
            const rows = shareRows ?? [];
            setSharedOffset((current) => current + rows.length);
            setHasMoreShared(rows.length === PAGE_SIZE);
            if (!rows.length) return;

            const { data: quizzes, error: quizzesError } = await client
              .from("quizzes")
              .select(QUIZ_FIELDS)
              .in("id", rows.map((row) => row.quiz_id))
              .is("deleted_at", null);
            if (quizzesError) throw quizzesError;
            const permissions = new Map(rows.map((row) => [row.quiz_id, row.permission]));
            const mapped = ((quizzes ?? []) as Quiz[]).map((quiz) => ({
              ...quiz,
              shared_permission: permissions.get(quiz.id) as "viewer" | "editor" | undefined,
            }));
            setShared((current) => [...current, ...mapped.filter((row) => !current.some((item) => item.id === row.id))]);
          })());
        }

        await Promise.all(requests);
      }
    } catch {
      setError(t.actionError);
    } finally {
      setLoadingMore(false);
    }
  }, [
    loadingMore, canLoadMore, setupRequired, tab, hasMoreTrash, hasMoreOwned,
    hasMoreShared, trash.length, owned.length, sharedOffset, t.actionError,
  ]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !canLoadMore || setupRequired) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) void loadMore();
      },
      { rootMargin: "360px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [canLoadMore, loadMore, setupRequired]);

  useEffect(() => {
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => titleInputRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy) setModalOpen(false);
      if (event.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusable = Array.from(root.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [href], select:not([disabled])'
      ));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [modalOpen, busy]);

  useEffect(() => {
    if (!settingsOpen) return;
    const client = getAuthClient();
    void client.auth.getUser().then(({ data }) => setAccountEmail(data.user?.email ?? ""));
    const onPointerDown = (event: PointerEvent) => {
      if (!settingsRef.current?.contains(event.target as Node)) setSettingsOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [settingsOpen]);

  function openCreateModal() {
    setError("");
    setNotice("");
    setQuizTitle("");
    setDescription("");
    setModalOpen(true);
  }

  async function createQuiz(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = quizTitle.trim();
    const cleanDescription = description.trim();
    if (!cleanTitle || cleanTitle.length > 120 || cleanDescription.length > 1000 || busy) return;

    setBusy(true);
    setError("");
    try {
      const client = getAuthClient();
      const { data: authData, error: authError } = await client.auth.getUser();
      if (authError || !authData.user) throw new Error("unauthorized");
      const { data, error: insertError } = await client
        .from("quizzes")
        .insert({
          owner_id: authData.user.id,
          title: cleanTitle,
          description: cleanDescription,
          status: "draft",
          content: {},
        })
        .select(QUIZ_FIELDS)
        .single();
      if (insertError || !data) throw insertError ?? new Error("create_failed");
      setOwned((current) => [data as Quiz, ...current]);
      setCounts((current) => ({ ...current, owned: current.owned + 1 }));
      setHasMoreOwned(true);
      setModalOpen(false);
      setQuizTitle("");
      setDescription("");
      setNotice(t.createSuccess);
      router.refresh();
    } catch {
      setError(t.actionError);
    } finally {
      setBusy(false);
    }
  }

  async function duplicateQuiz(quiz: Quiz) {
    setError("");
    try {
      const client = getAuthClient();
      const { data: authData, error: authError } = await client.auth.getUser();
      if (authError || !authData.user) throw new Error("unauthorized");
      const { data: sourceQuiz, error: sourceError } = await client
        .from("quizzes")
        .select("title,description,content")
        .eq("id", quiz.id)
        .single();
      if (sourceError || !sourceQuiz) throw sourceError ?? new Error("source_missing");
      const { data, error: copyError } = await client
        .from("quizzes")
        .insert({
          owner_id: authData.user.id,
          title: `${sourceQuiz.title} ${t.copySuffix}`.slice(0, 120),
          description: sourceQuiz.description,
          content: sourceQuiz.content ?? {},
          status: "draft",
        })
        .select(QUIZ_FIELDS)
        .single();
      if (copyError || !data) throw copyError ?? new Error("copy_failed");
      setOwned((current) => [data as Quiz, ...current]);
      setCounts((current) => ({ ...current, owned: current.owned + 1 }));
      setNotice(t.createSuccess);
    } catch {
      setError(t.actionError);
    }
  }

  async function moveToTrash(quiz: Quiz) {
    if (quiz.shared_permission) return;
    setError("");
    const { error: updateError } = await getAuthClient()
      .from("quizzes")
      .update({ deleted_at: new Date().toISOString() })
      .eq("id", quiz.id);
    if (updateError) {
      setError(t.actionError);
      return;
    }
    setOwned((current) => current.filter((item) => item.id !== quiz.id));
    setTrash((current) => [{ ...quiz, deleted_at: new Date().toISOString() }, ...current]);
    setCounts((current) => ({ ...current, owned: Math.max(0, current.owned - 1), trash: current.trash + 1 }));
    setHasMoreTrash(true);
    setNotice(t.trashSuccess);
  }

  async function restoreQuiz(quiz: Quiz) {
    setError("");
    const { error: restoreError } = await getAuthClient()
      .from("quizzes")
      .update({ deleted_at: null })
      .eq("id", quiz.id);
    if (restoreError) {
      setError(t.actionError);
      return;
    }
    setTrash((current) => current.filter((item) => item.id !== quiz.id));
    setOwned((current) => [{ ...quiz, deleted_at: null, updated_at: new Date().toISOString() }, ...current]);
    setCounts((current) => ({ ...current, owned: current.owned + 1, trash: Math.max(0, current.trash - 1) }));
    setNotice(t.restoreSuccess);
  }

  async function deleteForever(quiz: Quiz) {
    if (!window.confirm(t.confirmDelete)) return;
    setError("");
    const { error: deleteError } = await getAuthClient()
      .from("quizzes")
      .delete()
      .eq("id", quiz.id);
    if (deleteError) {
      setError(t.actionError);
      return;
    }
    setTrash((current) => current.filter((item) => item.id !== quiz.id));
    setCounts((current) => ({ ...current, trash: Math.max(0, current.trash - 1) }));
  }

  const titleId = `${dialogId}-title`;
  const descriptionId = `${dialogId}-description`;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b18] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-48 end-[-10rem] h-[38rem] w-[38rem] rounded-full bg-violet-600/[0.16] blur-[145px]" />
        <div className="absolute top-[38%] start-[-14rem] h-[34rem] w-[34rem] rounded-full bg-cyan-500/[0.10] blur-[140px]" />
        <div className="absolute bottom-[-18rem] end-[20%] h-[34rem] w-[34rem] rounded-full bg-rose-500/[0.08] blur-[145px]" />
      </div>

      <div className="relative mx-auto max-w-[1480px] px-4 pb-8 pt-5 sm:px-7 lg:px-10">
        <header className="mb-10 flex items-center justify-between border-b border-white/[0.09] pb-5">
          <a href={`/${language}`} className="group flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-violet-300">
            <span className="grid h-11 w-11 place-items-center rounded-[15px] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-lg shadow-violet-950/50 transition group-hover:rotate-3">
              <Sparkles size={21} strokeWidth={2.5} />
            </span>
            <span className="text-lg font-black tracking-tight">MegaClick <span className="font-medium text-white/35">/ Studio</span></span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative" ref={settingsRef}>
              <button
                type="button"
                aria-expanded={settingsOpen}
                aria-haspopup="dialog"
                onClick={() => setSettingsOpen((value) => !value)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                <Settings2 size={17} />
                <span className="hidden sm:inline">{t.settings}</span>
                <ChevronDown size={14} className={settingsOpen ? "rotate-180 transition" : "transition"} />
              </button>
              {settingsOpen && (
                <div role="dialog" aria-label={t.settings} className="absolute end-0 top-[calc(100%+12px)] z-30 w-[min(300px,calc(100vw-2rem))] rounded-2xl border border-white/10 bg-[#151a2c] p-4 shadow-2xl shadow-black/50">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500/25 to-cyan-400/20 text-violet-200"><Settings2 size={17}/></span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white">{t.settings}</p>
                      <p className="truncate text-xs text-slate-400">{accountEmail}</p>
                    </div>
                  </div>
                  <p className="mb-4 text-xs leading-5 text-slate-400">{t.settingsSoon}</p>
                  <SignOutButton language={language} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/5" />
                </div>
              )}
            </div>
            <SignOutButton language={language} className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.07]" />
          </div>
        </header>

        <section className="relative mb-8 overflow-hidden rounded-[30px] border border-white/[0.09] bg-gradient-to-br from-[#171a35] via-[#11182a] to-[#10252e] p-6 shadow-2xl shadow-black/20 sm:p-9 lg:p-10">
          <div className="pointer-events-none absolute -end-8 -top-24 h-72 w-72 rounded-full border-[38px] border-fuchsia-400/[0.08]" />
          <div className="pointer-events-none absolute end-[18%] bottom-[-8rem] h-64 w-64 rounded-full bg-cyan-400/[0.10] blur-3xl" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[0.09] px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.16em] text-violet-100">
                <WandSparkles size={13} /> {t.eyebrow.toUpperCase()}
              </div>
              <h1 className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.35rem]">{t.title}</h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">{t.subtitle}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 backdrop-blur">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-400 text-[#3c1a0b] shadow-lg shadow-orange-950/25"><PartyPopper size={20}/></span>
                <div><p className="text-xl font-black tabular-nums">{counts.owned + counts.shared}</p><p className="text-[11px] font-medium text-slate-400">{t.all}</p></div>
              </div>
              <button
                type="button"
                onClick={openCreateModal}
                className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-400 px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-fuchsia-950/35 transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171a35]"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/15 transition group-hover:rotate-90"><Plus size={18}/></span>
                {t.create}
              </button>
            </div>
          </div>
        </section>

        {setupRequired && (
          <div role="alert" className="mb-6 rounded-2xl border border-amber-300/25 bg-amber-300/[0.08] p-5">
            <h2 className="font-bold text-amber-100">{t.setupTitle}</h2>
            <p className="mt-1 text-sm leading-6 text-amber-100/70">{t.setupBody}</p>
            <a className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-amber-100 underline underline-offset-4" href="https://github.com/megaclickquiz/megaclick-quiz/blob/feature/quiz-library/supabase/library/CREATE_QUIZ_LIBRARY.sql" target="_blank" rel="noreferrer">
              Open SQL setup <ArrowUpRight size={14}/>
            </a>
          </div>
        )}

        {(notice || error) && (
          <div className={`mb-5 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm ${error ? "border-rose-300/20 bg-rose-400/[0.08] text-rose-100" : "border-emerald-300/20 bg-emerald-400/[0.08] text-emerald-100"}`}>
            <p role={error ? "alert" : "status"}>{error || notice}</p>
            <button type="button" aria-label="Dismiss" onClick={() => { setError(""); setNotice(""); }} className="rounded-lg p-1 opacity-70 hover:bg-white/10 hover:opacity-100"><X size={15}/></button>
          </div>
        )}

        <section className="rounded-[28px] border border-white/[0.085] bg-[#101525]/85 p-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-5">
          <div className="flex flex-col gap-4 border-b border-white/[0.075] pb-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-1.5 rounded-2xl bg-black/25 p-1.5" role="tablist" aria-label={t.title}>
              <button type="button" role="tab" aria-selected={tab === "all"} onClick={() => setTab("all")} className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold transition sm:px-4 ${tab === "all" ? "bg-gradient-to-r from-violet-500/25 to-fuchsia-500/15 text-white shadow-inner shadow-white/[0.04]" : "text-slate-400 hover:text-white"}`}>
                <FolderOpen size={15}/>{t.all}<span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[11px] tabular-nums">{counts.owned + counts.shared}</span>
              </button>
              <button type="button" role="tab" aria-selected={tab === "shared"} onClick={() => setTab("shared")} className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold transition sm:px-4 ${tab === "shared" ? "bg-gradient-to-r from-cyan-400/20 to-blue-500/15 text-white shadow-inner shadow-white/[0.04]" : "text-slate-400 hover:text-white"}`}>
                <Archive size={15}/>{t.shared}<span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[11px] tabular-nums">{counts.shared}</span>
              </button>
              <button type="button" role="tab" aria-selected={tab === "trash"} onClick={() => setTab("trash")} className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold transition sm:px-4 ${tab === "trash" ? "bg-gradient-to-r from-rose-400/20 to-orange-400/15 text-white shadow-inner shadow-white/[0.04]" : "text-slate-400 hover:text-white"}`}>
                <Trash size={15}/>{t.trash}<span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[11px] tabular-nums">{counts.trash}</span>
              </button>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label className="relative min-w-0 flex-1 sm:w-64">
                <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17}/>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t.search}
                  aria-label={t.search}
                  className="w-full rounded-xl border border-white/10 bg-black/25 py-3 pe-3 ps-10 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-300/60 focus:ring-2 focus:ring-violet-400/10"
                />
              </label>
              <label className="relative">
                <ArrowUpDown className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-500" size={15}/>
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label={t.nameSort} className="w-full appearance-none rounded-xl border border-white/10 bg-[#101525] py-3 pe-9 ps-9 text-sm text-slate-300 outline-none transition focus:border-violet-300/60 sm:min-w-[170px]">
                  <option value="recent">{t.recent}</option>
                  <option value="oldest">{t.oldest}</option>
                  <option value="name">{t.nameSort}</option>
                </select>
                <ChevronDown className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-slate-500" size={14}/>
              </label>
              <div className="flex items-center rounded-xl border border-white/10 bg-black/25 p-1" aria-label={t.cards}>
                <button type="button" aria-label={t.cards} aria-pressed={view === "grid"} onClick={() => setView("grid")} className={`rounded-lg p-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${view === "grid" ? "bg-white/[0.12] text-white shadow" : "text-slate-500 hover:text-white"}`}><LayoutGrid size={17}/></button>
                <button type="button" aria-label={t.list} aria-pressed={view === "list"} onClick={() => setView("list")} className={`rounded-lg p-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${view === "list" ? "bg-white/[0.12] text-white shadow" : "text-slate-500 hover:text-white"}`}><List size={17}/></button>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="grid min-h-[360px] place-items-center px-5 py-12 text-center">
              <div className="max-w-md">
                <div className="relative mx-auto mb-6 grid h-24 w-24 place-items-center rounded-[30px] border border-white/10 bg-gradient-to-br from-violet-500/20 via-fuchsia-400/10 to-cyan-300/15 text-violet-100 shadow-xl shadow-violet-950/20">
                  <div className="absolute -end-2 -top-2 h-5 w-5 rounded-full border-4 border-[#101525] bg-amber-300"/>
                  <div className="absolute -bottom-1 -start-2 h-4 w-4 rounded-full border-[3px] border-[#101525] bg-cyan-300"/>
                  {tab === "trash" ? <Trash size={35}/> : query ? <Search size={35}/> : <Sparkles size={38}/>}
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight">{tab === "trash" ? t.trashEmptyTitle : query ? t.noResults : t.emptyTitle}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">{tab === "trash" ? t.trashEmptyBody : query ? "" : t.emptyBody}</p>
                {tab === "all" && !query && (
                  <button type="button" onClick={openCreateModal} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-400 px-5 py-3 text-sm font-extrabold shadow-lg shadow-fuchsia-950/25 transition hover:-translate-y-0.5 hover:brightness-110">
                    <Plus size={17}/>{t.emptyCreate}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className={view === "grid" ? "grid gap-4 pt-5 sm:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-3 pt-5"}>
              {filtered.map((quiz, index) => (
                <article
                  key={quiz.id}
                  className={`group relative overflow-hidden rounded-[22px] border border-white/[0.085] bg-gradient-to-br from-[#171d30] to-[#111725] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-violet-300/25 hover:shadow-xl hover:shadow-violet-950/15 ${view === "list" ? "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" : ""}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-[2px] ${index % 3 === 0 ? "bg-gradient-to-r from-violet-400 via-fuchsia-400 to-rose-300" : index % 3 === 1 ? "bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400" : "bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400"} opacity-70`} />
                  <div className="min-w-0 flex-1">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${quiz.status === "published" ? "bg-emerald-400/10 text-emerald-300" : quiz.status === "archived" ? "bg-slate-400/10 text-slate-300" : "bg-amber-300/10 text-amber-200"}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${quiz.status === "published" ? "bg-emerald-300" : quiz.status === "archived" ? "bg-slate-400" : "bg-amber-300"}`}/>
                        {quiz.status === "published" ? t.published : quiz.status === "archived" ? t.archived : t.draft}
                      </span>
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${quiz.shared_permission ? "bg-cyan-300/10 text-cyan-200" : "bg-white/[0.06] text-slate-400"}`}>{quiz.shared_permission ? t.sharedBadge : t.owner}</span>
                    </div>
                    <h3 className="truncate text-lg font-extrabold tracking-tight text-white">{quiz.title}</h3>
                    <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-400">{quiz.description || "—"}</p>
                    <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                      <Clock3 size={13}/>
                      <span>{t.updated} · {new Date(quiz.updated_at).toLocaleDateString(language)}</span>
                    </div>
                  </div>

                  <div className={`mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4 sm:mt-4 sm:border-0 sm:pt-0 ${view === "list" ? "sm:justify-end" : ""}`}>
                    {tab === "trash" ? (
                      <>
                        <button type="button" onClick={() => void restoreQuiz(quiz)} className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.08] px-3.5 py-2.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-300/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"><RotateCcw size={14}/>{t.restore}</button>
                        <button type="button" title={t.deleteForever} onClick={() => void deleteForever(quiz)} className="rounded-xl p-2.5 text-slate-500 transition hover:bg-rose-400/10 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"><Trash2 size={16}/></button>
                      </>
                    ) : (
                      <>
                        <button type="button" onClick={() => void duplicateQuiz(quiz)} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3.5 py-2.5 text-xs font-bold text-slate-200 transition hover:border-violet-300/25 hover:bg-violet-400/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"><Copy size={14}/>{t.duplicate}</button>
                        {!quiz.shared_permission && <button type="button" title={t.moveTrash} onClick={() => void moveToTrash(quiz)} className="rounded-xl p-2.5 text-slate-500 transition hover:bg-rose-400/10 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"><Trash2 size={16}/></button>}
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          <div ref={sentinelRef} className="flex min-h-12 items-center justify-center pt-4" aria-live="polite">
            {loadingMore ? (
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400"><LoaderCircle size={15} className="animate-spin"/>{t.loading}</span>
            ) : canLoadMore && filtered.length > 0 ? (
              <button type="button" onClick={() => void loadMore()} className="rounded-xl border border-white/10 px-4 py-2 text-xs font-bold text-slate-400 transition hover:bg-white/5 hover:text-white">{t.loadMore}</button>
            ) : null}
          </div>
        </section>

        <footer className="flex flex-col items-center justify-between gap-2 px-2 py-7 text-xs text-slate-600 sm:flex-row">
          <span>© {new Date().getFullYear()} MegaClick Quiz</span>
          <span className="inline-flex items-center gap-1.5">Made for creators <Sparkles size={12} className="text-fuchsia-300"/></span>
        </footer>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#030510]/80 p-3 backdrop-blur-md sm:p-6"
          onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) setModalOpen(false); }}
        >
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className="relative my-auto w-full max-w-[650px] overflow-hidden rounded-[30px] border border-white/[0.13] bg-[#11172a] shadow-[0_35px_120px_rgba(0,0,0,0.65)]"
          >
            <div className="relative overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-violet-600/35 via-fuchsia-500/20 to-cyan-400/20 px-6 pb-7 pt-6 sm:px-8 sm:pb-8 sm:pt-7">
              <div className="pointer-events-none absolute -end-12 -top-24 h-64 w-64 rounded-full border-[34px] border-white/[0.055]"/>
              <div className="pointer-events-none absolute bottom-[-5rem] start-[35%] h-48 w-48 rounded-full bg-rose-400/[0.16] blur-3xl"/>
              <div className="relative flex items-start justify-between gap-4">
                <div className="max-w-[470px]">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.09] px-3 py-1.5 text-[10px] font-extrabold tracking-[0.17em] text-white/90">
                    <Sparkles size={12}/>{t.modalEyebrow.toUpperCase()}
                  </div>
                  <h2 id={titleId} className="text-2xl font-black leading-tight tracking-tight text-white sm:text-[2rem]">{t.modalTitle}</h2>
                  <p id={descriptionId} className="mt-2 max-w-md text-sm leading-6 text-slate-200/80">{t.modalBody}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  disabled={busy}
                  aria-label={t.back}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/[0.08] text-white/80 transition hover:rotate-90 hover:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50"
                ><X size={18}/></button>
              </div>
              <div className="relative mt-6 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-amber-300 via-orange-400 to-rose-400 text-[#3b1c12] shadow-xl shadow-orange-950/20"><WandSparkles size={23}/></div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-blue-500 text-[#10213a] shadow-xl shadow-cyan-950/20"><BookOpen size={22}/></div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-400 to-violet-500 text-white shadow-xl shadow-violet-950/20"><PartyPopper size={22}/></div>
                <span className="ms-1 text-xs font-semibold text-white/65">{t.modalEyebrow}</span>
              </div>
            </div>

            <form onSubmit={createQuiz} className="p-6 sm:p-8">
              <div className="mb-5">
                <label htmlFor={`${dialogId}-quiz-name`} className="mb-2.5 flex items-center justify-between text-sm font-bold text-white">
                  <span>{t.name}</span><span className="text-[11px] font-medium text-slate-500">{quizTitle.length} / 120</span>
                </label>
                <input
                  ref={titleInputRef}
                  id={`${dialogId}-quiz-name`}
                  value={quizTitle}
                  onChange={(event) => setQuizTitle(event.target.value)}
                  maxLength={120}
                  required
                  autoComplete="off"
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-2xl border border-white/[0.12] bg-[#080e1c] px-4 py-4 text-base font-semibold text-white outline-none transition placeholder:font-normal placeholder:text-slate-600 hover:border-white/20 focus:border-violet-300/70 focus:ring-4 focus:ring-violet-400/[0.10]"
                />
              </div>
              <div className="mb-6">
                <label htmlFor={`${dialogId}-quiz-description`} className="mb-2.5 block text-sm font-bold text-white">{t.description}</label>
                <textarea
                  id={`${dialogId}-quiz-description`}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={1000}
                  rows={3}
                  placeholder={t.descriptionPlaceholder}
                  className="w-full resize-none rounded-2xl border border-white/[0.12] bg-[#080e1c] px-4 py-4 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/[0.08]"
                />
              </div>
              {error && <p role="alert" className="mb-4 rounded-xl border border-rose-300/20 bg-rose-400/[0.08] px-3 py-2.5 text-sm text-rose-200">{error}</p>}
              <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  disabled={busy}
                  className="rounded-xl px-4 py-3 text-sm font-bold text-slate-400 transition hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 disabled:opacity-50"
                >{t.back}</button>
                <button
                  type="submit"
                  disabled={!quizTitle.trim() || busy}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-400 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-fuchsia-950/30 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#11172a] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {busy ? <LoaderCircle size={17} className="animate-spin"/> : <Plus size={18}/>}
                  {busy ? t.saving : t.createNow}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
