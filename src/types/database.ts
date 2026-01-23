/**
 * Supabase Database Types
 *
 * Supabase에서 자동 생성된 타입을 사용하거나,
 * 아래와 같이 수동으로 정의할 수 있습니다.
 */

export type ViewMode = 'intro' | 'waiting' | 'turn' | 'round' | 'end' | 'final';
export type TimerState = 'running' | 'stopped';

// 게임 상태 테이블 Row 타입
export interface GameStateRow {
  id: string;
  view_mode: ViewMode;
  round: number;
  merchant: number;
  alchemist: number;
  thief: number;
  relic_a: number;
  relic_b: number;
  relic_c: number;
  rankings: string[];
  timer_minutes: number;
  timer_state: TimerState;
  timer_end_time: string | null;
  turn_player: string;
  turn_timer_end: string | null;
  waiting_player: string;
  waiting_timer_end: string | null;
  created_at: string;
  updated_at: string;
}

// Insert/Update용 타입
export interface GameStateInsert {
  id: string;
  view_mode?: ViewMode;
  round?: number;
  merchant?: number;
  alchemist?: number;
  thief?: number;
  relic_a?: number;
  relic_b?: number;
  relic_c?: number;
  rankings?: string[];
  timer_minutes?: number;
  timer_state?: TimerState;
  timer_end_time?: string | null;
  turn_player?: string;
  turn_timer_end?: string | null;
  waiting_player?: string;
  waiting_timer_end?: string | null;
}

export interface GameStateUpdate {
  view_mode?: ViewMode;
  round?: number;
  merchant?: number;
  alchemist?: number;
  thief?: number;
  relic_a?: number;
  relic_b?: number;
  relic_c?: number;
  rankings?: string[];
  timer_minutes?: number;
  timer_state?: TimerState;
  timer_end_time?: string | null;
  turn_player?: string;
  turn_timer_end?: string | null;
  waiting_player?: string;
  waiting_timer_end?: string | null;
}

// Supabase Database 타입
export interface Database {
  public: {
    Tables: {
      game_state: {
        Row: GameStateRow;
        Insert: GameStateInsert;
        Update: GameStateUpdate;
      };
    };
  };
}

// 프론트엔드용 GameState 타입 (camelCase)
export interface GameState {
  id: string;
  viewMode: ViewMode;
  round: number;
  merchant: number;
  alchemist: number;
  thief: number;
  relicA: number;
  relicB: number;
  relicC: number;
  rankings: string[];
  timerMinutes: number;
  timerState: TimerState;
  timerEndTime: Date | null;
  turnPlayer: string;
  turnTimerEnd: Date | null;
  waitingPlayer: string;
  waitingTimerEnd: Date | null;
}

// 기본 게임 상태
export const DEFAULT_GAME_STATE: GameState = {
  id: 'main',
  viewMode: 'intro',
  round: 1,
  merchant: 5,
  alchemist: 4,
  thief: 3,
  relicA: 0,
  relicB: 0,
  relicC: 0,
  rankings: [],
  timerMinutes: 20,
  timerState: 'stopped',
  timerEndTime: null,
  turnPlayer: '',
  turnTimerEnd: null,
  waitingPlayer: '',
  waitingTimerEnd: null,
};

// DB Row → GameState 변환
export function rowToGameState(row: GameStateRow): GameState {
  return {
    id: row.id,
    viewMode: row.view_mode,
    round: row.round,
    merchant: row.merchant,
    alchemist: row.alchemist,
    thief: row.thief,
    relicA: row.relic_a,
    relicB: row.relic_b,
    relicC: row.relic_c,
    rankings: row.rankings || [],
    timerMinutes: row.timer_minutes,
    timerState: row.timer_state,
    timerEndTime: row.timer_end_time ? new Date(row.timer_end_time) : null,
    turnPlayer: row.turn_player || '',
    turnTimerEnd: row.turn_timer_end ? new Date(row.turn_timer_end) : null,
    waitingPlayer: row.waiting_player || '',
    waitingTimerEnd: row.waiting_timer_end ? new Date(row.waiting_timer_end) : null,
  };
}

// GameState → DB Update 변환
export function gameStateToUpdate(state: Partial<GameState>): GameStateUpdate {
  const update: GameStateUpdate = {};

  if (state.viewMode !== undefined) update.view_mode = state.viewMode;
  if (state.round !== undefined) update.round = state.round;
  if (state.merchant !== undefined) update.merchant = state.merchant;
  if (state.alchemist !== undefined) update.alchemist = state.alchemist;
  if (state.thief !== undefined) update.thief = state.thief;
  if (state.relicA !== undefined) update.relic_a = state.relicA;
  if (state.relicB !== undefined) update.relic_b = state.relicB;
  if (state.relicC !== undefined) update.relic_c = state.relicC;
  if (state.rankings !== undefined) update.rankings = state.rankings;
  if (state.timerMinutes !== undefined) update.timer_minutes = state.timerMinutes;
  if (state.timerState !== undefined) update.timer_state = state.timerState;
  if (state.timerEndTime !== undefined) {
    update.timer_end_time = state.timerEndTime?.toISOString() || null;
  }
  if (state.turnPlayer !== undefined) update.turn_player = state.turnPlayer;
  if (state.turnTimerEnd !== undefined) {
    update.turn_timer_end = state.turnTimerEnd?.toISOString() || null;
  }
  if (state.waitingPlayer !== undefined) update.waiting_player = state.waitingPlayer;
  if (state.waitingTimerEnd !== undefined) {
    update.waiting_timer_end = state.waitingTimerEnd?.toISOString() || null;
  }

  return update;
}
