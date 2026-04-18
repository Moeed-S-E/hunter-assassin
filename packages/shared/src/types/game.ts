export type Role = 'assassin' | 'hunter' | 'civilian' | null;
export type ActionType = 'strike' | 'expose' | 'accuse' | 'vanish' | 'observe' | 'wait' | 'miss';

export interface PlayerInRoom {
  id: string;
  role: Role;
  isAlive: boolean;
  targetId?: string;
  actionCooldowns: Record<ActionType, number>;
  vanishUsed: boolean;
}

export interface GameEvent {
  type: ActionType;
  actorId: string;
  targetId?: string;
  success: boolean;
}

export interface GameState {
  roomCode: string;
  players: PlayerInRoom[];
  events: GameEvent[];
  mode: string;
  currentRound: number;
}
