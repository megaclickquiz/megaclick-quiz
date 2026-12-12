"use client";

import {
  useCallback, useEffect, useId, useMemo, useRef, useState,
} from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Search, Plus, LayoutGrid, List, Settings2, Copy, Trash2,
  Clock3, X, ArrowUpDown, BookOpen, UserRound, RotateCcw, Archive,
  ChevronDown, FolderOpen, LoaderCircle, Trash, ArrowUpRight, Sun, Moon, Sparkles, Share2, Mail, Users,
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

type ShareRecipient = {
  id: string;
  shared_with: string;
  email: string;
  permission: "viewer" | "editor";
  created_at: string;
};

type Tab = "all" | "mine" | "shared" | "trash";
type View = "grid" | "list";


function QuizArtwork({ variant = 0, hero = false }: { variant?: number; hero?: boolean }) {
  const id = useId().replace(/:/g, "");
  const palettes = [
    { top: "#7c83ff", left: "#2bc6d1", right: "#b17cff", glow: "#67dce8", tile: "#152f50" },
    { top: "#a17aff", left: "#57c9e5", right: "#e68acb", glow: "#b58aff", tile: "#302047" },
    { top: "#6e9dff", left: "#50d8c2", right: "#c17bef", glow: "#66d9d4", tile: "#183b4a" },
  ];
  const colors = palettes[Math.abs(variant) % palettes.length];

  return (
    <div className={"mc-artwork" + (hero ? " mc-artwork-hero" : "")} aria-hidden="true">
      <svg viewBox="0 0 520 340" role="presentation" focusable="false">
        <defs>
          <linearGradient id={id + "-top"} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colors.top} stopOpacity=".95" />
            <stop offset="100%" stopColor="#e7eaff" stopOpacity=".18" />
          </linearGradient>
          <linearGradient id={id + "-left"} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colors.left} stopOpacity=".82" />
            <stop offset="100%" stopColor="#10273c" stopOpacity=".9" />
          </linearGradient>
          <linearGradient id={id + "-right"} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colors.right} stopOpacity=".78" />
            <stop offset="100%" stopColor="#251c42" stopOpacity=".9" />
          </linearGradient>
          <linearGradient id={id + "-tile"} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8fbff" stopOpacity=".95" />
            <stop offset="100%" stopColor={colors.glow} stopOpacity=".16" />
          </linearGradient>
          <radialGradient id={id + "-halo"}>
            <stop offset="0%" stopColor={colors.glow} stopOpacity=".24" />
            <stop offset="65%" stopColor={colors.top} stopOpacity=".08" />
            <stop offset="100%" stopColor="#0a1220" stopOpacity="0" />
          </radialGradient>
          <filter id={id + "-blur"} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        <ellipse cx="260" cy="172" rx="205" ry="155" fill={"url(#" + id + "-halo)"} />
        <ellipse cx="260" cy="281" rx="125" ry="20" fill="#030916" opacity=".5" />
        <g fill="none" stroke={colors.glow} strokeOpacity=".16" strokeWidth="1">
          <path d="M70 278 260 166 450 278" />
          <path d="M108 300 260 211 412 300" />
          <path d="M150 318 260 253 370 318" />
          <path d="M150 252 260 316 370 252" />
          <path d="M186 231 260 274 334 231" />
          <path d="M260 206V328" />
          <path d="M205 239 315 302" />
          <path d="M315 239 205 302" />
        </g>

        <g transform="translate(0 4)">
          <path d="M260 54 354 108 260 164 166 108Z" fill={colors.glow} opacity=".2" filter={"url(#" + id + "-blur)"} />
          <path d="M260 54 354 108 260 164 166 108Z" fill={"url(#" + id + "-top)"} stroke="#dffaff" strokeOpacity=".9" strokeWidth="2.2" />
          <path d="M166 108 260 164 260 274 166 218Z" fill={"url(#" + id + "-left)"} stroke="#b7f7ff" strokeOpacity=".75" strokeWidth="2.2" />
          <path d="M354 108 260 164 260 274 354 218Z" fill={"url(#" + id + "-right)"} stroke="#eadbff" strokeOpacity=".78" strokeWidth="2.2" />
          <path d="M260 54 260 164 260 274" fill="none" stroke="#f4fbff" strokeOpacity=".65" strokeWidth="1.4" />
          <path d="M166 108 260 218 354 108" fill="none" stroke="#e6faff" strokeOpacity=".22" strokeWidth="1.2" />
          <path d="M188 115 260 157 332 115" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="1" />
          <text x="260" y="130" textAnchor="middle" fontSize="47" fontWeight="800" fill="#f5fcff" opacity=".96">?</text>
          <text x="213" y="221" textAnchor="middle" fontSize="42" fontWeight="800" fill="#b8faff" opacity=".94" transform="rotate(-29 213 221)">?</text>
          <text x="307" y="221" textAnchor="middle" fontSize="42" fontWeight="800" fill="#f2caff" opacity=".96" transform="rotate(29 307 221)">?</text>
        </g>

        <g transform="translate(75 105) rotate(-12)">
          <rect x="0" y="0" width="58" height="58" rx="12" fill={colors.tile} stroke={colors.left} strokeWidth="2" />
          <rect x="5" y="5" width="48" height="48" rx="9" fill={"url(#" + id + "-tile)"} opacity=".18" />
          <text x="29" y="40" textAnchor="middle" fontSize="34" fontWeight="800" fill="#c9faff">?</text>
        </g>
        <g transform="translate(389 83) rotate(10)">
          <rect x="0" y="0" width="53" height="53" rx="12" fill={colors.tile} stroke={colors.right} strokeWidth="2" />
          <text x="26.5" y="37" textAnchor="middle" fontSize="32" fontWeight="800" fill="#f1d9ff">?</text>
        </g>
        <g transform="translate(112 226) rotate(-7)">
          <path d="M0 20 23 7 46 20 23 34Z" fill={colors.left} fillOpacity=".42" stroke="#b8f7ff" strokeOpacity=".75" />
          <path d="M0 20V43L23 56V34Z" fill="#12384a" stroke="#b8f7ff" strokeOpacity=".5" />
          <path d="M46 20V43L23 56V34Z" fill="#1e2a49" stroke="#d4c7ff" strokeOpacity=".55" />
        </g>
        <g transform="translate(385 229) rotate(8)">
          <path d="M0 18 22 5 44 18 22 31Z" fill={colors.right} fillOpacity=".5" stroke="#edceff" strokeOpacity=".75" />
          <path d="M0 18V41L22 54V31Z" fill="#252045" stroke="#d8c5ff" strokeOpacity=".5" />
          <path d="M44 18V41L22 54V31Z" fill="#18334a" stroke="#a9f1f8" strokeOpacity=".5" />
        </g>

        <g fill="#dffaff">
          <circle cx="133" cy="73" r="3" opacity=".9" />
          <circle cx="395" cy="59" r="2.5" opacity=".75" />
          <circle cx="421" cy="180" r="2" opacity=".8" />
          <circle cx="95" cy="188" r="2" opacity=".7" />
        </g>
        <g stroke="#b8f6ff" strokeWidth="1.5" strokeLinecap="round" opacity=".8">
          <path d="M133 56v12M127 62h12" />
          <path d="M417 123v10M412 128h10" />
          <path d="M102 151v8M98 155h8" />
        </g>
      </svg>
    </div>
  );
}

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
  const isRTL = language === "he" || language === "ar";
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
  const [shareDialogQuiz, setShareDialogQuiz] = useState<Quiz | null>(null);
  const [shareEmail, setShareEmail] = useState("");
  const [sharePermission, setSharePermission] = useState<"viewer" | "editor">("viewer");
  const [shareRecipients, setShareRecipients] = useState<ShareRecipient[]>([]);
  const [shareLoading, setShareLoading] = useState(false);
  const [shareBusy, setShareBusy] = useState(false);
  const [shareError, setShareError] = useState("");
  const [shareNotice, setShareNotice] = useState("");
  const dialogRef = useRef<HTMLElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const shareDialogRef = useRef<HTMLElement>(null);
  const shareEmailInputRef = useRef<HTMLInputElement>(null);
  const shareModalOpenerRef = useRef<HTMLElement | null>(null);
  const shareRequestRef = useRef(0);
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


  useEffect(() => {
    if (!shareDialogQuiz) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => shareEmailInputRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !shareBusy) closeShareDialog();
      if (event.key !== "Tab") return;
      const root = shareDialogRef.current;
      if (!root) return;
      const focusable = Array.from(root.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href]'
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
  }, [shareDialogQuiz, shareBusy]);

  useEffect(() => {
    if (shareDialogQuiz) return;
    const opener = shareModalOpenerRef.current;
    if (opener) {
      opener.focus();
      shareModalOpenerRef.current = null;
    }
  }, [shareDialogQuiz]);

  function openCreateModal() {
    modalOpenerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setError("");
    setNotice("");
    setQuizTitle("");
    setDescription("");
    setModalOpen(true);
  }


  function closeShareDialog() {
    shareRequestRef.current += 1;
    setShareDialogQuiz(null);
    setShareLoading(false);
    setShareBusy(false);
  }

  async function refreshShareRecipients(quizId: string) {
    const { data, error: fetchError } = await getAuthClient().rpc("get_quiz_share_details", {
      p_quiz_id: quizId,
    });
    if (fetchError) throw fetchError;
    setShareRecipients((data ?? []) as ShareRecipient[]);
  }

  function openShareDialog(quiz: Quiz) {
    shareModalOpenerRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const requestId = ++shareRequestRef.current;
    setShareDialogQuiz(quiz);
    setShareEmail("");
    setSharePermission("viewer");
    setShareRecipients([]);
    setShareError("");
    setShareNotice("");
    setShareLoading(true);

    void (async () => {
      try {
        const { data, error: fetchError } = await getAuthClient().rpc("get_quiz_share_details", {
          p_quiz_id: quiz.id,
        });
        if (requestId !== shareRequestRef.current) return;
        if (fetchError) throw fetchError;
        setShareRecipients((data ?? []) as ShareRecipient[]);
      } catch {
        if (requestId === shareRequestRef.current) setShareError(t.shareLoadError);
      } finally {
        if (requestId === shareRequestRef.current) setShareLoading(false);
      }
    })();
  }

  async function submitShare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!shareDialogQuiz || shareBusy) return;

    const cleanEmail = shareEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setShareError(t.shareInvalidEmail);
      setShareNotice("");
      return;
    }

    setShareBusy(true);
    setShareError("");
    setShareNotice("");
    try {
      const { data, error: shareRpcError } = await getAuthClient().rpc("share_quiz_with_email", {
        p_quiz_id: shareDialogQuiz.id,
        p_email: cleanEmail,
        p_permission: sharePermission,
      });
      if (shareRpcError) throw shareRpcError;

      const outcome = Array.isArray(data) ? data[0] : data;
      const status = outcome?.status as string | undefined;
      if (!status) throw new Error("share_status_missing");

      if (status === "invalid_email") setShareError(t.shareInvalidEmail);
      else if (status === "account_unavailable") setShareError(t.shareUnavailable);
      else if (status === "cannot_share_self") setShareError(t.shareSelf);
      else if (status === "share_limit_reached") setShareError(t.shareLimit);
      else if (status === "invalid_permission" || status === "invalid_quiz") setShareError(t.shareSaveError);
      else if (status === "shared") {
        setShareNotice(t.shareSuccess);
        setShareEmail("");
        await refreshShareRecipients(shareDialogQuiz.id);
      } else if (status === "updated") {
        setShareNotice(t.shareUpdated);
        setShareEmail("");
        await refreshShareRecipients(shareDialogQuiz.id);
      } else if (status === "already_shared") {
        setShareNotice(t.shareAlready);
        await refreshShareRecipients(shareDialogQuiz.id);
      } else {
        setShareError(t.shareSaveError);
      }
    } catch {
      setShareError(t.shareSaveError);
    } finally {
      setShareBusy(false);
    }
  }

  async function updateSharePermission(recipient: ShareRecipient, permission: "viewer" | "editor") {
    if (!shareDialogQuiz || shareBusy || recipient.permission === permission) return;
    setShareBusy(true);
    setShareError("");
    setShareNotice("");
    try {
      const { data, error: updateError } = await getAuthClient()
        .from("quiz_shares")
        .update({ permission })
        .eq("id", recipient.id)
        .eq("quiz_id", shareDialogQuiz.id)
        .select("id")
        .maybeSingle();
      if (updateError || !data) throw updateError ?? new Error("share_update_failed");
      setShareRecipients((current) => current.map((item) =>
        item.id === recipient.id ? { ...item, permission } : item
      ));
      setShareNotice(t.shareUpdated);
    } catch {
      setShareError(t.shareSaveError);
    } finally {
      setShareBusy(false);
    }
  }

  async function removeShareRecipient(recipient: ShareRecipient) {
    if (!shareDialogQuiz || shareBusy || !window.confirm(t.shareRemoveConfirm)) return;
    setShareBusy(true);
    setShareError("");
    setShareNotice("");
    try {
      const { data, error: deleteError } = await getAuthClient()
        .from("quiz_shares")
        .delete()
        .eq("id", recipient.id)
        .eq("quiz_id", shareDialogQuiz.id)
        .select("id")
        .maybeSingle();
      if (deleteError || !data) throw deleteError ?? new Error("share_delete_failed");
      setShareRecipients((current) => current.filter((item) => item.id !== recipient.id));
      setShareNotice(t.shareRemoved);
    } catch {
      setShareError(t.shareSaveError);
    } finally {
      setShareBusy(false);
    }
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
  const shareTitleId = `${dialogId}-share-title`;

  return (
    <main data-theme={theme} dir={isRTL ? "rtl" : "ltr"} className="mc-library-shell">
      <div className="mc-ambient mc-ambient-one" aria-hidden="true" />
      <div className="mc-ambient mc-ambient-two" aria-hidden="true" />

      <aside className="mc-sidebar" aria-label={t.title}>
        <div className="mc-sidebar-top">
          <a href={"/" + language} className="mc-brand" aria-label="MegaClick Studio">
            <span className="mc-brand-mark"><Sparkles size={21} strokeWidth={1.8} /></span>
            <span className="mc-brand-wordmark">MegaClick <span>/ Studio</span></span>
          </a>

          <button type="button" onClick={openCreateModal} className="mc-sidebar-create">
            <span className="mc-sidebar-create-icon"><Plus size={18} /></span>
            <span>{t.create}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.themeLight : t.themeDark}
            title={theme === "dark" ? t.themeLight : t.themeDark}
            aria-pressed={theme === "light"}
            className="mc-theme-toggle"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            <span>{theme === "dark" ? t.themeLight : t.themeDark}</span>
          </button>
        </div>

        <nav className="mc-sidebar-nav" role="tablist" aria-label={t.title}>
          <button type="button" role="tab" aria-selected={tab === "all"} onClick={() => setTab("all")} className={"mc-nav-item" + (tab === "all" ? " is-active" : "")}>
            <span className="mc-nav-icon"><FolderOpen size={17} /></span>
            <span className="mc-nav-label">{t.all}</span>
            <span className="mc-nav-count">{counts.owned + counts.shared}</span>
          </button>
          <button type="button" role="tab" aria-selected={tab === "mine"} onClick={() => setTab("mine")} className={"mc-nav-item" + (tab === "mine" ? " is-active" : "")}>
            <span className="mc-nav-icon"><UserRound size={17} /></span>
            <span className="mc-nav-label">{t.mine}</span>
            <span className="mc-nav-count">{counts.owned}</span>
          </button>
          <button type="button" role="tab" aria-selected={tab === "shared"} onClick={() => setTab("shared")} className={"mc-nav-item" + (tab === "shared" ? " is-active" : "")}>
            <span className="mc-nav-icon"><Archive size={17} /></span>
            <span className="mc-nav-label">{t.shared}</span>
            <span className="mc-nav-count">{counts.shared}</span>
          </button>
          <button type="button" role="tab" aria-selected={tab === "trash"} onClick={() => setTab("trash")} className={"mc-nav-item" + (tab === "trash" ? " is-active" : "")}>
            <span className="mc-nav-icon"><Trash size={17} /></span>
            <span className="mc-nav-label">{t.trash}</span>
            <span className="mc-nav-count">{counts.trash}</span>
          </button>
        </nav>

        <div className="mc-sidebar-footer">
          <div className="mc-settings-wrap" ref={settingsRef}>
            <button
              type="button"
              aria-expanded={settingsOpen}
              aria-haspopup="dialog"
              onClick={() => setSettingsOpen((value) => !value)}
              className="mc-sidebar-action"
            >
              <Settings2 size={17} />
              <span>{t.settings}</span>
              <ChevronDown size={14} className={settingsOpen ? "mc-chevron is-open" : "mc-chevron"} />
            </button>
            {settingsOpen && (
              <div role="dialog" aria-label={t.settings} className="mc-settings-popover">
                <div className="mc-settings-account">
                  <span className="mc-settings-avatar"><UserRound size={17} /></span>
                  <div>
                    <p>{t.settings}</p>
                    <span>{accountEmail}</span>
                  </div>
                </div>
                <p className="mc-settings-note">{t.settingsSoon}</p>
                <SignOutButton language={language} className="mc-signout mc-signout-popover" />
              </div>
            )}
          </div>
          <SignOutButton language={language} className="mc-signout" />
          <div className="mc-sidebar-signature">
            <span className="mc-signature-mark"><Sparkles size={13} /></span>
            <span>Creator Studio</span>
          </div>
        </div>
      </aside>

      <div className="mc-workspace">
        <div className="mc-workspace-content">
          <div className="mc-intro-grid">
            <section className="mc-hero-panel">
              <div className="mc-hero-orbit mc-hero-orbit-one" aria-hidden="true" />
              <div className="mc-hero-orbit mc-hero-orbit-two" aria-hidden="true" />
              <div className="mc-hero-copy">
                <div className="mc-eyebrow"><span className="mc-eyebrow-dot" />{t.eyebrow}</div>
                <h1>{t.title}</h1>
                <p>{t.subtitle}</p>
                <button type="button" onClick={openCreateModal} className="mc-hero-cta">
                  <span className="mc-hero-cta-icon"><Plus size={18} /></span>
                  <span>{t.create}</span>
                  <ArrowUpRight size={16} className="mc-hero-cta-arrow" />
                </button>
              </div>
              <div className="mc-hero-art">
                <QuizArtwork variant={0} hero />
              </div>
              <div className="mc-hero-footnote"><span /> {t.eyebrow}</div>
            </section>

            <div className="mc-stats-column" aria-label={t.all}>
              <article className="mc-stat-card mc-stat-total">
                <div className="mc-stat-copy">
                  <span className="mc-stat-label">{t.all}</span>
                  <strong>{counts.owned + counts.shared}</strong>
                  <span className="mc-stat-caption">{t.title}</span>
                </div>
                <span className="mc-stat-icon"><BookOpen size={21} /></span>
                <span className="mc-stat-accent" aria-hidden="true" />
              </article>
              <article className="mc-stat-card mc-stat-owned">
                <div className="mc-stat-copy">
                  <span className="mc-stat-label">{t.mine}</span>
                  <strong>{counts.owned}</strong>
                  <span className="mc-stat-caption">{t.owner}</span>
                </div>
                <span className="mc-stat-icon"><UserRound size={20} /></span>
                <span className="mc-stat-accent" aria-hidden="true" />
              </article>
              <article className="mc-stat-card mc-stat-shared">
                <div className="mc-stat-copy">
                  <span className="mc-stat-label">{t.shared}</span>
                  <strong>{counts.shared}</strong>
                  <span className="mc-stat-caption">{t.sharedBadge}</span>
                </div>
                <span className="mc-stat-icon"><Archive size={20} /></span>
                <span className="mc-stat-accent" aria-hidden="true" />
              </article>
            </div>
          </div>

          {setupRequired && (
            <div role="alert" className="mc-system-alert">
              <div className="mc-system-alert-icon"><Settings2 size={19} /></div>
              <div className="mc-system-alert-copy">
                <h2>{t.setupTitle}</h2>
                <p>{t.setupBody}</p>
                <a href="https://github.com/megaclickquiz/megaclick-quiz/blob/main/supabase/library/CREATE_QUIZ_LIBRARY.sql" target="_blank" rel="noreferrer">
                  {t.setupTitle} <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          )}

          {(notice || error) && (
            <div className={error ? "mc-feedback is-error" : "mc-feedback is-success"}>
              <p role={error ? "alert" : "status"}>{error || notice}</p>
              <button type="button" aria-label="Dismiss" onClick={() => { setError(""); setNotice(""); }}><X size={15} /></button>
            </div>
          )}

          <section className="mc-library-panel" aria-label={t.title}>
            <div className="mc-library-heading">
              <div>
                <div className="mc-section-eyebrow"><span /> CREATOR WORKSPACE</div>
                <h2>{tab === "all" ? t.all : tab === "mine" ? t.mine : tab === "shared" ? t.shared : t.trash}</h2>
                <p>{t.subtitle}</p>
              </div>
              <div className="mc-library-total">
                <span>{t.all}</span>
                <strong>{tab === "mine" ? counts.owned : tab === "shared" ? counts.shared : tab === "trash" ? counts.trash : counts.owned + counts.shared}</strong>
              </div>
            </div>

            <div className="mc-toolbar">
              <label className="mc-search-field">
                <Search size={17} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t.search}
                  aria-label={t.search}
                />
                <span className="mc-search-shortcut">⌘ K</span>
              </label>

              <label className="mc-sort-field">
                <ArrowUpDown size={15} />
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label={t.nameSort}>
                  <option value="recent">{t.recent}</option>
                  <option value="oldest">{t.oldest}</option>
                  <option value="name">{t.nameSort}</option>
                </select>
                <ChevronDown size={14} />
              </label>

              <div className="mc-view-switch" aria-label={t.cards}>
                <button type="button" aria-label={t.cards} aria-pressed={view === "grid"} onClick={() => setView("grid")}>
                  <LayoutGrid size={17} />
                </button>
                <button type="button" aria-label={t.list} aria-pressed={view === "list"} onClick={() => setView("list")}>
                  <List size={17} />
                </button>
              </div>
            </div>

            {searchLoading ? (
              <div className="mc-loading-state" role="status">
                <span className="mc-loader" />
                <span>{t.loading}</span>
              </div>
            ) : filtered.length === 0 ? (
              <div className="mc-empty-state">
                <div className="mc-empty-visual"><QuizArtwork variant={2} /></div>
                <div className="mc-empty-copy">
                  <span className="mc-empty-overline">{t.eyebrow}</span>
                  <h2>{tab === "trash" ? t.trashEmptyTitle : query ? t.noResults : t.emptyTitle}</h2>
                  <p>{tab === "trash" ? t.trashEmptyBody : query ? "" : t.emptyBody}</p>
                  {tab === "all" && !query && (
                    <button type="button" onClick={openCreateModal} className="mc-empty-cta"><Plus size={17} />{t.emptyCreate}</button>
                  )}
                </div>
              </div>
            ) : (
              <div className={view === "grid" ? "mc-quiz-grid" : "mc-quiz-grid is-list"}>
                {filtered.map((quiz, index) => (
                  <article key={quiz.id} className="mc-quiz-card">
                    <div className="mc-quiz-cover">
                      <QuizArtwork variant={index + quiz.title.length} />
                      <div className="mc-cover-topline">
                        <span className={"mc-status mc-status-" + quiz.status}>
                          <span className="mc-status-dot" />
                          {quiz.status === "published" ? t.published : quiz.status === "archived" ? t.archived : t.draft}
                        </span>
                        <span className={quiz.shared_permission ? "mc-owner-chip is-shared" : "mc-owner-chip"}>
                          {quiz.shared_permission ? t.sharedBadge : t.owner}
                        </span>
                      </div>
                      <div className="mc-cover-bottomline"><Sparkles size={13} /><span>MEGACLICK QUIZ</span></div>
                    </div>

                    <div className="mc-quiz-card-body">
                      <div className="mc-quiz-title-row">
                        <h3 title={quiz.title}>{quiz.title}</h3>
                        <span className="mc-card-status-mark" aria-hidden="true" />
                      </div>
                      <p className="mc-quiz-description">{quiz.description || "—"}</p>
                      <div className="mc-quiz-meta">
                        <span><Clock3 size={13} />{t.updated} · {new Date(quiz.updated_at).toLocaleDateString(language)}</span>
                        <span className="mc-meta-separator" />
                        <span>{quiz.shared_permission ? t.sharedBadge : t.mine}</span>
                      </div>
                    </div>

                    <div className="mc-quiz-actions">
                      {tab === "trash" ? (
                        <>
                          <button type="button" onClick={() => void restoreQuiz(quiz)} className="mc-action-button is-restore"><RotateCcw size={14} />{t.restore}</button>
                          <button type="button" title={t.deleteForever} aria-label={t.deleteForever} onClick={() => void deleteForever(quiz)} className="mc-action-icon is-danger"><Trash2 size={16} /></button>
                        </>
                      ) : (
                        <>
                          {!quiz.shared_permission && (
                            <button type="button" onClick={() => openShareDialog(quiz)} className="mc-action-button is-share">
                              <Share2 size={14} />{t.share}
                            </button>
                          )}
                          <button type="button" onClick={() => void duplicateQuiz(quiz)} className="mc-action-button"><Copy size={14} />{t.duplicate}</button>
                          {!quiz.shared_permission && (
                            <button type="button" title={t.moveTrash} aria-label={t.moveTrash} onClick={() => void moveToTrash(quiz)} className="mc-action-icon is-danger"><Trash2 size={16} /></button>
                          )}
                        </>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div ref={sentinelRef} className="mc-load-more" aria-live="polite">
              {loadingMore ? (
                <span><span className="mc-loader mc-loader-small" />{t.loading}</span>
              ) : canLoadMore && filtered.length > 0 ? (
                <button type="button" onClick={() => void loadMore()}>{t.loadMore}</button>
              ) : null}
            </div>
          </section>

          <footer className="mc-main-footer">
            <span>© {new Date().getFullYear()} MegaClick Quiz</span>
            <span><Sparkles size={13} /> Creator Studio</span>
          </footer>
        </div>
      </div>

      {modalOpen && (
        <div
          className="mc-modal-backdrop"
          onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) setModalOpen(false); }}
        >
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className="mc-create-dialog"
          >
            <div className="mc-dialog-head">
              <div className="mc-dialog-head-art"><QuizArtwork variant={1} /></div>
              <div className="mc-dialog-head-copy">
                <span className="mc-dialog-kicker"><Sparkles size={13} />{t.modalEyebrow}</span>
                <h2 id={titleId}>{t.modalTitle}</h2>
                <p id={descriptionId}>{t.modalBody}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                disabled={busy}
                aria-label={t.back}
                className="mc-dialog-close"
              ><X size={18} /></button>
            </div>

            <form onSubmit={createQuiz} className="mc-dialog-form">
              <div className="mc-field-group">
                <label htmlFor={dialogId + "-quiz-name"}>
                  <span>{t.name}</span>
                  <span>{quizTitle.length} / 120</span>
                </label>
                <input
                  ref={titleInputRef}
                  id={dialogId + "-quiz-name"}
                  value={quizTitle}
                  onChange={(event) => setQuizTitle(event.target.value)}
                  maxLength={120}
                  required
                  autoComplete="off"
                  placeholder={t.namePlaceholder}
                />
              </div>
              <div className="mc-field-group">
                <label htmlFor={dialogId + "-quiz-description"}><span>{t.description}</span></label>
                <textarea
                  id={dialogId + "-quiz-description"}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={1000}
                  rows={3}
                  placeholder={t.descriptionPlaceholder}
                />
              </div>
              {error && <p role="alert" className="mc-dialog-error">{error}</p>}
              <div className="mc-dialog-actions">
                <button type="button" onClick={() => setModalOpen(false)} disabled={busy} className="mc-dialog-cancel">{t.back}</button>
                <button type="submit" disabled={!quizTitle.trim() || busy} className="mc-dialog-submit">
                  {busy ? <LoaderCircle size={17} className="animate-spin" /> : <Plus size={18} />}
                  <span>{busy ? t.saving : t.createNow}</span>
                  {!busy && <ArrowUpRight size={15} />}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {shareDialogQuiz && (
        <div
          className="mc-modal-backdrop mc-share-backdrop"
          onMouseDown={(event) => { if (event.target === event.currentTarget && !shareBusy) closeShareDialog(); }}
        >
          <section
            ref={shareDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={shareTitleId}
            className="mc-share-dialog"
          >
            <div className="mc-share-dialog-head">
              <div className="mc-share-dialog-art"><QuizArtwork variant={2} /></div>
              <div className="mc-share-dialog-copy">
                <span className="mc-dialog-kicker"><Share2 size={13} />{t.share}</span>
                <h2 id={shareTitleId}>{t.shareTitle}</h2>
                <p>{t.shareSubtitle}</p>
                <strong className="mc-share-quiz-name" title={shareDialogQuiz.title}>{shareDialogQuiz.title}</strong>
              </div>
              <button
                type="button"
                onClick={closeShareDialog}
                disabled={shareBusy}
                aria-label={t.back}
                className="mc-dialog-close"
              ><X size={18} /></button>
            </div>

            <form onSubmit={submitShare} className="mc-share-form">
              <div className="mc-share-fields">
                <div className="mc-field-group">
                  <label htmlFor={dialogId + "-share-email"}>{t.shareEmail}</label>
                  <div className="mc-share-email-wrap">
                    <Mail size={16} />
                    <input
                      ref={shareEmailInputRef}
                      id={dialogId + "-share-email"}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      value={shareEmail}
                      onChange={(event) => setShareEmail(event.target.value)}
                      placeholder={t.shareEmailPlaceholder}
                    />
                  </div>
                </div>
                <div className="mc-field-group">
                  <label htmlFor={dialogId + "-share-permission"}>{t.sharePermission}</label>
                  <select
                    id={dialogId + "-share-permission"}
                    value={sharePermission}
                    onChange={(event) => setSharePermission(event.target.value as "viewer" | "editor")}
                  >
                    <option value="viewer">{t.shareViewer}</option>
                    <option value="editor">{t.shareEditor}</option>
                  </select>
                </div>
              </div>

              <button type="submit" disabled={shareBusy || !shareEmail.trim()} className="mc-share-submit">
                {shareBusy ? <LoaderCircle size={16} className="animate-spin" /> : <Share2 size={16} />}
                <span>{t.shareSubmit}</span>
              </button>
              {shareError && <p role="alert" className="mc-share-feedback is-error">{shareError}</p>}
              {shareNotice && <p role="status" className="mc-share-feedback is-success">{shareNotice}</p>}
            </form>

            <section className="mc-share-people">
              <div className="mc-share-people-head">
                <h3>{t.sharePeople}</h3>
                <span>{shareRecipients.length}</span>
              </div>
              {shareLoading ? (
                <div className="mc-share-empty"><span className="mc-loader mc-loader-small" />{t.shareLoading}</div>
              ) : shareRecipients.length === 0 ? (
                <div className="mc-share-empty">
                  <span className="mc-share-empty-icon"><Users size={20} /></span>
                  <span>{t.shareEmpty}</span>
                </div>
              ) : (
                <div className="mc-share-recipient-list">
                  {shareRecipients.map((recipient) => (
                    <div className="mc-share-recipient" key={recipient.id}>
                      <span className="mc-share-recipient-icon"><UserRound size={16} /></span>
                      <div className="mc-share-recipient-copy">
                        <strong title={recipient.email}>{recipient.email}</strong>
                        <span>{new Date(recipient.created_at).toLocaleDateString(language)}</span>
                      </div>
                      <select
                        aria-label={t.sharePermission + ": " + recipient.email}
                        value={recipient.permission}
                        disabled={shareBusy}
                        onChange={(event) => void updateSharePermission(recipient, event.target.value as "viewer" | "editor")}
                      >
                        <option value="viewer">{t.shareViewer}</option>
                        <option value="editor">{t.shareEditor}</option>
                      </select>
                      <button
                        type="button"
                        title={t.shareRemove}
                        aria-label={t.shareRemove + ": " + recipient.email}
                        disabled={shareBusy}
                        onClick={() => void removeShareRecipient(recipient)}
                        className="mc-share-remove"
                      ><Trash2 size={15} /></button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <p className="mc-share-footnote">{t.shareExistingOnly}</p>
          </section>
        </div>
      )}
    </main>
  );
}
