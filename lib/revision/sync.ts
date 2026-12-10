import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSnapshot, mergeData, sameData, sanitize, setData, type AppData } from "./store";

/** Supabase project URL + anon key, read on the server and passed down as props. */
export type SyncConfig = { url: string; anonKey: string };

const TABLE = "revise_state";

let client: SupabaseClient | null = null;
let clientKey = "";

export function getClient(config: SyncConfig | null): SupabaseClient | null {
  if (!config) return null;
  const key = `${config.url}|${config.anonKey}`;
  if (!client || clientKey !== key) {
    client = createClient(config.url, config.anonKey);
    clientKey = key;
  }
  return client;
}

/**
 * Two-way sync of one row per user: pull the remote copy, merge it with the local
 * copy (latest review per card wins), save locally, and push if the remote was behind.
 */
export async function syncNow(config: SyncConfig | null): Promise<void> {
  const sb = getClient(config);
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
  if (!row || !sameData(merged, remote)) await upsert(sb, user.id, merged);
}

/** Used by "Reset progress": overwrite the remote copy instead of merging. */
export async function overwriteRemote(config: SyncConfig | null, data: AppData): Promise<void> {
  const sb = getClient(config);
  if (!sb) return;
  const { data: sessionData } = await sb.auth.getSession();
  const user = sessionData.session?.user;
  if (user) await upsert(sb, user.id, data);
}

async function upsert(sb: SupabaseClient, userId: string, data: AppData) {
  const { error } = await sb
    .from(TABLE)
    .upsert({ user_id: userId, data, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
}
