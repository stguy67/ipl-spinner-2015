import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Download } from "lucide-react";
import {
  FRANCHISES,
  FRANCHISE_BY_CODE,
  ROLE_SHORT,
  type FranchiseCode,
  type PlayerRole,
} from "@/data/ipl2015";
import {
  PICKS_PER_TEAM,
  getDraftedPlayerMap,
  isDraftComplete,
  type DraftState,
} from "@/lib/draft";
import { generateDraftSummaryPng } from "@/lib/summary-image";
import { SquadModal } from "./SquadModal";

const ROLE_FILTERS: Array<"ALL" | PlayerRole> = [
  "ALL",
  "Batsman",
  "Wicket-keeper",
  "All-rounder",
  "Bowler",
];

function useSpinRoll(target: FranchiseCode | null, spinCount: number) {
  const [shown, setShown] = useState<FranchiseCode | null>(target);
  const [settledCount, setSettledCount] = useState(spinCount);
  const firstMount = useRef(true);

  useEffect(() => {
    if (firstMount.current) {
      firstMount.current = false;
      setShown(target);
      setSettledCount(spinCount);
      return;
    }
    if (!target) {
      setSettledCount(spinCount);
      return;
    }
    let ticks = 0;
    const id = window.setInterval(() => {
      const randomFranchise = FRANCHISES[Math.floor(Math.random() * FRANCHISES.length)];
      if (randomFranchise) setShown(randomFranchise.code);
      ticks += 1;
      if (ticks > 16) {
        window.clearInterval(id);
        setShown(target);
        setSettledCount(spinCount);
      }
    }, 65);
    return () => window.clearInterval(id);
  }, [spinCount, target]);

  return {
    shown,
    rolling: !firstMount.current && settledCount !== spinCount && target !== null,
  };
}

interface DraftBoardProps {
  state: DraftState;
  onSpin: () => void;
  onPickPlayer: (playerId: string) => void;
  actions: ReactNode;
  canAct?: boolean;
  busy?: boolean;
}

export function DraftBoard({
  state,
  onSpin,
  onPickPlayer,
  actions,
  canAct = true,
  busy = false,
}: DraftBoardProps) {
  const { shown, rolling } = useSpinRoll(state.spunFranchise, state.spinCount);
  const [roleFilter, setRoleFilter] = useState<"ALL" | PlayerRole>("ALL");
  const [query, setQuery] = useState("");
  const [inspectCode, setInspectCode] = useState<FranchiseCode | null>(null);
  const [summaryPng, setSummaryPng] = useState<string | null>(null);

  const done = isDraftComplete(state.teams);
  const activeTeam = state.teams[state.turn];
  const draftedBy = useMemo(() => getDraftedPlayerMap(state.teams), [state.teams]);

  const landedFranchise =
    state.spunFranchise && !rolling ? FRANCHISE_BY_CODE[state.spunFranchise] : null;
  const displayFranchise = shown ? FRANCHISE_BY_CODE[shown] : null;

  useEffect(() => {
    setRoleFilter("ALL");
    setQuery("");
  }, [state.spinCount, state.spunFranchise]);

  useEffect(() => {
    if (!done) {
      setSummaryPng(null);
      return;
    }
    let cancelled = false;
    generateDraftSummaryPng(state.teams)
      .then((url) => {
        if (!cancelled) setSummaryPng(url);
      })
      .catch(() => {
        if (!cancelled) setSummaryPng(null);
      });
    return () => {
      cancelled = true;
    };
  }, [done, state.teams]);

  const downloadSummary = () => {
    if (!summaryPng) return;
    const a = document.createElement("a");
    a.href = summaryPng;
    a.download = "ipl-spinner-2015-summary.png";
    a.click();
  };

  const filteredSquad = useMemo(() => {
    if (!landedFranchise) return [];
    const q = query.trim().toLowerCase();
    return landedFranchise.players.filter((p) => {
      if (roleFilter !== "ALL" && p.role !== roleFilter) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [landedFranchise, roleFilter, query]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border-2 border-foreground bg-card p-6 text-center shadow-hard sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
          {done ? "Draft complete" : `${activeTeam?.name ?? ""} on strike`}
        </p>

        {!done ? (
          <>
            <div className="mx-auto my-6 flex h-28 w-40 items-center justify-center overflow-hidden rounded-xl border-2 border-foreground bg-muted p-3 sm:h-36 sm:w-52">
              {displayFranchise ? (
                <img
                  src={displayFranchise.logoUrl}
                  alt={displayFranchise.name}
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="font-display text-5xl text-muted-foreground">?</span>
              )}
            </div>

            <p
              className={`font-display text-4xl uppercase leading-none sm:text-6xl ${
                rolling ? "text-muted-foreground" : ""
              }`}
            >
              {displayFranchise ? displayFranchise.name : "Spin it"}
            </p>
          </>
        ) : (
          <p className="mt-3 font-display text-4xl uppercase leading-none sm:text-6xl">
            All Squads Locked
          </p>
        )}

        {!landedFranchise && (
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {!done && (
              <button
                type="button"
                onClick={onSpin}
                disabled={rolling || !canAct || busy}
                className="btn-primary min-w-44"
              >
                {rolling
                  ? "Spinning…"
                  : !canAct
                    ? `Waiting for ${activeTeam?.name ?? "next team"}`
                    : busy
                      ? "Spinning…"
                      : "Spin"}
              </button>
            )}
            {done && summaryPng && (
              <button type="button" onClick={downloadSummary} className="btn-primary gap-2">
                <Download className="h-4 w-4" />
                Download PNG
              </button>
            )}
            {actions}
          </div>
        )}

        {done && summaryPng && (
          <div className="mt-8 border-t-2 border-border pt-6 text-left">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Draft summary image (PNG)
              </p>
              <span className="text-xs text-muted-foreground">Ready to save & share</span>
            </div>
            <div className="overflow-hidden rounded-xl border-2 border-foreground bg-background">
              <img
                src={summaryPng}
                alt="IPL Spinner 2015 Draft Summary"
                className="block w-full h-auto"
              />
            </div>
          </div>
        )}

        {landedFranchise && !done && (
          <div className="mt-8 border-t-2 border-border pt-6 text-left">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Select 1 player from {landedFranchise.code} 2015 squad
              </p>
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-bold">
                {landedFranchise.players.filter((p) => !draftedBy.has(p.id)).length} available
              </span>
            </div>

            {!canAct && (
              <p className="mb-3 rounded-xl border-2 border-dashed border-border px-3 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {activeTeam?.name ?? "The active team"} is picking…
              </p>
            )}

            <div className="mb-3 flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${landedFranchise.code} 2015 players…`}
                className="field h-10 text-sm"
              />
              <div className="flex flex-wrap gap-1">
                {ROLE_FILTERS.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setRoleFilter(role)}
                    className={`rounded-lg border-2 px-2.5 py-1 text-xs font-bold uppercase tracking-wider transition-colors ${
                      roleFilter === role
                        ? "border-foreground bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-foreground"
                    }`}
                  >
                    {role === "ALL" ? "All" : ROLE_SHORT[role]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid max-h-72 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {filteredSquad.map((player) => {
                const owner = draftedBy.get(player.id);
                return (
                  <button
                    key={player.id}
                    type="button"
                    disabled={Boolean(owner) || !canAct || busy}
                    onClick={() => onPickPlayer(player.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-2.5 text-left transition-all ${
                      owner
                        ? "cursor-not-allowed border-border bg-muted/60 opacity-60"
                        : "cursor-pointer border-border bg-background hover:-translate-y-0.5 hover:border-foreground hover:shadow-hard"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className={`truncate text-sm font-bold ${owner ? "line-through" : ""}`}>
                        {player.name}
                        {player.captain ? " (C)" : ""}
                      </p>
                      <p className="truncate text-[11px] font-medium text-muted-foreground">
                        {owner ? `Drafted by ${owner}` : player.role}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {player.overseas && (
                        <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-bold uppercase">
                          OS
                        </span>
                      )}
                      <span className="rounded border border-foreground/30 px-1.5 py-0.5 text-[10px] font-bold uppercase">
                        {ROLE_SHORT[player.role]}
                      </span>
                    </div>
                  </button>
                );
              })}
              {filteredSquad.length === 0 && (
                <p className="col-span-full py-4 text-center text-sm text-muted-foreground">
                  No matching players in {landedFranchise.name} 2015 squad.
                </p>
              )}
            </div>

            <div className="mt-4 flex justify-end">{actions}</div>
          </div>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {state.teams.map((team, idx) => (
          <div
            key={team.name}
            className={`rounded-xl border-2 p-4 transition-colors ${
              idx === state.turn && !done
                ? "border-foreground bg-card shadow-hard"
                : "border-border bg-card"
            }`}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="truncate font-display text-xl uppercase">{team.name}</h2>
              <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs font-bold">
                {team.picks.length}/{PICKS_PER_TEAM}
              </span>
            </div>
            <ul className="space-y-1.5">
              {team.picks.length > 0 ? (
                team.picks.map((pick) => {
                  const f = FRANCHISE_BY_CODE[pick.franchiseCode];
                  return (
                    <li key={pick.playerId} className="flex items-center justify-between gap-2 text-sm font-medium">
                      <span className="flex min-w-0 items-center gap-2">
                        <img
                          src={f.logoUrl}
                          alt={f.code}
                          title={f.name}
                          className="h-5 w-5 shrink-0 rounded-sm border border-border bg-muted/40 object-contain p-0.5"
                        />
                        <span className="truncate">{pick.playerName}</span>
                      </span>
                      <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted-foreground">
                        {ROLE_SHORT[pick.role]}
                      </span>
                    </li>
                  );
                })
              ) : (
                <li className="text-sm text-muted-foreground">No players yet</li>
              )}
            </ul>
          </div>
        ))}
      </div>

      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Pool · all {FRANCHISES.length} IPL 2015 franchises (tap to view squad)
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FRANCHISES.map((f) => {
            const left = f.players.filter((p) => !draftedBy.has(p.id)).length;
            return (
              <button
                key={f.code}
                type="button"
                onClick={() => setInspectCode(f.code)}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-border px-2.5 py-2 text-left text-xs font-medium transition-colors hover:border-foreground hover:bg-muted/50"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <img src={f.logoUrl} alt={f.name} className="h-5 w-5 shrink-0 object-contain" />
                  <span className="truncate font-bold">{f.code}</span>
                </span>
                <span className="shrink-0 text-[11px] text-muted-foreground">{left}</span>
              </button>
            );
          })}
        </div>
      </div>

      {inspectCode && (
        <SquadModal code={inspectCode} draftedBy={draftedBy} onClose={() => setInspectCode(null)} />
      )}
    </div>
  );
}