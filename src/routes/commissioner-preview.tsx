import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  Check,
  LockKeyhole,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Users,
  X,
} from "lucide-react";
import { FRANCHISES, type FranchiseCode } from "@/data/ipl2015";

export const Route = createFileRoute("/commissioner-preview")({
  head: () => ({
    meta: [
      { title: "Commissioner Setup Preview · IPL Spinner 2015" },
      { name: "description", content: "Preview the IPL Spinner 2015 commissioner setup." },
    ],
  }),
  component: CommissionerPreview,
});

const INITIAL_ORDER: FranchiseCode[] = ["CSK", "MI", "SRH", "RCB", "RR", "KKR", "DD", "KXIP"];

function CommissionerPreview() {
  const [order, setOrder] = useState<FranchiseCode[]>(INITIAL_ORDER);
  const [enabled, setEnabled] = useState<FranchiseCode[]>(INITIAL_ORDER);
  const [excludeOthers, setExcludeOthers] = useState(true);
  const [hasSpun, setHasSpun] = useState(false);
  const [winner, setWinner] = useState<FranchiseCode | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  const selectedFranchises = useMemo(
    () => order.filter((code) => enabled.includes(code)),
    [order, enabled],
  );
  const players = useMemo(
    () =>
      FRANCHISES.flatMap((franchise) =>
        franchise.players.map((player) => ({ ...player, franchiseName: franchise.name })),
      ).filter((player) => {
        const q = search.trim().toLowerCase();
        return !q || player.name.toLowerCase().includes(q) || player.franchiseName.toLowerCase().includes(q);
      }),
    [search],
  );
  const pickedPlayers = players.filter((player) => picked.includes(player.id));

  const move = (code: FranchiseCode, direction: -1 | 1) => {
    setOrder((current) => {
      const index = current.indexOf(code);
      const nextIndex = index + direction;
      if (index < 0 || nextIndex < 0 || nextIndex >= current.length) return current;
      const copy = [...current];
      [copy[index], copy[nextIndex]] = [copy[nextIndex]!, copy[index]!];
      return copy;
    });
  };

  const toggleFranchise = (code: FranchiseCode) => {
    setEnabled((current) =>
      current.includes(code) ? current.filter((item) => item !== code) : [...current, code],
    );
    setWinner(null);
    setHasSpun(false);
  };

  const spinPreview = () => {
    const pool = selectedFranchises.length
      ? selectedFranchises
      : excludeOthers
        ? []
        : INITIAL_ORDER;
    if (!pool.length) return;
    const chosen = pool[Math.floor(Math.random() * pool.length)]!;
    setWinner(chosen);
    setHasSpun(true);
  };

  const reset = () => {
    setOrder(INITIAL_ORDER);
    setEnabled(INITIAL_ORDER);
    setExcludeOthers(true);
    setHasSpun(false);
    setWinner(null);
    setPicked([]);
    setSearch("");
  };

  const togglePlayer = (id: string) => {
    setPicked((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : current.length < 11
          ? [...current, id]
          : current,
    );
  };

  const winningFranchise = winner ? FRANCHISES.find((f) => f.code === winner) : null;

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-6 sm:py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-foreground pb-4">
        <a href="/" className="leading-none">
          <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            Cricket Arcade · Preview
          </span>
          <span className="font-display text-3xl uppercase sm:text-4xl">IPL Spinner 2015</span>
        </a>
        <span className="rounded-full border border-border px-3 py-1 text-xs font-bold uppercase tracking-wider">
          Commissioner setup
        </span>
      </header>

      <section className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
          Multiplayer · pre-spin configuration
        </p>
        <h1 className="mt-2 font-display text-5xl uppercase leading-[0.92] sm:text-7xl">
          Set the wheel.
          <br />
          Then spin.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          Choose the franchises eligible for the spinner and arrange your preference order before the room starts.
          This is an interactive preview sandbox; it does not change a live multiplayer room.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-5">
          <div className="rounded-2xl border-2 border-foreground bg-card p-5 shadow-hard sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Step 01</p>
                <h2 className="mt-1 font-display text-3xl uppercase">Franchise priority</h2>
                <p className="mt-1 text-sm text-muted-foreground">Toggle teams on/off, then move them into your preferred order.</p>
              </div>
              <div className="rounded-xl bg-muted p-3"><Users className="h-5 w-5" /></div>
            </div>

            <div className="mt-5 space-y-2">
              {order.map((code, index) => {
                const franchise = FRANCHISES.find((f) => f.code === code)!;
                const active = enabled.includes(code);
                return (
                  <div key={code} className={`flex items-center gap-3 rounded-xl border-2 p-3 transition-colors ${active ? "border-foreground bg-background" : "border-border bg-muted/40 opacity-60"}`}>
                    <span className="w-6 text-center font-display text-xl text-muted-foreground">{index + 1}</span>
                    <img src={franchise.logoUrl} alt="" className="h-10 w-10 shrink-0 object-contain" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{franchise.name}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{franchise.code}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Move ${franchise.name} up`}
                      disabled={index === 0}
                      onClick={() => move(code, -1)}
                      className="rounded-lg border border-border p-2 disabled:opacity-25"
                    ><ArrowUp className="h-4 w-4" /></button>
                    <button
                      type="button"
                      aria-label={`Move ${franchise.name} down`}
                      disabled={index === order.length - 1}
                      onClick={() => move(code, 1)}
                      className="rounded-lg border border-border p-2 disabled:opacity-25"
                    ><ArrowDown className="h-4 w-4" /></button>
                    <button
                      type="button"
                      aria-label={`${active ? "Exclude" : "Include"} ${franchise.name}`}
                      onClick={() => toggleFranchise(code)}
                      className={`rounded-lg p-2 ${active ? "bg-foreground text-background" : "border border-border"}`}
                    >{active ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}</button>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-border p-3">
              <input
                id="exclude-others"
                type="checkbox"
                checked={excludeOthers}
                onChange={(event) => setExcludeOthers(event.target.checked)}
                className="mt-1 h-4 w-4 accent-current"
              />
              <label htmlFor="exclude-others" className="cursor-pointer">
                <span className="block text-sm font-bold">Exclude unselected franchises</span>
                <span className="block text-xs text-muted-foreground">
                  Only checked franchises can appear on the spinner.
                </span>
              </label>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              {enabled.length} of 8 franchises enabled · order is used for the preference list, not as a guaranteed result.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-foreground bg-card p-5 shadow-hard sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Step 02</p>
                <h2 className="mt-1 font-display text-3xl uppercase">Spin preview</h2>
              </div>
              <div className="rounded-xl bg-muted p-3"><Shuffle className="h-5 w-5" /></div>
            </div>
            <div className="mt-5 rounded-xl border-2 border-dashed border-border bg-muted/30 p-6 text-center">
              {winningFranchise ? (
                <>
                  <img src={winningFranchise.logoUrl} alt={winningFranchise.name} className="mx-auto h-20 w-20 object-contain" />
                  <p className="mt-3 font-display text-3xl uppercase">{winningFranchise.name}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">Preview result</p>
                </>
              ) : (
                <>
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-border bg-card">
                    <Shuffle className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="mt-3 font-display text-2xl uppercase">Ready when you are</p>
                  <p className="mt-1 text-xs text-muted-foreground">The preview spin draws from your enabled franchises.</p>
                </>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={spinPreview} disabled={enabled.length === 0 && excludeOthers} className="btn-primary flex-1">
                {hasSpun ? "Spin again" : "Spin preview"}
              </button>
              <button type="button" onClick={reset} className="btn-ghost gap-2"><RotateCcw className="h-4 w-4" /> Reset</button>
            </div>
            {enabled.length === 0 && excludeOthers && (
              <p className="mt-3 text-sm font-medium text-destructive">Enable at least one franchise to spin.</p>
            )}
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border-2 border-foreground bg-card p-5 shadow-hard sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-muted p-3"><LockKeyhole className="h-5 w-5" /></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Commissioner tools</p>
                <h2 className="font-display text-2xl uppercase">Sandbox player picks</h2>
              </div>
            </div>
            <div className="mt-4 rounded-xl border border-border bg-muted/30 p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">Practice XI</span>
                <span className="font-display text-xl">{picked.length}/11</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-foreground transition-all" style={{ width: `${(picked.length / 11) * 100}%` }} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Test player selection here. These picks stay in this browser preview only.</p>
            </div>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search 2015 squad players…"
              className="field mt-4"
            />
            <div className="mt-3 max-h-[420px] space-y-2 overflow-y-auto pr-1">
              {players.slice(0, 70).map((player) => {
                const active = picked.includes(player.id);
                return (
                  <button
                    type="button"
                    key={player.id}
                    onClick={() => togglePlayer(player.id)}
                    disabled={!active && picked.length >= 11}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left ${active ? "border-foreground bg-muted" : "border-border hover:bg-muted/60"} disabled:opacity-40`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold">{player.name}</span>
                      <span className="block truncate text-[10px] uppercase tracking-wider text-muted-foreground">{player.franchiseName} · {player.role}</span>
                    </span>
                    <span className="shrink-0">{active ? <Check className="h-4 w-4" /> : <span className="text-xs text-muted-foreground">ADD</span>}</span>
                  </button>
                );
              })}
              {players.length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">No matching players.</p>}
            </div>
            {picked.length > 0 && (
              <button type="button" onClick={() => setPicked([])} className="btn-ghost mt-3 w-full">Clear practice XI</button>
            )}
          </div>

          <div className="rounded-2xl border border-border bg-muted/30 p-4">
            <div className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="h-4 w-4" /> Fair-play note</div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              This is a local preview only. For a real multiplayer room, the host's eligible-franchise rules should be shown to everyone before the first spin. Private sandbox picks never alter another player's live draft.
            </p>
          </div>
        </aside>
      </section>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground">
        <span>IPL Spinner 2015 · Commissioner preview</span>
        <a href="/" className="font-bold text-foreground underline underline-offset-4">Back to spinner</a>
      </footer>
    </main>
  );
}
