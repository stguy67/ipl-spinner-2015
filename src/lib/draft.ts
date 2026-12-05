import {
  FRANCHISES,
  FRANCHISE_BY_CODE,
  type FranchiseCode,
  type PlayerRole,
  type SquadPlayer,
} from "@/data/ipl2015";

export const PICKS_PER_TEAM = 11;
export const DRAFT_STORAGE_KEY = "ipl-spinner-2015-draft-v1";

export interface DraftPick {
  playerId: string;
  playerName: string;
  role: PlayerRole;
  franchiseCode: FranchiseCode;
  overseas: boolean;
  captain?: boolean;
}

export interface DraftTeam {
  name: string;
  picks: DraftPick[];
}

export interface CommissionerConfig {
  commissionerName: string;
  priorityOrder: FranchiseCode[];
  selectedFranchises: FranchiseCode[];
  excludeUnselected: boolean;
}

export interface DraftState {
  teams: DraftTeam[];
  turn: number;
  spunFranchise: FranchiseCode | null;
  spinCount: number;
  commissionerConfig?: CommissionerConfig;
}

export function hasDuplicateTeamName(teams: { name: string }[], name: string): boolean {
  const normalized = name.trim().toLowerCase();
  return teams.some((t) => t.name.trim().toLowerCase() === normalized);
}

export function isDraftComplete(teams: DraftTeam[]): boolean {
  return teams.length > 0 && teams.every((t) => t.picks.length >= PICKS_PER_TEAM);
}

export function getDraftedPlayerMap(teams: DraftTeam[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const team of teams) {
    for (const pick of team.picks) {
      map.set(pick.playerId, team.name);
    }
  }
  return map;
}

export function getAvailablePlayersForFranchise(
  code: FranchiseCode,
  teams: DraftTeam[],
): SquadPlayer[] {
  const drafted = getDraftedPlayerMap(teams);
  return FRANCHISE_BY_CODE[code].players.filter((p) => !drafted.has(p.id));
}

export function getAvailableFranchises(teams: DraftTeam[]): FranchiseCode[] {
  const drafted = getDraftedPlayerMap(teams);
  return FRANCHISES.filter((f) => f.players.some((p) => !drafted.has(p.id))).map((f) => f.code);
}

export function createInitialDraft(
  teamNames: string[],
  commissionerConfig?: CommissionerConfig,
): DraftState {
  return {
    teams: teamNames.map((name) => ({ name, picks: [] })),
    turn: 0,
    spunFranchise: null,
    spinCount: 0,
    ...(commissionerConfig ? { commissionerConfig } : {}),
  };
}

export function spinFranchise(
  state: DraftState,
  rng: () => number = Math.random,
): DraftState | null {
  if (isDraftComplete(state.teams) || state.spunFranchise !== null) return null;
  const available = getAvailableFranchises(state.teams);
  const config = state.commissionerConfig;
  const eligible = config?.excludeUnselected
    ? available.filter((code) => config.selectedFranchises.includes(code))
    : available;
  if (eligible.length === 0) return null;

  // Priority order is transparent weighting: earlier selected franchises
  // receive higher odds. Unselected franchises retain a baseline weight
  // unless the commissioner explicitly excludes them.
  const weighted = eligible.map((code) => {
    const rank = config?.priorityOrder.indexOf(code) ?? -1;
    const weight = rank >= 0 ? config!.priorityOrder.length - rank : 1;
    return { code, weight: Math.max(1, weight) };
  });
  const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
  let ticket = rng() * totalWeight;
  let chosen = weighted[weighted.length - 1]?.code;
  for (const item of weighted) {
    ticket -= item.weight;
    if (ticket < 0) {
      chosen = item.code;
      break;
    }
  }
  if (!chosen) return null;
  return {
    ...state,
    spunFranchise: chosen,
    spinCount: state.spinCount + 1,
  };
}

export function draftPlayer(state: DraftState, playerId: string): DraftState | null {
  if (isDraftComplete(state.teams) || state.spunFranchise === null) return null;
  const franchise = FRANCHISE_BY_CODE[state.spunFranchise];
  const player = franchise.players.find((p) => p.id === playerId);
  if (!player) return null;

  const drafted = getDraftedPlayerMap(state.teams);
  if (drafted.has(player.id)) return null;

  const pick: DraftPick = {
    playerId: player.id,
    playerName: player.name,
    role: player.role,
    franchiseCode: player.franchiseCode,
    overseas: player.overseas,
    ...(player.captain ? { captain: true } : {}),
  };

  const teams = state.teams.map((team, idx) =>
    idx === state.turn ? { ...team, picks: [...team.picks, pick] } : team,
  );

  return {
    teams,
    turn: (state.turn + 1) % teams.length,
    spunFranchise: null,
    spinCount: state.spinCount,
  };
}