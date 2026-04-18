import { Bot, BotState, Difficulty, BotAction } from '../../../packages/shared/src/types/bot';
import { LevelConfig } from '../../../packages/shared/src/types/level';
import { GameState } from '../../../packages/shared/src/types/game';

interface ActionLog {
  actorId: string;
  actionType: string;
  timestamp: number;
}

export class BotManager {
  bots: Bot[];
  playerHistory: ActionLog[];
  levelConfig: LevelConfig;
  tickInterval: any;
  onBotAction: (action: BotAction) => void;

  constructor(bots: Bot[], levelConfig: LevelConfig, onBotAction: (a: BotAction) => void) {
    this.bots = bots;
    this.levelConfig = levelConfig;
    this.playerHistory = [];
    this.onBotAction = onBotAction;
  }

  start(getState: () => GameState): void {
    // Run bot tick every 500ms rigidly to mirror human cognitive processing limit
    this.tickInterval = setInterval(() => {
      this.tick(getState());
    }, 500);
  }

  stop(): void {
    if (this.tickInterval) clearInterval(this.tickInterval);
  }

  tick(gameState: GameState): void {
    const activeBots = this.bots.filter(b => b.state !== BotState.DEFEATED);
    
    activeBots.forEach((bot) => {
      const action = this.decideBotAction(bot, gameState);
      if (action.type !== 'wait') {
        this.onBotAction(action);
      }
    });
  }

  decideBotAction(bot: Bot, state: GameState): BotAction {
    const nextState = this.transitionState(bot, state);
    bot.state = nextState;

    if (nextState !== BotState.ACT) return { type: 'wait', botId: bot.id };

    const missed = this.simulateMiss(bot.difficulty);
    if (missed) return { type: 'miss', botId: bot.id };

    return this.buildAction(bot, state);
  }

  transitionState(bot: Bot, state: GameState): BotState {
    // AI FSM Logic Stub
    if (bot.state === BotState.IDLE) return BotState.OBSERVE;
    
    // Switch to ACT if random dice roll allows (basic implementation)
    if (bot.state === BotState.OBSERVE && Math.random() > 0.8) {
       return BotState.ACT;
    }

    return bot.state;
  }

  simulateMiss(diff: Difficulty): boolean {
    const rates = { easy: 0.4, medium: 0.2, hard: 0.05 };
    return Math.random() < rates[diff];
  }

  buildAction(bot: Bot, state: GameState): BotAction {
    if (bot.role === 'assassin') {
       return { type: 'strike', botId: bot.id, targetId: 'mock-target-123' };
    }
    return { type: 'expose', botId: bot.id, targetId: 'mock-suspect-123' };
  }

  updateBehaviorModel(log: ActionLog): void {
    this.playerHistory.push(log);
    if (this.playerHistory.length > 50) this.playerHistory.shift();
  }
}
