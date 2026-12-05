import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { DraftBoard } from "@/components/DraftBoard";
import { ALL_PLAYERS, FRANCHISES, type FranchiseCode } from "@/data/ipl2015";
import {
  DRAFT_STORAGE_KEY,
  PICKS_PER_TEAM,
  createInitialDraft,
  draftPlayer,
  hasDuplicateTeamName,
  isDraftComplete,
  spinFranchise,
  type DraftState,
} from "@/lib/draft";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IPL Spinner 2015 — Draft the 8 IPL 2015 Franchises" },
      {
        name: "description",
        content:
          "Spin across all 8 authentic IPL 2015 franchises and draft your Playing XI from all 202 verified 2015 squad players.",
      },
      { property: "og:title", content: "IPL Spinner 2015 — Draft the 8 IPL 2015 Franchises" },
      {
        property: "og:description",
        content:
          "Spin across all 8 authentic IPL 2015 franchises and draft your Playing XI from all 202 verified 2015 squad players.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-6 sm:py-12">
      <header className="mb-8 flex items-end justify-between border-b-2 border-foreground pb-4">
        <a href="/" className="leading-none">
          <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            Cricket Arcade
          </span>
          <span className="font-display text-3xl uppercase sm:text-4xl">IPL Spinner 2015</span>
        </a>
        <span className="hidden text-xs font-bold uppercase tracking-widest text-muted-foreground sm:block">
          8 IPL 2015 Franchises
        </span>
      </header>
      {children}
    </main>
  );
}

function Index() {
  const [playerCount, setPlayerCount] = useState(2);
  const [teamNames, setTeamNames] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<DraftState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [commissionerMode, setCommissionerMode] = useState(false);
  const [commissionerName, setCommissionerName] = useState("Absarㅤ");
  const [priorityOrder, setPriorityOrder] = useState<FranchiseCode[]>(["CSK", "MI", "SRH", "RCB", "RR", "KKR", "DD", "KXIP"]);
  const [selectedFranchises, setSelectedFranchises] = useState<FranchiseCode[]>(FRANCHISES.map((f) => f.code));
  const [excludeUnselected, setExcludeUnselected] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as DraftState;
        if (Array.isArray(parsed.teams) && parsed.teams.length >= 2) {
          setDraft(parsed);
        }
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (draft) {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
      } else {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch {
      // ignore storage quota errors
    }
  }, [draft, hydrated]);

  const startDraft = () => {
    const names: string[] = [];
    for (let i = 0; i < playerCount; i++) {
      const name = teamNames[i]?.trim() || `Team ${i + 1}`;
      if (hasDuplicateTeamName(names.map((n) => ({ name: n })), name)) {
        setError(`Team names must be different ("${name}" is used twice).`);
        return;
      }
      names.push(name);
    }
    setError("");
    const config = commissionerMode
      ? {
          commissionerName: commissionerName.trim() || "Commissioner",
          priorityOrder,
          selectedFranchises,
          excludeUnselected,
        }
      : undefined;
    if (config && config.excludeUnselected && config.selectedFranchises.length === 0) {
      setError("Select at least one franchise for the spinner.");
      return;
    }
    setDraft(createInitialDraft(names, config));
  };

  if (draft) {
    const done = isDraftComplete(draft.teams);
    return (
      <Shell>
        <DraftBoard
          state={draft}
          onSpin={() => {
            const next = spinFranchise(draft);
            if (next) setDraft(next);
          }}
          onPickPlayer={(playerId) => {
            const next = draftPlayer(draft, playerId);
            if (next) setDraft(next);
          }}
          actions={
            <button
              type="button"
              className={done ? "btn-primary min-w-44" : "btn-ghost"}
              onClick={() => setDraft(null)}
            >
              {done ? "New game" : "Quit"}
            </button>
          }
        />
      </Shell>
    );
  }

  return (
    <Shell>
      <section className="mb-10">
        <h1 className="font-display text-5xl uppercase leading-[0.9] sm:text-7xl">
          Spin.
          <br />
          Draft.
          <br />
          Dominate.
        </h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          Eight IPL 2015 franchises. {ALL_PLAYERS.length} verified players. Every team spins{" "}
          {PICKS_PER_TEAM} times — no duplicate players. Play with 2–4 teams.
        </p>
        <div className="mt-6 flex -space-x-2 overflow-hidden">
          {FRANCHISES.map((f) => (
            <div
              key={f.code}
              title={f.name}
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-foreground bg-card p-1 sm:h-11 sm:w-11"
            >
              <img src={f.logoUrl} alt={f.name} className="h-full w-full object-contain" />
            </div>
          ))}
        </div>
      </section>

      <div className="space-y-6">
        <div>
          <p className="label">Players</p>
          <div className="grid grid-cols-3 gap-2">
            {[2, 3, 4].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setPlayerCount(count)}
                className={playerCount === count ? "btn-primary" : "btn-ghost"}
              >
                {count}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{PICKS_PER_TEAM} players per team</p>
        </div>

        <div className="space-y-2">
          <p className="label">Team names</p>
          {Array.from({ length: playerCount }, (_, idx) => (
            <input
              key={idx}
              className="field"
              value={teamNames[idx] ?? ""}
              placeholder={`Team ${idx + 1}`}
              maxLength={20}
              onChange={(e) =>
                setTeamNames((prev) => prev.map((v, i) => (i === idx ? e.target.value : v)))
              }
            />
          ))}
        </div>

        <section className="overflow-hidden rounded-2xl border-2 border-foreground bg-card">
          <button
            type="button"
            onClick={() => setCommissionerMode((value) => !value)}
            className="flex w-full items-center justify-between gap-3 p-4 text-left"
          >
            <span>
              <span className="block text-sm font-bold uppercase tracking-wider">Commissioner mod</span>
              <span className="mt-1 block text-xs text-muted-foreground">Custom franchise odds and an optional restricted spinner pool</span>
            </span>
            <span className={commissionerMode ? "rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground" : "rounded-full bg-muted px-3 py-1 text-xs font-bold"}>
              {commissionerMode ? "ON" : "OFF"}
            </span>
          </button>
          {commissionerMode && (
            <div className="space-y-4 border-t-2 border-border p-4">
              <div>
                <label className="label" htmlFor="commissioner-name">Commissioner name</label>
                <input id="commissioner-name" className="field" value={commissionerName} maxLength={24} onChange={(e) => setCommissionerName(e.target.value)} />
                <p className="mt-1 text-xs text-muted-foreground">Local display label only; this is not account authentication.</p>
              </div>
              <div>
                <p className="label">Preferred franchises · priority order</p>
                <p className="mb-3 text-xs text-muted-foreground">Move teams up or down. Higher positions receive higher spinner odds.</p>
                <div className="space-y-2">
                  {priorityOrder.map((code, idx) => {
                    const franchise = FRANCHISES.find((f) => f.code === code)!;
                    const selected = selectedFranchises.includes(code);
                    return (
                      <div key={code} className="flex items-center gap-2 rounded-xl border border-border bg-background p-2">
                        <span className="w-6 text-center text-xs font-bold text-muted-foreground">{idx + 1}</span>
                        <img src={franchise.logoUrl} alt="" className="h-8 w-8 object-contain" />
                        <span className="min-w-0 flex-1 truncate text-sm font-bold">{franchise.name}</span>
                        <button type="button" aria-label={`Move ${franchise.name} up`} disabled={idx === 0} onClick={() => setPriorityOrder((current) => { const next = [...current]; [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]]; return next; })} className="btn-ghost !min-h-8 !px-2">↑</button>
                        <button type="button" aria-label={`Move ${franchise.name} down`} disabled={idx === priorityOrder.length - 1} onClick={() => setPriorityOrder((current) => { const next = [...current]; [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]]; return next; })} className="btn-ghost !min-h-8 !px-2">↓</button>
                        <button type="button" onClick={() => setSelectedFranchises((current) => selected ? current.filter((item) => item !== code) : [...current, code])} className={selected ? "btn-primary !min-h-8 !px-2 text-xs" : "btn-ghost !min-h-8 !px-2 text-xs"}>
                          {selected ? "Included" : "Excluded"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
              <label className="flex items-start gap-3 rounded-xl bg-muted/60 p-3 text-sm">
                <input type="checkbox" checked={excludeUnselected} onChange={(e) => setExcludeUnselected(e.target.checked)} className="mt-1" />
                <span><span className="font-bold">Only spin selected franchises</span><span className="mt-1 block text-xs text-muted-foreground">When off, all eight remain eligible; selected teams still receive priority weighting.</span></span>
              </label>
              <p className="text-xs text-muted-foreground">Commissioner settings are shown in this draft and affect only this modded copy. This is a local draft mode, not a hidden multiplayer control.</p>
            </div>
          )}
        </section>

        {error && <p className="text-sm font-medium text-destructive">{error}</p>

        <button type="button" className="btn-primary w-full" onClick={startDraft}>
          Start draft
        </button>
      </div>
    </Shell>
  );
}
