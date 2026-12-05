import { useCallback, useEffect, useRef, useState } from "react";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Copy } from "lucide-react";
import { DraftBoard } from "@/components/DraftBoard";
import {
  friendlyOnlineError,
  type OnlineRoomState,
  type OnlineSession,
} from "@/lib/online";
import {
  getOnlineRoom,
  pickOnlineRoomPlayer,
  spinOnlineRoom,
  startOnlineRoom,
} from "@/lib/online.functions";

interface OnlineRoomProps {
  session: OnlineSession;
  initialRoom?: OnlineRoomState;
  onExit: () => void;
}

export function OnlineRoom({ session, initialRoom, onExit }: OnlineRoomProps) {
  const [room, setRoom] = useState<OnlineRoomState | null>(initialRoom ?? null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const channelRef = useRef<RealtimeChannel | null>(null);
  const syncRef = useRef<() => Promise<void>>(async () => {});
  const [live, setLive] = useState(false);

  useEffect(() => {
    let stopped = false;
    let syncing = false;
    let again = false;
    const sync = async () => {
      if (syncing) {
        again = true;
        return;
      }
      syncing = true;
      try {
        do {
          again = false;
          const next = await getOnlineRoom({ data: session });
          if (stopped) return;
          setRoom(next);
          setError("");
        } while (again && !stopped);
      } catch (syncError) {
        if (!stopped) setError(friendlyOnlineError(syncError));
      } finally {
        syncing = false;
      }
    };
    syncRef.current = sync;
    void sync();

    // Realtime: every device in the room joins the same broadcast topic. After any
    // change, the acting device rings it and everyone refetches the authoritative state.
    let subscribedOnce = false;
    const channel = supabase
      .channel(`ipl-room-${session.code}`, { config: { broadcast: { self: false } } })
      .on("broadcast", { event: "changed" }, () => void sync())
      .subscribe((status) => {
        if (stopped) return;
        setLive(status === "SUBSCRIBED");
        if (status === "SUBSCRIBED") {
          if (subscribedOnce) void sync();
          subscribedOnce = true;
          // Tell others someone (re)joined, so lobbies update instantly.
          void channel.send({ type: "broadcast", event: "changed", payload: {} });
        }
      });
    channelRef.current = channel;

    // Safety net for missed broadcasts or sleeping tabs.
    const interval = window.setInterval(() => void sync(), 5000);
    const onVisible = () => {
      if (document.visibilityState === "visible") void sync();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", onVisible);
    return () => {
      stopped = true;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", onVisible);
      channelRef.current = null;
      void supabase.removeChannel(channel);
    };
  }, [session]);

  const runAction = useCallback(
    async (action: () => Promise<OnlineRoomState>) => {
      setBusy(true);
      setError("");
      try {
        setRoom(await action());
        void channelRef.current?.send({ type: "broadcast", event: "changed", payload: {} });
      } catch (actionError) {
        setError(friendlyOnlineError(actionError));
        void syncRef.current();
      } finally {
        setBusy(false);
      }
    },
    [],
  );

  if (!room) {
    return (
      <section className="rounded-2xl border-2 border-foreground bg-card p-8 text-center shadow-hard">
        <p className="font-display text-3xl uppercase">Connecting to {session.code}</p>
        {error && <p className="mt-4 text-sm font-medium text-destructive">{error}</p>}
        <button type="button" className="btn-ghost mt-6" onClick={onExit}>
          Leave room
        </button>
      </section>
    );
  }

  const myTeam = room.teams[room.mySlot];
  const roomLabel = (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-foreground bg-card px-4 py-3">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Online room · {room.code}
        </p>
        <p className="text-sm font-bold">You are {myTeam?.name ?? `Team ${room.mySlot + 1}`}</p>
      </div>
      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {live ? "● Live" : "Reconnecting…"}
      </span>
    </div>
  );

  if (room.status === "waiting") {
    const isHost = room.mySlot === 0;
    const isFull = room.teams.length === room.maxPlayers;
    return (
      <div>
        {roomLabel}
        <section className="rounded-2xl border-2 border-foreground bg-card p-6 text-center shadow-hard sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
            Online lobby
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase sm:text-5xl">Invite your rivals</h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            Share this room code. The draft begins when all {room.maxPlayers} players have joined.
          </p>

          <button
            type="button"
            className="btn-primary mx-auto mt-6 min-w-52 gap-3 text-2xl tracking-[0.2em]"
            onClick={async () => {
              await navigator.clipboard.writeText(room.code);
              setCopied(true);
            }}
          >
            {room.code}
            <Copy className="h-5 w-5" />
          </button>
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {copied ? "Copied" : "Tap to copy room code"}
          </p>
          <button
            type="button"
            className="btn-ghost mx-auto mt-3"
            onClick={async () => {
              const link = `${window.location.origin}/?room=${room.code}`;
              if (navigator.share) {
                await navigator.share({ title: "IPL Spinner 2015", text: `Join my draft room ${room.code}`, url: link }).catch(() => {});
              } else {
                await navigator.clipboard.writeText(link);
                setCopied(true);
              }
            }}
          >
            Share invite link
          </button>

          <div className="mx-auto mt-8 max-w-md space-y-2 text-left">
            {room.teams.map((team, index) => (
              <div
                key={team.name}
                className="flex items-center justify-between rounded-xl border-2 border-border px-4 py-3"
              >
                <span className="font-bold">{team.name}</span>
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {index === room.mySlot ? "You" : index === 0 ? "Host" : "Ready"}
                </span>
              </div>
            ))}
            {Array.from({ length: room.maxPlayers - room.teams.length }, (_, index) => (
              <div
                key={`empty-${index}`}
                className="rounded-xl border-2 border-dashed border-border px-4 py-3 text-sm text-muted-foreground"
              >
                Waiting for player {room.teams.length + index + 1}…
              </div>
            ))}
          </div>

          {isHost ? (
            <button
              type="button"
              className="btn-primary mt-8 w-full sm:w-auto sm:min-w-56"
              disabled={!isFull || busy}
              onClick={() => void runAction(() => startOnlineRoom({ data: session }))}
            >
              {busy ? "Starting…" : isFull ? "Start online draft" : `Waiting for ${room.maxPlayers - room.teams.length} more`}
            </button>
          ) : (
            <p className="mt-8 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Waiting for the host to start
            </p>
          )}
          {error && <p className="mt-4 text-sm font-medium text-destructive">{error}</p>}
          <button type="button" className="btn-ghost mt-3" onClick={onExit}>
            Leave room
          </button>
        </section>
      </div>
    );
  }

  return (
    <div>
      {roomLabel}
      {error && <p className="mb-4 text-sm font-medium text-destructive">{error}</p>}
      <DraftBoard
        state={room}
        canAct={room.turn === room.mySlot && room.status === "drafting"}
        busy={busy}
        onSpin={() => void runAction(() => spinOnlineRoom({ data: session }))}
        onPickPlayer={(playerId) =>
          void runAction(() => pickOnlineRoomPlayer({ data: { ...session, playerId } }))
        }
        actions={
          <button type="button" className="btn-ghost" onClick={onExit}>
            Leave room
          </button>
        }
      />
    </div>
  );
}
