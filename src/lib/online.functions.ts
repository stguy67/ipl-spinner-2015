import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import type { OnlineRoomState, OnlineSessionResult } from "@/lib/online";

const nameSchema = z.string().trim().min(1).max(20);
const codeSchema = z.string().trim().toUpperCase().regex(/^[A-Z2-9]{6}$/);
const tokenSchema = z.string().min(32).max(128);

function makePublicClient(url: string, key: string) {
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

function config() {
  const url = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] || import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Online rooms are not configured.");
  return { url, key };
}

function newToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashToken(token: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function fetchRoom(
  client: ReturnType<typeof makePublicClient>,
  code: string,
  tokenHash: string,
): Promise<OnlineRoomState> {
  const { data, error } = await client.rpc("get_ipl_room", { p_code: code, p_token_hash: tokenHash });
  if (error) throw new Error(error.message);
  return data as unknown as OnlineRoomState;
}

export const createOnlineRoom = createServerFn({ method: "POST" })
  .inputValidator(z.object({ name: nameSchema, maxPlayers: z.union([z.literal(2), z.literal(3), z.literal(4)]) }))
  .handler(async ({ data }): Promise<OnlineSessionResult> => {
    const { url, key } = config();
    const client = makePublicClient(url, key);
    const token = newToken();
    const tokenHash = await hashToken(token);
    const { data: created, error } = await client.rpc("create_ipl_room", {
      p_name: data.name,
      p_max_players: data.maxPlayers,
      p_token_hash: tokenHash,
    });
    if (error) throw new Error(error.message);
    const row = created[0];
    if (!row) throw new Error("Room creation failed.");
    const session = { code: row.room_code, token };
    const room = await fetchRoom(client, row.room_code, tokenHash);
    return { session, room };
  });

export const joinOnlineRoom = createServerFn({ method: "POST" })
  .inputValidator(z.object({ code: codeSchema, name: nameSchema }))
  .handler(async ({ data }): Promise<OnlineSessionResult> => {
    const { url, key } = config();
    const client = makePublicClient(url, key);
    const token = newToken();
    const tokenHash = await hashToken(token);
    const { data: joined, error } = await client.rpc("join_ipl_room", {
      p_code: data.code,
      p_name: data.name,
      p_token_hash: tokenHash,
    });
    if (error) throw new Error(error.message);
    const row = joined[0];
    if (!row) throw new Error("Could not join this room.");
    const session = { code: row.room_code, token };
    const room = await fetchRoom(client, row.room_code, tokenHash);
    return { session, room };
  });

export const getOnlineRoom = createServerFn({ method: "POST" })
  .inputValidator(z.object({ code: codeSchema, token: tokenSchema }))
  .handler(async ({ data }) => {
    const { url, key } = config();
    return fetchRoom(makePublicClient(url, key), data.code, await hashToken(data.token));
  });

export const startOnlineRoom = createServerFn({ method: "POST" })
  .inputValidator(z.object({ code: codeSchema, token: tokenSchema }))
  .handler(async ({ data }) => {
    const { url, key } = config();
    const client = makePublicClient(url, key);
    const tokenHash = await hashToken(data.token);
    const { error } = await client.rpc("start_ipl_room", { p_code: data.code, p_token_hash: tokenHash });
    if (error) throw new Error(error.message);
    return fetchRoom(client, data.code, tokenHash);
  });

export const spinOnlineRoom = createServerFn({ method: "POST" })
  .inputValidator(z.object({ code: codeSchema, token: tokenSchema }))
  .handler(async ({ data }) => {
    const { url, key } = config();
    const client = makePublicClient(url, key);
    const tokenHash = await hashToken(data.token);
    const { error } = await client.rpc("spin_ipl_room", { p_code: data.code, p_token_hash: tokenHash });
    if (error) throw new Error(error.message);
    return fetchRoom(client, data.code, tokenHash);
  });

export const pickOnlineRoomPlayer = createServerFn({ method: "POST" })
  .inputValidator(z.object({ code: codeSchema, token: tokenSchema, playerId: z.string().min(1).max(100) }))
  .handler(async ({ data }) => {
    const { url, key } = config();
    const client = makePublicClient(url, key);
    const tokenHash = await hashToken(data.token);
    const { error } = await client.rpc("pick_ipl_room_player", {
      p_code: data.code,
      p_token_hash: tokenHash,
      p_player_id: data.playerId,
    });
    if (error) throw new Error(error.message);
    return fetchRoom(client, data.code, tokenHash);
  });
