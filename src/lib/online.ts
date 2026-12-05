import type { DraftState } from "@/lib/draft";

export const ONLINE_SESSION_KEY = "ipl-spinner-2015-online-v1";

export type OnlineRoomStatus = "waiting" | "drafting" | "complete";

export interface OnlineRoomState extends DraftState {
  code: string;
  status: OnlineRoomStatus;
  maxPlayers: number;
  mySlot: number;
}

export interface OnlineSession {
  code: string;
  token: string;
}

export interface OnlineSessionResult {
  session: OnlineSession;
  room: OnlineRoomState;
}

const ERROR_MESSAGES: Record<string, string> = {
  ROOM_NOT_FOUND: "That room code does not exist. Check the code and try again.",
  ROOM_FULL: "That room is already full.",
  DRAFT_ALREADY_STARTED: "That draft has already started.",
  NAME_ALREADY_USED: "That team name is already used in this room.",
  WAITING_FOR_PLAYERS: "The draft can start when every player has joined.",
  ONLY_HOST_CAN_START: "Only the room host can start the draft.",
  NOT_YOUR_TURN: "Wait for your turn.",
  PLAYER_ALREADY_DRAFTED: "That player has already been drafted.",
  PLAYER_NOT_IN_SPUN_FRANCHISE: "Pick a player from the franchise shown on the spinner.",
  SPIN_REQUIRED: "Spin before selecting a player.",
  PLAYER_SELECTION_REQUIRED: "Select a player before spinning again.",
  DRAFT_NOT_ACTIVE: "This draft is not active.",
  INVALID_NAME: "Enter a team name between 1 and 20 characters.",
};

export function friendlyOnlineError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  const code = Object.keys(ERROR_MESSAGES).find((key) => message.includes(key));
  return code ? ERROR_MESSAGES[code]! : "Could not sync the room. Check your connection and try again.";
}
