/**
 * Trinity Force Game - Type Definitions
 *
 * 이 파일은 기존 컴포넌트들과의 호환성을 위해
 * database.ts의 타입을 re-export합니다.
 */

// database.ts에서 모든 타입 re-export
export type {
  ViewMode,
  TimerState,
  GameState,
  GameStateRow,
  GameStateInsert,
  GameStateUpdate,
  Database,
} from './database';

export {
  DEFAULT_GAME_STATE,
  rowToGameState,
  gameStateToUpdate,
} from './database';

// 추가 타입 정의 (UI 전용)

// 유물 타입
export interface Relic {
  id: 'A' | 'B' | 'C';
  name: string;
  color: 'yellow' | 'silver' | 'red';
  count: number;
}

// 직업 타입
export interface Role {
  id: 'merchant' | 'alchemist' | 'thief';
  name: string;
  icon: string;
  color: string;
  count: number;
}
