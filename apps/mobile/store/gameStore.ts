import { create } from 'zustand';
export type Role = 'assassin' | 'hunter' | 'civilian';
export type ActionType = 'STRIKE' | 'EXPOSE' | 'ACCUSE' | 'VANISH';
export type WinnerSide = 'assassins' | 'hunters';

interface Player {
  userId: string;
  username: string;
  role: Role | null;
  isAlive: boolean;
  rank: string;
}

interface SessionUser {
  firebaseUID: string;
  username: string;
  email: string;
  rank: string;
  elo: number;
}

interface GameState {
  // Session
  sessionUser: SessionUser | null;
  setSessionUser: (user: SessionUser | null) => void;

  // Room info
  roomCode: string | null;
  status: 'idle' | 'lobby' | 'active' | 'over';
  mode: 'classic' | 'realtime' | 'speed' | 'offline';
  currentRound: number;
  
  // Player state
  myRole: Role | null;
  myTargetId: string | null;
  isAlive: boolean;
  vanishUsed: boolean;
  actionCooldowns: Record<ActionType, number>;
  
  // World State
  players: Player[];
  events: any[];
  winner: WinnerSide | null;
  
  // Offline
  levelId: number | null;

  // Actions
  setRoomInfo: (code: string, players: Player[], mode?: any) => void;
  setRole: (role: Role, targetId: string) => void;
  updateCooldown: (action: ActionType, seconds: number) => void;
  eliminatePlayer: (playerId: string) => void;
  setWinner: (winner: WinnerSide) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  roomCode: null,
  status: 'idle',
  mode: 'classic',
  currentRound: 1,
  myRole: null,
  myTargetId: null,
  isAlive: true,
  vanishUsed: false,
  actionCooldowns: { STRIKE: 0, EXPOSE: 0, ACCUSE: 0, VANISH: 0 },
  players: [],
  events: [],
  winner: null,
  levelId: null,
  sessionUser: null,

  setSessionUser: (user) => set({ sessionUser: user }),

  setRoomInfo: (code, players, mode = 'classic') => set({ roomCode: code, players, status: 'lobby', mode }),
  
  setRole: (role, targetId) => set({ 
    myRole: role, 
    myTargetId: targetId, 
    status: 'active',
    isAlive: true,
    vanishUsed: false,
    actionCooldowns: { STRIKE: 0, EXPOSE: 0, ACCUSE: 0, VANISH: 0 }
  }),

  updateCooldown: (action, seconds) => set((state) => ({
    actionCooldowns: { ...state.actionCooldowns, [action]: seconds }
  })),

  eliminatePlayer: (playerId) => set((state) => ({
    players: state.players.map(p => p.userId === playerId ? { ...p, isAlive: false } : p),
    isAlive: state.roomCode === playerId ? false : state.isAlive // Simple check for self
  })),

  setWinner: (winner) => set({ winner, status: 'over' }),
  
  resetGame: () => set({
    status: 'idle',
    myRole: null,
    myTargetId: null,
    winner: null,
    events: []
  })
}));

