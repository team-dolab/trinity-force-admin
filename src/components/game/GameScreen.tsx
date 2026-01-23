/**
 * Game Screen Component - 전체 게임 화면 컨테이너
 */
'use client';

import { useState } from 'react';
import styles from './game.module.css';
import { useGameState } from '@/hooks/useGameState';

// Components
import IntroStage from './IntroStage';
import Header from './Header';
import MainStage from './MainStage';
import FooterRoles from './FooterRoles';
import FooterMessage from './FooterMessage';
import AdminPanel from './AdminPanel';

export default function GameScreen() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  const {
    gameState,
    isLoading,
    setIntroMode,
    setWaitingMode,
    setTurnMode,
    updateRoundInfo,
    startMainTimer,
    resetMainTimer,
    setEndMode,
    setFinalMode,
    updateRankings,
  } = useGameState();

  const { viewMode, round, merchant, alchemist, thief, turnPlayer, waitingPlayer } = gameState;

  // 로딩 중
  if (isLoading) {
    return (
      <div className={styles.slideContainer}>
        <div className={styles.contentWrapper} style={{ justifyContent: 'center', alignItems: 'center' }}>
          <div className={styles.roundBadge}>LOADING...</div>
        </div>
      </div>
    );
  }

  // Footer 표시 여부 결정
  const showRolesFooter = viewMode === 'round';
  const showMessageFooter = ['waiting', 'turn', 'end'].includes(viewMode);

  return (
    <>
      {/* 관리자 토글 버튼 */}
      <button
        className={styles.adminToggleBtn}
        onClick={() => setIsAdminOpen(true)}
      >
        ⚙️ 설정
      </button>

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

      {/* 관리자 패널 */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        gameState={gameState}
        actions={{
          setIntroMode,
          setWaitingMode,
          setTurnMode,
          updateRoundInfo,
          startMainTimer,
          resetMainTimer,
          setEndMode,
          setFinalMode,
          updateRankings,
        }}
      />
    </>
  );
}
