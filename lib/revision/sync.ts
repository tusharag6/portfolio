import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSnapshot, mergeData, sameData, sanitize, setData, type AppData } from "./store";

// Static references so Next can inline them at build time.
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** False when the env vars are missing — the page then works purely locally. */
export const syncConfigured = Boolean(URL && KEY);

const TABLE = "revise_state";

let client: SupabaseClient | null = null;
export function getClient(): SupabaseClient | null {
  if (!syncConfigured) return null;
  client ??= createClient(URL!, KEY!);
  return client;
}

/**
 * Two-way sync of one row per user: pull the remote copy, merge it with the local
 * copy (latest review per card wins), save locally, and push if the remote was behind.
 */
export async function syncNow(): Promise<void> {
  const sb = getClient();
  if (!sb) return;
  const { data: sessionData } = await sb.auth.getSession();
  const user = sessionData.session?.user;
  if (!user) return;

  const { data: row, error } = await sb.from(TABLE).select("data").maybeSingle();
  if (error) throw new Error(error.message);

  const remote = sanitize(row?.data);
  const local = getSnapshot();
  const merged = mergeData(local, remote);

  if (!sameData(merged, local)) setData(merged);
  if (!row || !sameData(merged, remote)) await upsert(user.id, merged);
}

/** Used by "Reset progress": overwrite the remote copy instead of merging. */
export async function overwriteRemote(data: AppData): Promise<void> {
  const sb = getClient();
  if (!sb) return;
  const { data: sessionData } = await sb.auth.getSession();
  const user = sessionData.session?.user;
  if (user) await upsert(user.id, data);
}

async function upsert(userId: string, data: AppData) {
  const sb = getClient()!;
  const { error } = await sb
    .from(TABLE)
    .upsert({ user_id: userId, data, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
}
