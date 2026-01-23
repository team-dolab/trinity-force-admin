/**
 * Game State Hook - Supabase 실시간 동기화
 *
 * 이 파일은 기존 컴포넌트와의 호환성을 위해
 * useSupabaseGameState를 re-export합니다.
 *
 * Firebase를 사용하려면 useFirebaseGameState.ts를 참조하세요.
 */
'use client';

export { useSupabaseGameState as useGameState } from './useSupabaseGameState';
