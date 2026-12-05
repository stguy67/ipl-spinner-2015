import { useState } from "react";
import { friendlyOnlineError, type OnlineSessionResult } from "@/lib/online";
import { createOnlineRoom, joinOnlineRoom } from "@/lib/online.functions";

interface OnlineSetupProps {
  initialCode?: string;
  onEnter: (result: OnlineSessionResult) => void;
}

export function OnlineSetup({ initialCode = "", onEnter }: OnlineSetupProps) {
  const [tab, setTab] = useState<"create" | "join">(initialCode ? "join" : "create");
  const [name, setName] = useState("");
  const [maxPlayers, setMaxPlayers] = useState<2 | 3 | 4>(2);
  const [code, setCode] = useState(initialCode);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const teamName = name.trim();
    if (!teamName) {
      setError("Enter your team name.");
      return;
    }
    const roomCode = code.trim().toUpperCase();
    if (tab === "join" && !/^[A-Z2-9]{6}$/.test(roomCode)) {
      setError("Room codes are 6 letters or numbers.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result =
        tab === "create"
          ? await createOnlineRoom({ data: { name: teamName, maxPlayers } })
          : await joinOnlineRoom({ data: { code: roomCode, name: teamName } });
      onEnter(result);
    } catch (err) {
      setError(friendlyOnlineError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className={tab === "create" ? "btn-primary" : "btn-ghost"}
          onClick={() => setTab("create")}
        >
          Create room
        </button>
        <button
          type="button"
          className={tab === "join" ? "btn-primary" : "btn-ghost"}
          onClick={() => setTab("join")}
        >
          Join room
        </button>
      </div>

      <div className="space-y-2">
        <p className="label">Your team name</p>
        <input
          className="field"
          value={name}
          placeholder="e.g. Chepauk Kings"
          maxLength={20}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {tab === "create" ? (
        <div>
          <p className="label">Players in room</p>
          <div className="grid grid-cols-3 gap-2">
            {([2, 3, 4] as const).map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setMaxPlayers(count)}
                className={maxPlayers === count ? "btn-primary" : "btn-ghost"}
              >
                {count}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            You'll get a room code to share with friends on their own phones.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="label">Room code</p>
          <input
            className="field uppercase tracking-[0.3em]"
            value={code}
            placeholder="ABC234"
            maxLength={6}
            autoCapitalize="characters"
            onChange={(e) => setCode(e.target.value.toUpperCase())}
          />
        </div>
      )}

      {error && <p className="text-sm font-medium text-destructive">{error}</p>}

      <button type="button" className="btn-primary w-full" disabled={busy} onClick={submit}>
        {busy ? "Connecting…" : tab === "create" ? "Create online room" : "Join room"}
      </button>
    </div>
  );
}
