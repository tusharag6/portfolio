"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { FOCUS_RING_CARD } from "@/components/ui/styles";
import { PillButton } from "@/components/ui/pill-button";
import { subscribe } from "@/lib/revision/store";
import { getClient, syncNow, type SyncConfig } from "@/lib/revision/sync";

type Status = "idle" | "syncing" | "synced" | "error";

const INPUT =
  "h-8 w-full rounded-[6px] border border-slate-300 dark:border-[var(--ax-sec-border)] bg-white dark:bg-[var(--ax-sec-bg)] px-2.5 text-[13px] text-slate-950 dark:text-[color:var(--ax-ink)] placeholder:text-slate-400";

/** Optional Supabase sync. Renders a one-line note when env vars are not configured. */
export default function RevisionSync({ config }: { config: SyncConfig | null }) {
  const [email, setEmail] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const running = useRef(false);
  const again = useRef(false);
  const signedIn = email !== null;

  async function run() {
    if (running.current) {
      again.current = true;
      return;
    }
    running.current = true;
    setStatus("syncing");
    try {
      await syncNow(config);
      setStatus("synced");
      setMessage("");
    } catch (e) {
      setStatus("error");
      setMessage(e instanceof Error ? e.message : "Sync failed");
    } finally {
      running.current = false;
      if (again.current) {
        again.current = false;
        void run();
      }
    }
  }

  // Track the auth session; sync as soon as someone is signed in.
  useEffect(() => {
    const sb = getClient(config);
    if (!sb) return;
    void sb.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user) {
        setEmail(user.email ?? "signed in");
        void run();
      }
    });
    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user ? (session.user.email ?? "signed in") : null);
    });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Push local changes (debounced) and re-pull when the tab becomes active again.
  useEffect(() => {
    if (!signedIn) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsubscribe = subscribe(() => {
      clearTimeout(timer);
      timer = setTimeout(() => void run(), 1500);
    });
    const onVisible = () => {
      if (document.visibilityState === "visible") void run();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", onVisible);
    return () => {
      clearTimeout(timer);
      unsubscribe();
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", onVisible);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signedIn]);

  async function signIn(e: FormEvent) {
    e.preventDefault();
    const sb = getClient(config);
    if (!sb) return;
    setStatus("syncing");
    setMessage("");
    const { error } = await sb.auth.signInWithPassword({
      email: formEmail,
      password: formPassword,
    });
    if (error) {
      setStatus("error");
      setMessage(error.message);
      return;
    }
    setFormPassword("");
    void run();
  }

  async function signOut() {
    await getClient(config)?.auth.signOut();
    setStatus("idle");
    setMessage("");
  }

  if (!config) {
    return (
      <p className="text-sm text-slate-500 dark:text-[color:var(--ax-muted)]">
        Sync is off — progress stays in this browser. See{" "}
        <code className="font-mono text-xs">supabase/README.md</code> to enable it.
      </p>
    );
  }

  if (!signedIn) {
    return (
      <form onSubmit={signIn} className="flex max-w-sm flex-col gap-2">
        <label className="sr-only" htmlFor="sync-email">Email</label>
        <input
          id="sync-email"
          type="email"
          required
          autoComplete="email"
          placeholder="email"
          value={formEmail}
          onChange={(e) => setFormEmail(e.target.value)}
          className={cn(INPUT, FOCUS_RING_CARD)}
        />
        <label className="sr-only" htmlFor="sync-password">Password</label>
        <input
          id="sync-password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="password"
          value={formPassword}
          onChange={(e) => setFormPassword(e.target.value)}
          className={cn(INPUT, FOCUS_RING_CARD)}
        />
        <div className="flex items-center gap-3">
          <PillButton type="submit" surface="card" disabled={status === "syncing"}>
            Sign in to sync
          </PillButton>
          {status === "error" && (
            <span role="alert" className="text-xs text-rose-600 dark:text-rose-300">{message}</span>
          )}
        </div>
      </form>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-[color:var(--ax-muted)]">
      <span>
        <span
          aria-hidden="true"
          className={cn(
            "mr-2 inline-block size-2 rounded-full",
            status === "error" ? "bg-rose-500" : status === "syncing" ? "bg-amber-500" : "bg-emerald-500"
          )}
        />
        {status === "syncing" ? "Syncing…" : status === "error" ? "Sync failed" : "Synced"} · {email}
      </span>
      {status === "error" && <span role="alert" className="text-xs text-rose-600 dark:text-rose-300">{message}</span>}
      <PillButton variant="subtle" size="sm" surface="card" onClick={() => void run()}>
        Sync now
      </PillButton>
      <PillButton variant="subtle" size="sm" surface="card" onClick={() => void signOut()}>
        Sign out
      </PillButton>
    </div>
  );
}
