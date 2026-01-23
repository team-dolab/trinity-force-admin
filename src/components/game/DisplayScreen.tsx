/**
 * Display Screen Component - 시청자용 읽기 전용 화면
 *
 * 관리자 패널 없이 순수하게 게임 상태만 표시합니다.
 * Supabase Realtime을 통해 실시간으로 업데이트됩니다.
 */
'use client';

import styles from './game.module.css';
import { useSupabaseGameState } from '@/hooks/useSupabaseGameState';

// Components
import IntroStage from './IntroStage';
import Header from './Header';
import MainStage from './MainStage';
import FooterRoles from './FooterRoles';
import FooterMessage from './FooterMessage';

export default function DisplayScreen() {
  // 읽기 전용 모드로 Supabase 연결
  const { gameState, isLoading, isConnected, error } = useSupabaseGameState({
    readOnly: true,
  });

  const {
    viewMode,
    round,
    merchant,
    alchemist,
    thief,
    turnPlayer,
    waitingPlayer,
  } = gameState;

  // 로딩 중
  if (isLoading) {
    return (
      <div className={styles.slideContainer}>
        <div
          className={styles.contentWrapper}
          style={{ justifyContent: 'center', alignItems: 'center' }}
        >
          <div className={styles.roundBadge}>LOADING...</div>
        </div>
      </div>
    );
  }

  // 에러 발생
  if (error) {
    return (
      <div className={styles.slideContainer}>
        <div
          className={styles.contentWrapper}
          style={{ justifyContent: 'center', alignItems: 'center' }}
        >
          <div className={styles.roundBadge} style={{ borderColor: '#ef4444' }}>
            CONNECTION ERROR
          </div>
          <p style={{ marginTop: 20, color: '#94a3b8', fontSize: 14 }}>
            {error}
          </p>
        </div>
      </div>
    );
  }

  // Footer 표시 여부 결정
  const showRolesFooter = viewMode === 'round';
  const showMessageFooter = ['waiting', 'turn', 'end'].includes(viewMode);

  return (
    <>
      {/* 연결 상태 표시 (디버그용, 프로덕션에서는 숨김 가능) */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 8px',
          background: 'rgba(0,0,0,0.5)',
          borderRadius: 4,
          fontSize: 12,
          color: '#94a3b8',
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: isConnected ? '#22c55e' : '#ef4444',
          }}
        />
        {isConnected ? 'LIVE' : 'CONNECTING...'}
      </div>

      {/* 게임 화면 컨테이너 */}
      <div className={styles.slideContainer}>
        {/* 인트로 화면 */}
        {viewMode === 'intro' && <IntroStage />}

        {/* 메인 게임 화면 */}
        {viewMode !== 'intro' && (
          <div className={styles.contentWrapper}>
            {/* 헤더 (최종 결과 모드에서는 숨김) */}
            {viewMode !== 'final' && <Header round={round} />}

            {/* 메인 스테이지 */}
            <MainStage gameState={gameState} />

            {/* Footer: 직업 현황 */}
            {showRolesFooter && (
              <FooterRoles
                merchant={merchant}
                alchemist={alchemist}
                thief={thief}
              />
            )}

            {/* Footer: 메시지 */}
            {showMessageFooter && (
              <FooterMessage
                viewMode={viewMode}
                turnPlayer={turnPlayer}
                waitingPlayer={waitingPlayer}
                round={round}
              />
            )}
          </div>
        )}
      </div>
    </>
  );
}
