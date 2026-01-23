/**
 * Supabase Game State Hook - 실시간 동기화
 *
 * 시청자/관리자 모두 사용 가능
 * - 시청자: 읽기 전용 (실시간 구독)
 * - 관리자: 읽기 + 쓰기
 */
'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { RealtimeChannel } from '@supabase/supabase-js';
import { supabase, GAME_STATE_TABLE, GAME_STATE_ID } from '@/lib/supabase';
import {
  GameState,
  GameStateRow,
  GameStateInsert,
  DEFAULT_GAME_STATE,
  rowToGameState,
  gameStateToUpdate,
  ViewMode,
} from '@/types/database';

interface UseSupabaseGameStateOptions {
  /** 읽기 전용 모드 (시청자용) */
  readOnly?: boolean;
}

export function useSupabaseGameState(options: UseSupabaseGameStateOptions = {}) {
  const { readOnly = false } = options;

  const [gameState, setGameState] = useState<GameState>(DEFAULT_GAME_STATE);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const channelRef = useRef<RealtimeChannel | null>(null);

  // 초기 데이터 생성
  const initializeGameState = useCallback(async () => {
    const initialData: GameStateInsert = {
      id: GAME_STATE_ID,
      view_mode: 'intro',
      round: 1,
      merchant: 5,
      alchemist: 4,
      thief: 3,
      relic_a: 0,
      relic_b: 0,
      relic_c: 0,
      rankings: [],
      timer_minutes: 20,
      timer_state: 'stopped',
      timer_end_time: null,
      turn_player: '',
      turn_timer_end: null,
      waiting_player: '',
      waiting_timer_end: null,
    };

    const { data, error: insertError } = await supabase
      .from(GAME_STATE_TABLE)
      .insert(initialData as unknown as Record<string, unknown>)
      .select()
      .single();

    if (insertError) {
      console.error('Failed to initialize game state:', insertError);
      return;
    }

    if (data) {
      setGameState(rowToGameState(data as GameStateRow));
    }
  }, []);

  // 초기 데이터 로드
  const fetchGameState = useCallback(async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from(GAME_STATE_TABLE)
        .select('*')
        .eq('id', GAME_STATE_ID)
        .single();

      if (fetchError) {
        // 데이터가 없으면 초기 데이터 생성 (관리자 모드에서만)
        if (fetchError.code === 'PGRST116' && !readOnly) {
          await initializeGameState();
          return;
        }
        throw fetchError;
      }

      if (data) {
        setGameState(rowToGameState(data as GameStateRow));
      }
    } catch (err) {
      console.error('Failed to fetch game state:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  }, [readOnly, initializeGameState]);

  // 실시간 구독 설정
  useEffect(() => {
    fetchGameState();

    // Realtime 채널 구독
    const channel = supabase
      .channel('game_state_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: GAME_STATE_TABLE,
          filter: `id=eq.${GAME_STATE_ID}`,
        },
        (payload) => {
          console.log('Realtime update received:', payload);
          if (payload.new && typeof payload.new === 'object') {
            setGameState(rowToGameState(payload.new as GameStateRow));
          }
        }
      )
      .subscribe((status) => {
        console.log('Realtime subscription status:', status);
        setIsConnected(status === 'SUBSCRIBED');
      });

    channelRef.current = channel;

    // Cleanup
    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current);
      }
    };
  }, [fetchGameState]);

  // 게임 상태 업데이트 (관리자 전용)
  const updateGameState = useCallback(
    async (updates: Partial<GameState>) => {
      if (readOnly) {
        console.warn('Cannot update in read-only mode');
        return;
      }

      try {
        const dbUpdates = gameStateToUpdate(updates);

        const { error: updateError } = await supabase
          .from(GAME_STATE_TABLE)
          .update(dbUpdates as unknown as Record<string, unknown>)
          .eq('id', GAME_STATE_ID);

        if (updateError) {
          throw updateError;
        }

        // 로컬 상태도 즉시 업데이트 (낙관적 업데이트)
        setGameState((prev) => ({ ...prev, ...updates }));
      } catch (err) {
        console.error('Failed to update game state:', err);
        setError(err instanceof Error ? err.message : 'Failed to update');
      }
    },
    [readOnly]
  );

  // === 관리자 액션 함수들 ===

  // 인트로 모드 설정
  const setIntroMode = useCallback(() => {
    updateGameState({ viewMode: 'intro' });
  }, [updateGameState]);

  // 대기 모드 설정 (2분 타이머)
  const setWaitingMode = useCallback(
    (playerName: string) => {
      const formattedName = /^\d+$/.test(playerName)
        ? `PLAYER ${playerName}`
        : playerName;
      const endTime = new Date(Date.now() + 2 * 60 * 1000);

      updateGameState({
        viewMode: 'waiting',
        waitingPlayer: formattedName,
        waitingTimerEnd: endTime,
      });
    },
    [updateGameState]
  );

  // 턴 모드 설정 (30초 타이머)
  const setTurnMode = useCallback(
    (playerName: string) => {
      const formattedName = /^\d+$/.test(playerName)
        ? `PLAYER ${playerName}`
        : playerName;
      const endTime = new Date(Date.now() + 30 * 1000);

      updateGameState({
        viewMode: 'turn',
        turnPlayer: formattedName,
        turnTimerEnd: endTime,
      });
    },
    [updateGameState]
  );

  // 라운드 정보 업데이트
  const updateRoundInfo = useCallback(
    (info: {
      round?: number;
      relicA?: number;
      relicB?: number;
      relicC?: number;
      merchant?: number;
      alchemist?: number;
      thief?: number;
      timerMinutes?: number;
      rankings?: string[];
    }) => {
      updateGameState({ ...info, viewMode: 'round' });
    },
    [updateGameState]
  );

  // 메인 타이머 시작
  const startMainTimer = useCallback(
    (minutes: number) => {
      const endTime = new Date(Date.now() + minutes * 60 * 1000);
      updateGameState({
        viewMode: 'round',
        timerState: 'running',
        timerEndTime: endTime,
        timerMinutes: minutes,
      });
    },
    [updateGameState]
  );

  // 메인 타이머 리셋
  const resetMainTimer = useCallback(
    (minutes: number) => {
      updateGameState({
        viewMode: 'round',
        timerState: 'stopped',
        timerEndTime: null,
        timerMinutes: minutes,
      });
    },
    [updateGameState]
  );

  // 라운드 종료 모드
  const setEndMode = useCallback(() => {
    updateGameState({ viewMode: 'end' });
  }, [updateGameState]);

  // 최종 결과 모드
  const setFinalMode = useCallback(() => {
    updateGameState({ viewMode: 'final' });
  }, [updateGameState]);

  // 랭킹 업데이트
  const updateRankings = useCallback(
    (rankings: string[]) => {
      updateGameState({ rankings });
    },
    [updateGameState]
  );

  // 뷰 모드 변경
  const setViewMode = useCallback(
    (mode: ViewMode) => {
      updateGameState({ viewMode: mode });
    },
    [updateGameState]
  );

  return {
    // 상태
    gameState,
    isLoading,
    error,
    isConnected,

    // 읽기 전용 여부
    readOnly,

    // 액션 (관리자 전용)
    updateGameState,
    setViewMode,
    setIntroMode,
    setWaitingMode,
    setTurnMode,
    updateRoundInfo,
    startMainTimer,
    resetMainTimer,
    setEndMode,
    setFinalMode,
    updateRankings,
  };
}
