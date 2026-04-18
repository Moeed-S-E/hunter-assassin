import { Role } from './game';

export interface LevelConfig {
  id: number;                         // 1–10
  name: string;                       // Display name
  mapTheme: string;                   // Visual theme key
  storyBriefing: string;             // Pre-level flavor text
  botCount: 3 | 4 | 5;
  botDifficulty: 'easy'|'medium'|'hard'|'mixed';
  botRoles: {
    assassins: number;
    hunters: number;
    civilians: number;
  };
  playerRole: Role;
  winCondition: 'assassins_win'|'hunters_win'|'civilians_win';
  timeLimit: number | null;           // seconds, null = no limit
  specialRule: string | null;
  powerAllowed: boolean;              // Vanish power on/off
  fogOfWar: boolean;                  // limit info display
  cooldownMultiplier: number;         // 1x normal, 2x doubled
  unlockRequirement: number;          // min total stars
  starConditions: {
    one: string;                      // human-readable
    two: string;
    three: string;
  };
}
