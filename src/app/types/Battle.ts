/**
 * Battle System Types
 * Defines turn-based battle mechanics
 */

export type BattleAction = 'attack' | 'fireAttack' | 'defend';

export type BattlePhase = 'selection' | 'playerTurn' | 'enemyTurn' | 'animating' | 'victory' | 'defeat';

export interface BattleState {
  phase: BattlePhase;
  playerDefending: boolean;
  enemyDefending: boolean;
  currentTurn: 'player' | 'enemy';
  battleLog: string[];
}

export interface DamageResult {
  damage: number;
  isCritical: boolean;
  wasDefending: boolean;
}
