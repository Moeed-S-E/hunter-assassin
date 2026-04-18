import { Role } from './game';

export enum BotState {
  IDLE = 'IDLE',
  OBSERVE = 'OBSERVE',
  STALK = 'STALK',
  ACT = 'ACT',
  EVADE = 'EVADE',
  DEFEATED = 'DEFEATED'
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Bot {
  id: string;
  name: string;
  role: Role;
  difficulty: Difficulty;
  state: BotState;
  targetId?: string;
}

export interface BotAction {
  type: string;
  botId: string;
  targetId?: string;
}
