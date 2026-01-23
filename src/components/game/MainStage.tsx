/**
 * Main Stage Component - 메인 게임 영역 (라운드 진행 중)
 */
'use client';

import styles from './game.module.css';
import { GameState, ViewMode } from '@/types/game';
import RelicPanel from './RelicPanel';
import RankingPanel from './RankingPanel';
import TimerDisplay from './TimerDisplay';
import CenterMessage from './CenterMessage';
import FinalResult from './FinalResult';

interface MainStageProps {
  gameState: GameState;
}

// 패널 숨김 여부 결정
const shouldHideRelicPanel = (viewMode: ViewMode) => 
  ['turn', 'waiting', 'end', 'final'].includes(viewMode);

const shouldHideRankingPanel = (viewMode: ViewMode) =>
  ['end', 'final'].includes(viewMode);

const shouldHideTimer = (viewMode: ViewMode) =>
  ['end', 'final'].includes(viewMode);

export default function MainStage({ gameState }: MainStageProps) {
  const {
    viewMode,
    round,
    relicA,
    relicB,
    relicC,
    rankings,
    timerEndTime,
    timerMinutes,
    turnTimerEnd,
    waitingTimerEnd,
  } = gameState;

  return (
    <div className={styles.mainStage}>
      {/* 라운드 종료 중앙 메시지 */}
      <CenterMessage round={round} visible={viewMode === 'end'} />

      {/* 최종 결과 화면 */}
      <FinalResult rankings={rankings} visible={viewMode === 'final'} />

      {/* 일반 게임 요소들 (end, final 모드가 아닐 때) */}
      {viewMode !== 'end' && viewMode !== 'final' && (
        <>
          {/* 유물 조각 패널 */}
          <RelicPanel
            relicA={relicA}
            relicB={relicB}
            relicC={relicC}
            hidden={shouldHideRelicPanel(viewMode)}
          />

          {/* 타이머 */}
          {!shouldHideTimer(viewMode) && (
            <TimerDisplay
              viewMode={viewMode}
              timerEndTime={timerEndTime}
              timerMinutes={timerMinutes}
              turnTimerEnd={turnTimerEnd}
              waitingTimerEnd={waitingTimerEnd}
            />
          )}

          {/* 랭킹 패널 */}
          {!shouldHideRankingPanel(viewMode) && (
            <RankingPanel rankings={rankings} />
          )}
        </>
      )}
    </div>
  );
}
