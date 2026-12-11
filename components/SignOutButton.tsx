"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { getAuthClient } from "@/lib/supabase/auth-client";
import { getAuthTranslation } from "@/lib/auth/translations";

export default function SignOutButton({
  language,
  className,
}: {
  language: string;
  className?: string;
}) {
  const router = useRouter();
  const t = getAuthTranslation(language);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function signOut() {
    if (busy) return;

    setBusy(true);
    setError("");

    try {
      const client = getAuthClient();
      const { error: signOutError } = await client.auth.signOut({ scope: "local" });
      if (signOutError) throw signOutError;

      router.replace(`/${language}/login`);
      router.refresh();
    } catch {
      setError(t.signOutError);
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={signOut}
        disabled={busy}
        className={
          className ??
          "inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm font-semibold text-white/70 transition hover:border-white/20 hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        }
      >
        <LogOut size={16} aria-hidden="true" />
        {busy ? t.loading : t.signOut}
      </button>
      {error && (
        <p role="alert" className="text-xs text-rose-200">
          {error}
        </p>
      )}
    </div>
  );
}
