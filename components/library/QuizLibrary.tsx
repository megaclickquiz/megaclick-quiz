"use client";

import {
  useCallback, useEffect, useId, useMemo, useRef, useState,
} from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Search, Plus, LayoutGrid, List, Settings2, Copy, Trash2,
  Clock3, X, ArrowUpDown, BookOpen, UserRound, RotateCcw, Archive,
  ChevronDown, FolderOpen, LoaderCircle, Trash, ArrowUpRight, Sun, Moon,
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

type Tab = "all" | "mine" | "shared" | "trash";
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
  const [searchRows, setSearchRows] = useState<Quiz[] | null>(null);
  const [searchOffset, setSearchOffset] = useState(0);
  const [hasMoreSearch, setHasMoreSearch] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [quizTitle, setQuizTitle] = useState("");
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(initialError ? t.actionError : "");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [accountEmail, setAccountEmail] = useState("");
  const [counts, setCounts] = useState(initialCounts);
  const dialogRef = useRef<HTMLElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const modalOpenerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("megaclick-library-theme");
      if (savedTheme === "light") setTheme("light");
    } catch {
      // Keep the dark default when browser storage is unavailable.
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      window.localStorage.setItem("megaclick-library-theme", nextTheme);
    } catch {
      // The current session still switches themes when storage is unavailable.
    }
  }

  const all = useMemo(
    () => [...owned, ...shared.filter((item) => !owned.some((own) => own.id === item.id))],
    [owned, shared],
  );
  const source = query.trim()
    ? (searchRows ?? [])
    : tab === "shared" ? shared : tab === "trash" ? trash : tab === "mine" ? owned : all;
  const filtered = useMemo(() => [...source].sort((a, b) => {
    if (sort === "name") return a.title.localeCompare(b.title, language);
    if (sort === "oldest") return Date.parse(a.updated_at) - Date.parse(b.updated_at);
    return Date.parse(b.updated_at) - Date.parse(a.updated_at);
  }), [source, sort, language]);

  const canLoadMore = query.trim()
    ? hasMoreSearch
    : tab === "shared"
      ? hasMoreShared
      : tab === "trash"
        ? hasMoreTrash
        : tab === "mine"
          ? hasMoreOwned
          : hasMoreOwned || hasMoreShared;

  useEffect(() => {
    const term = query.trim();
    if (!term) {
      setSearchRows(null);
      setSearchOffset(0);
      setHasMoreSearch(false);
      setSearchLoading(false);
      return;
    }

    let cancelled = false;
    setSearchRows([]);
    setSearchOffset(0);
    setHasMoreSearch(false);
    setSearchLoading(true);
    setError("");

    const timer = window.setTimeout(async () => {
      try {
        const client = getAuthClient();
        const { data: authData, error: authError } = await client.auth.getUser();
        if (authError || !authData.user) throw new Error("unauthorized");

        const { data, error: searchError } = await client.rpc("search_library_quizzes", {
          p_query: term,
          p_tab: tab,
          p_sort: sort,
          p_limit: PAGE_SIZE + 1,
          p_offset: 0,
        });
        if (searchError) throw searchError;
        const rows = (data ?? []) as Quiz[];
        if (!cancelled) {
          setSearchRows(rows.slice(0, PAGE_SIZE));
          setSearchOffset(Math.min(rows.length, PAGE_SIZE));
          setHasMoreSearch(rows.length > PAGE_SIZE);
        }
      } catch {
        if (!cancelled) {
          setSearchRows([]);
          setHasMoreSearch(false);
          setError(t.actionError);
        }
      } finally {
        if (!cancelled) setSearchLoading(false);
      }
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, tab, sort, t.actionError]);

  const loadMore = useCallback(async () => {
    if (loadingMore || !canLoadMore || setupRequired) return;
    setLoadingMore(true);
    setError("");

    try {
      const client = getAuthClient();
      const { data: authData, error: authError } = await client.auth.getUser();
      if (authError || !authData.user) throw new Error("unauthorized");
      const userId = authData.user.id;

      if (query.trim()) {
        const { data, error: searchError } = await client.rpc("search_library_quizzes", {
          p_query: query.trim(),
          p_tab: tab,
          p_sort: sort,
          p_limit: PAGE_SIZE + 1,
          p_offset: searchOffset,
        });
        if (searchError) throw searchError;
        const rows = (data ?? []) as Quiz[];
        const page = rows.slice(0, PAGE_SIZE);
        setSearchRows((current) => [
          ...(current ?? []),
          ...page.filter((row) => !(current ?? []).some((item) => item.id === row.id)),
        ]);
        setSearchOffset((current) => current + page.length);
        setHasMoreSearch(rows.length > PAGE_SIZE);
        return;
      }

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

        if ((tab === "all" || tab === "mine") && hasMoreOwned) {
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

        if ((tab === "all" || tab === "shared") && hasMoreShared) {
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
    loadingMore, canLoadMore, setupRequired, tab, query, sort, searchOffset,
    hasMoreTrash, hasMoreOwned, hasMoreShared, trash.length, owned.length,
    sharedOffset, t.actionError,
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
    if (modalOpen) return;
    const opener = modalOpenerRef.current;
    if (opener) {
      opener.focus();
      modalOpenerRef.current = null;
    }
  }, [modalOpen]);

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
    modalOpenerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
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
    const deletedAt = new Date().toISOString();
    const { data: updated, error: updateError } = await getAuthClient()
      .from("quizzes")
      .update({ deleted_at: deletedAt })
      .eq("id", quiz.id)
      .select("id")
      .maybeSingle();
    if (updateError || !updated) {
      setError(t.actionError);
      return;
    }
    setOwned((current) => current.filter((item) => item.id !== quiz.id));
    setTrash((current) => [{ ...quiz, deleted_at: deletedAt, updated_at: deletedAt }, ...current]);
    setCounts((current) => ({ ...current, owned: Math.max(0, current.owned - 1), trash: current.trash + 1 }));
    setHasMoreTrash(true);
    setNotice(t.trashSuccess);
  }

  async function restoreQuiz(quiz: Quiz) {
    setError("");
    const { data: restored, error: restoreError } = await getAuthClient()
      .from("quizzes")
      .update({ deleted_at: null })
      .eq("id", quiz.id)
      .select("id")
      .maybeSingle();
    if (restoreError || !restored) {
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
    const { data: deleted, error: deleteError } = await getAuthClient()
      .from("quizzes")
      .delete()
      .eq("id", quiz.id)
      .select("id")
      .maybeSingle();
    if (deleteError || !deleted) {
      setError(t.actionError);
      return;
    }
    setTrash((current) => current.filter((item) => item.id !== quiz.id));
    setCounts((current) => ({ ...current, trash: Math.max(0, current.trash - 1) }));
  }

  const titleId = `${dialogId}-title`;
  const descriptionId = `${dialogId}-description`;

  return (
    <main data-theme={theme} className="relative min-h-screen overflow-hidden bg-[#0b1220] text-[#edf2f8]">
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(79,108,151,0.14),transparent_58%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1480px] px-4 pb-8 pt-5 sm:px-7 lg:px-10">
        <header className="mb-8 flex items-center justify-between border-b border-[#26364a] pb-5">
          <a href={`/${language}`} className="group flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#91a8cf]">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#354a66] bg-[#1a2a40] text-[#a8bddc] transition-colors group-hover:bg-[#223751]">
              <BookOpen size={19} strokeWidth={1.8} />
            </span>
            <span className="text-lg font-semibold tracking-tight text-[#edf2f8]">MegaClick <span className="font-medium text-[#8292a8]">/ Studio</span></span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.themeLight : t.themeDark}
              title={theme === "dark" ? t.themeLight : t.themeDark}
              aria-pressed={theme === "light"}
              className="inline-flex min-h-[43px] items-center gap-2 rounded-xl border border-[#30435a] bg-[#142338] px-3 py-2.5 text-sm font-semibold text-[#b8c6d8] transition-colors hover:border-[#4d6789] hover:bg-[#1b2d45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91a8cf]"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              <span className="hidden sm:inline">{theme === "dark" ? t.themeLight : t.themeDark}</span>
            </button>
            <div className="relative" ref={settingsRef}>
              <button
                type="button"
                aria-expanded={settingsOpen}
                aria-haspopup="dialog"
                onClick={() => setSettingsOpen((value) => !value)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#30435a] bg-[#142338] px-3 py-2.5 text-sm font-semibold text-[#b8c6d8] transition-colors hover:border-[#4d6789] hover:bg-[#1b2d45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91a8cf]"
              >
                <Settings2 size={17} />
                <span className="hidden sm:inline">{t.settings}</span>
                <ChevronDown size={14} className={settingsOpen ? "rotate-180 transition" : "transition"} />
              </button>
              {settingsOpen && (
                <div role="dialog" aria-label={t.settings} className="absolute end-0 top-[calc(100%+12px)] z-30 w-[min(300px,calc(100vw-2rem))] rounded-2xl border border-[#354761] bg-[#17263a] p-4 shadow-xl shadow-black/35">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-[#3b516e] bg-[#20344b] text-[#afc1db]"><Settings2 size={17}/></span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#edf2f8]">{t.settings}</p>
                      <p className="truncate text-xs text-[#9eacc0]">{accountEmail}</p>
                    </div>
                  </div>
                  <p className="mb-4 text-xs leading-5 text-[#a8b7c9]">{t.settingsSoon}</p>
                  <SignOutButton language={language} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#3a4e67] px-3 py-2.5 text-sm font-semibold text-[#d2dce9] transition-colors hover:bg-[#20344b] sm:hidden" />
                </div>
              )}
            </div>
            <SignOutButton language={language} className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.07]" />
          </div>
        </header>

        <section className="relative mb-7 overflow-hidden rounded-[22px] border border-[#2b3d53] bg-[#142136] p-6 shadow-lg shadow-black/10 sm:p-8 lg:p-9">
          <div className="pointer-events-none absolute inset-y-0 end-0 w-1 bg-gradient-to-b from-[#7b8fb8] via-[#657ea8] to-[#4e888b]" />
          <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#9db1cf]">
                <BookOpen size={14} strokeWidth={1.8} /> {t.eyebrow}
              </div>
              <h1 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#f2f5fa] sm:text-4xl lg:text-[2.85rem]">{t.title}</h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#aab8c9] sm:text-base">{t.subtitle}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <div className="flex items-center gap-3 rounded-xl border border-[#34475f] bg-[#1a2b42] px-4 py-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#415b7b] bg-[#243a55] text-[#b8c9e1]">
                  <BookOpen size={19} strokeWidth={1.8}/>
                </span>
                <div><p className="text-xl font-semibold tabular-nums text-[#f0f4fa]">{counts.owned + counts.shared}</p><p className="text-[11px] font-medium text-[#98a8bd]">{t.all}</p></div>
              </div>
              <button
                type="button"
                onClick={openCreateModal}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#7189b3] bg-[#627da8] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#718bb5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c0cee2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#142136]"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10"><Plus size={17}/></span>
                {t.create}
              </button>
            </div>
          </div>
        </section>

        {setupRequired && (
          <div role="alert" className="mb-6 rounded-2xl border border-amber-300/25 bg-[#3a3325] p-5">
            <h2 className="font-bold text-[#e2ce9a]">{t.setupTitle}</h2>
            <p className="mt-1 text-sm leading-6 text-[#c8b98d]">{t.setupBody}</p>
            <a className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-amber-100 underline underline-offset-4" href="https://github.com/megaclickquiz/megaclick-quiz/blob/feature/quiz-library/supabase/library/CREATE_QUIZ_LIBRARY.sql" target="_blank" rel="noreferrer">
              {t.setupTitle} <ArrowUpRight size={14}/>
            </a>
          </div>
        )}

        {(notice || error) && (
          <div className={`mb-5 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm ${error ? "border-rose-300/20 bg-[#3b2630] text-[#e4b6bd]" : "border-emerald-300/20 bg-[#203b36] text-[#b7dacc]"}`}>
            <p role={error ? "alert" : "status"}>{error || notice}</p>
            <button type="button" aria-label="Dismiss" onClick={() => { setError(""); setNotice(""); }} className="rounded-lg p-1 opacity-70 hover:bg-white/10 hover:opacity-100"><X size={15}/></button>
          </div>
        )}

        <section className="rounded-[22px] border border-[#293a50] bg-[#111d2d] p-3 shadow-lg shadow-black/15 sm:p-5">
          <div className="flex flex-col gap-4 border-b border-white/[0.075] pb-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#293a50] bg-[#0c1726] p-1" role="tablist" aria-label={t.title}>
              <button type="button" role="tab" aria-selected={tab === "all"} onClick={() => setTab("all")} className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold transition sm:px-4 ${tab === "all" ? "border border-[#435a78] bg-[#22344b] text-[#f3f6fb]" : "border border-transparent text-[#96a6ba] hover:bg-[#1a293b] hover:text-[#e8eef6]"}`}>
                <FolderOpen size={15}/>{t.all}<span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[11px] tabular-nums">{counts.owned + counts.shared}</span>
              </button>
              <button type="button" role="tab" aria-selected={tab === "mine"} onClick={() => setTab("mine")} className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold transition sm:px-4 ${tab === "mine" ? "border border-[#435a78] bg-[#22344b] text-[#f3f6fb]" : "border border-transparent text-[#96a6ba] hover:bg-[#1a293b] hover:text-[#e8eef6]"}`}>
                <UserRound size={15}/>{t.mine}<span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[11px] tabular-nums">{counts.owned}</span>
              </button>
              <button type="button" role="tab" aria-selected={tab === "shared"} onClick={() => setTab("shared")} className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold transition sm:px-4 ${tab === "shared" ? "border border-[#435a78] bg-[#22344b] text-[#f3f6fb]" : "border border-transparent text-[#96a6ba] hover:bg-[#1a293b] hover:text-[#e8eef6]"}`}>
                <Archive size={15}/>{t.shared}<span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[11px] tabular-nums">{counts.shared}</span>
              </button>
              <button type="button" role="tab" aria-selected={tab === "trash"} onClick={() => setTab("trash")} className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold transition sm:px-4 ${tab === "trash" ? "border border-[#435a78] bg-[#22344b] text-[#f3f6fb]" : "border border-transparent text-[#96a6ba] hover:bg-[#1a293b] hover:text-[#e8eef6]"}`}>
                <Trash size={15}/>{t.trash}<span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[11px] tabular-nums">{counts.trash}</span>
              </button>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label className="relative min-w-0 flex-1 sm:w-64">
                <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 text-[#8495aa]" size={17}/>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t.search}
                  aria-label={t.search}
                  className="w-full rounded-xl border border-[#30435a] bg-[#0c1726] py-3 pe-3 ps-10 text-sm text-[#edf2f8] outline-none transition placeholder:text-[#718198] focus:border-[#8198bc] focus:ring-2 focus:ring-[#7891b8]/[0.12]"
                />
              </label>
              <label className="relative">
                <ArrowUpDown className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-[#8495aa]" size={15}/>
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label={t.nameSort} className="w-full appearance-none rounded-xl border border-[#30435a] bg-[#0c1726] py-3 pe-9 ps-9 text-sm text-[#c3cede] outline-none transition focus:border-[#8198bc] sm:min-w-[170px]">
                  <option value="recent">{t.recent}</option>
                  <option value="oldest">{t.oldest}</option>
                  <option value="name">{t.nameSort}</option>
                </select>
                <ChevronDown className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-[#8495aa]" size={14}/>
              </label>
              <div className="flex items-center rounded-xl border border-[#30435a] bg-[#0c1726] p-1" aria-label={t.cards}>
                <button type="button" aria-label={t.cards} aria-pressed={view === "grid"} onClick={() => setView("grid")} className={`rounded-lg p-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91a8cf] ${view === "grid" ? "bg-[#2a405b] text-white" : "text-[#8fa0b5] hover:text-white"}`}><LayoutGrid size={17}/></button>
                <button type="button" aria-label={t.list} aria-pressed={view === "list"} onClick={() => setView("list")} className={`rounded-lg p-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91a8cf] ${view === "list" ? "bg-[#2a405b] text-white" : "text-[#8fa0b5] hover:text-white"}`}><List size={17}/></button>
              </div>
            </div>
          </div>

          {searchLoading ? (
            <div className="grid min-h-[300px] place-items-center text-sm font-medium text-[#9eacc0]" role="status">
              <span className="inline-flex items-center gap-2"><LoaderCircle size={17} className="animate-spin"/>{t.loading}</span>
            </div>
          ) : filtered.length === 0 ? (
            <div className="grid min-h-[360px] place-items-center px-5 py-12 text-center">
              <div className="max-w-md">
                <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-2xl border border-[#354a64] bg-[#1b2b41] text-[#a8bdd7]">
                  {tab === "trash" ? <Trash size={29} strokeWidth={1.7}/> : query ? <Search size={29} strokeWidth={1.7}/> : <BookOpen size={31} strokeWidth={1.7}/>}
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight">{tab === "trash" ? t.trashEmptyTitle : query ? t.noResults : t.emptyTitle}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">{tab === "trash" ? t.trashEmptyBody : query ? "" : t.emptyBody}</p>
                {tab === "all" && !query && (
                  <button type="button" onClick={openCreateModal} className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#7189b3] bg-[#627da8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#718bb5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8c9e1]">
                    <Plus size={17}/>{t.emptyCreate}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className={view === "grid" ? "grid gap-4 pt-5 sm:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-3 pt-5"}>
              {filtered.map((quiz) => (
                <article
                  key={quiz.id}
                  className={`group relative overflow-hidden rounded-[18px] border border-[#2a3b50] bg-[#152236] p-5 transition-colors duration-150 hover:border-[#506887] hover:bg-[#192a40] ${view === "list" ? "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" : ""}`}
                >

                  <div className="min-w-0 flex-1">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${quiz.status === "published" ? "bg-[#1d3b35] text-[#abd7c8]" : quiz.status === "archived" ? "bg-[#293748] text-[#bdc9d8]" : "bg-[#403824] text-[#e1cc91]"}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${quiz.status === "published" ? "bg-[#83bfa9]" : quiz.status === "archived" ? "bg-[#91a1b5]" : "bg-[#d6b96e]"}`}/>
                        {quiz.status === "published" ? t.published : quiz.status === "archived" ? t.archived : t.draft}
                      </span>
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${quiz.shared_permission ? "bg-[#203944] text-[#9dc6c4]" : "bg-[#223147] text-[#a9b7c9]"}`}>{quiz.shared_permission ? t.sharedBadge : t.owner}</span>
                    </div>
                    <h3 className="truncate text-lg font-semibold tracking-tight text-[#edf2f8]">{quiz.title}</h3>
                    <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-[#a5b4c6]">{quiz.description || "—"}</p>
                    <div className="mt-5 flex items-center gap-2 text-xs text-[#8394aa]">
                      <Clock3 size={13}/>
                      <span>{t.updated} · {new Date(quiz.updated_at).toLocaleDateString(language)}</span>
                    </div>
                  </div>

                  <div className={`mt-5 flex flex-wrap items-center gap-2 border-t border-[#2a3b50] pt-4 sm:mt-4 sm:border-0 sm:pt-0 ${view === "list" ? "sm:justify-end" : ""}`}>
                    {tab === "trash" ? (
                      <>
                        <button type="button" onClick={() => void restoreQuiz(quiz)} className="inline-flex items-center gap-2 rounded-xl border border-[#416b61] bg-[#203b36] px-3.5 py-2.5 text-xs font-semibold text-[#b7dacc] transition-colors hover:bg-[#294a42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"><RotateCcw size={14}/>{t.restore}</button>
                        <button type="button" title={t.deleteForever} onClick={() => void deleteForever(quiz)} className="rounded-xl p-2.5 text-slate-500 transition hover:bg-rose-400/10 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"><Trash2 size={16}/></button>
                      </>
                    ) : (
                      <>
                        <button type="button" onClick={() => void duplicateQuiz(quiz)} className="inline-flex items-center gap-2 rounded-xl border border-[#3a4e67] bg-[#1b2c42] px-3.5 py-2.5 text-xs font-semibold text-[#c3cede] transition-colors hover:border-[#617a9d] hover:bg-[#233851] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91a8cf]"><Copy size={14}/>{t.duplicate}</button>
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

        <footer className="flex flex-col items-center justify-between gap-2 px-2 py-7 text-xs text-[#75869c] sm:flex-row">
          <span>© {new Date().getFullYear()} MegaClick Quiz</span>
          <span className="inline-flex items-center gap-1.5 text-[#8198bc]"><BookOpen size={12}/> Creator Studio</span>
        </footer>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#070d17]/80 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) setModalOpen(false); }}
        >
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className="relative my-auto w-full max-w-[620px] overflow-hidden rounded-[24px] border border-[#354761] bg-[#111e30] shadow-[0_28px_90px_rgba(0,0,0,0.55)]"
          >
            <div className="relative border-b border-[#2d4057] bg-[#17263a] px-6 pb-6 pt-7 sm:px-8 sm:pb-7 sm:pt-8">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7c91bd] via-[#6f88b1] to-[#548c8d]" />
              <div className="relative flex items-start justify-between gap-4">
                <div className="max-w-[470px]">
                  <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-[#a9bbd4]">
                    <BookOpen size={14} strokeWidth={1.8}/>{t.modalEyebrow}
                  </div>
                  <h2 id={titleId} className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#f2f5fa] sm:text-[1.8rem]">{t.modalTitle}</h2>
                  <p id={descriptionId} className="mt-2 max-w-md text-sm leading-6 text-[#aab9cb]">{t.modalBody}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  disabled={busy}
                  aria-label={t.back}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#405671] bg-[#20334a] text-[#b8c7da] transition-colors hover:bg-[#2b4059] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8c9e1] disabled:opacity-50"
                ><X size={18}/></button>
              </div>
            </div>

            <form onSubmit={createQuiz} className="p-6 sm:p-8">
              <div className="mb-5">
                <label htmlFor={`${dialogId}-quiz-name`} className="mb-2.5 flex items-center justify-between text-sm font-semibold text-[#e6edf5]">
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
                  className="w-full rounded-2xl border border-[#35485f] bg-[#0d1828] px-4 py-4 text-base font-semibold text-white outline-none transition placeholder:font-normal placeholder:text-slate-600 hover:border-[#536b89] focus:border-[#8198bc] focus:ring-4 focus:ring-[#7891b8]/[0.12]"
                />
              </div>
              <div className="mb-6">
                <label htmlFor={`${dialogId}-quiz-description`} className="mb-2.5 block text-sm font-semibold text-[#e6edf5]">{t.description}</label>
                <textarea
                  id={`${dialogId}-quiz-description`}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={1000}
                  rows={3}
                  placeholder={t.descriptionPlaceholder}
                  className="w-full resize-none rounded-2xl border border-[#35485f] bg-[#0d1828] px-4 py-4 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 hover:border-[#536b89] focus:border-[#789fa3] focus:ring-4 focus:ring-[#548c8d]/[0.12]"
                />
              </div>
              {error && <p role="alert" className="mb-4 rounded-xl border border-rose-300/20 bg-[#3b2630] px-3 py-2.5 text-sm text-[#e4b6bd]">{error}</p>}
              <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  disabled={busy}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-[#9eacc0] transition-colors hover:bg-[#1e3046] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91a8cf] disabled:opacity-50"
                >{t.back}</button>
                <button
                  type="submit"
                  disabled={!quizTitle.trim() || busy}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#7189b3] bg-[#627da8] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#718bb5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7e1ef] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111e30] disabled:cursor-not-allowed disabled:opacity-50"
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
