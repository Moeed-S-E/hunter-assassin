import { GameState, ActionType, Role, PlayerInRoom, GameEvent } from '../types/game';

interface ProcessResult {
  success: boolean;
  sanitizedEffect: string;
}

export class GameEngine {
  
  static processAction(state: GameState, actorId: string, actionType: ActionType, targetId?: string): ProcessResult {
    const actor = state.players.find(p => p.id === actorId);
    if (!actor || !actor.isAlive) return { success: false, sanitizedEffect: 'Actor is dead or invalid' };

    switch (actionType) {
      case 'strike':
        return this.handleStrike(state, actor, targetId);
      case 'expose':
        return this.handleExpose(state, actor, targetId);
      // Other cases stubbed for MVP
      default:
        return { success: false, sanitizedEffect: 'Unknown action' };
    }
  }

  private static handleStrike(state: GameState, actor: PlayerInRoom, targetId?: string): ProcessResult {
    if (actor.role !== 'assassin') return { success: false, sanitizedEffect: 'Only Assassins can strike' };
    const target = state.players.find(p => p.id === targetId);
    
    if (target && target.isAlive && !target.vanishUsed) {
       target.isAlive = false;
       return { success: true, sanitizedEffect: 'Target eliminated' };
    }
    return { success: false, sanitizedEffect: 'Strike failed' };
  }

  private static handleExpose(state: GameState, actor: PlayerInRoom, targetId?: string): ProcessResult {
    if (actor.role !== 'hunter') return { success: false, sanitizedEffect: 'Only Hunters can expose' };
    const target = state.players.find(p => p.id === targetId);
    
    if (target && target.role === 'assassin' && target.isAlive) {
       target.isAlive = false;
       return { success: true, sanitizedEffect: 'Assassin exposed!' };
    }
    return { success: false, sanitizedEffect: 'Exposure failed' };
  }

  static checkWinCondition(state: GameState): 'assassins' | 'hunters' | 'civilians' | null {
    const alivePlayers = state.players.filter(p => p.isAlive);
    const aliveAssassins = alivePlayers.filter(p => p.role === 'assassin');
    const aliveHunters = alivePlayers.filter(p => p.role === 'hunter');

    if (aliveAssassins.length === 0) {
      // If there are hunters, hunters win. Else civilians win.
      return aliveHunters.length > 0 ? 'hunters' : 'civilians';
    }

    if (aliveHunters.length === 0 && alivePlayers.filter(p => p.role === 'civilian').length === 0) {
      return 'assassins';
    }

    // Default target based Assassin win (simple):
    // In actual implementation this checks if assigned targets are dead.
    // For now we simulate total elimination.

    return null;
  }
}
