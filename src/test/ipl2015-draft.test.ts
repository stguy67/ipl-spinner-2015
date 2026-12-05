import { describe, expect, it } from "vitest";
import { ALL_PLAYERS, FRANCHISES, FRANCHISE_BY_CODE } from "@/data/ipl2015";
import {
  PICKS_PER_TEAM,
  createInitialDraft,
  draftPlayer,
  hasDuplicateTeamName,
  isDraftComplete,
  spinFranchise,
} from "@/lib/draft";

describe("IPL 2015 squads & draft rules", () => {
  it("includes all 8 authentic 2015 franchises with unique players", () => {
    const codes = FRANCHISES.map((f) => f.code).sort();
    expect(codes).toEqual(["CSK", "DD", "KKR", "KXIP", "MI", "RCB", "RR", "SRH"]);
    expect(ALL_PLAYERS.length).toBe(202);
    const ids = new Set(ALL_PLAYERS.map((p) => p.id));
    expect(ids.size).toBe(ALL_PLAYERS.length);
    for (const f of FRANCHISES) {
      expect(f.logoUrl).toBeTruthy();
      expect(f.players.length).toBeGreaterThanOrEqual(22);
    }
  });

  it("prevents duplicate player picks across teams and advances turns", () => {
    let state = createInitialDraft(["Alpha", "Beta"]);
    const spun = spinFranchise(state, () => 0); // CSK
    expect(spun?.spunFranchise).toBe("CSK");

    const dhoni = FRANCHISE_BY_CODE.CSK.players.find((p) => p.name === "MS Dhoni");
    expect(dhoni).toBeDefined();

    const afterPick1 = draftPlayer(spun!, dhoni!.id);
    expect(afterPick1).not.toBeNull();
    expect(afterPick1!.teams[0]?.picks.map((p) => p.playerName)).toEqual(["MS Dhoni"]);
    expect(afterPick1!.turn).toBe(1);
    expect(afterPick1!.spunFranchise).toBeNull();

    // Beta spins CSK again and tries to draft MS Dhoni -> blocked
    const spun2 = spinFranchise(afterPick1!, () => 0);
    expect(spun2?.spunFranchise).toBe("CSK");
    expect(draftPlayer(spun2!, dhoni!.id)).toBeNull();

    // Beta drafts Suresh Raina -> succeeds
    const raina = FRANCHISE_BY_CODE.CSK.players.find((p) => p.name === "Suresh Raina");
    expect(raina).toBeDefined();
    const afterPick2 = draftPlayer(spun2!, raina!.id);
    expect(afterPick2?.teams[1]?.picks.map((p) => p.playerName)).toEqual(["Suresh Raina"]);
    expect(afterPick2?.turn).toBe(0);
  });

  it("rejects duplicate team names case-insensitively", () => {
    expect(hasDuplicateTeamName([{ name: "Mumbai XI" }], "  mumbai xi  ")).toBe(true);
    expect(hasDuplicateTeamName([{ name: "Mumbai XI" }], "Chennai XI")).toBe(false);
  });

  it("completes the draft once every team has 11 players", () => {
    let state = createInitialDraft(["Team 1", "Team 2"]);
    for (let round = 0; round < PICKS_PER_TEAM * 2; round++) {
      const spun = spinFranchise(state, () => (round % 8) / 8);
      expect(spun).not.toBeNull();
      const franchise = FRANCHISE_BY_CODE[spun!.spunFranchise!];
      const taken = new Set(state.teams.flatMap((t) => t.picks.map((p) => p.playerId)));
      const nextPlayer = franchise.players.find((p) => !taken.has(p.id));
      expect(nextPlayer).toBeDefined();
      const drafted = draftPlayer(spun!, nextPlayer!.id);
      expect(drafted).not.toBeNull();
      state = drafted!;
    }
    expect(isDraftComplete(state.teams)).toBe(true);
    expect(spinFranchise(state)).toBeNull();
  });
});