/**
 * Timer Display Component - 타이머 표시
 */
'use client';

import styles from './game.module.css';
import { useMainTimer, useTurnTimer, formatStaticTime } from '@/hooks/useTimer';
import { ViewMode } from '@/types/game';

interface TimerDisplayProps {
  viewMode: ViewMode;
  timerEndTime: Date | null;
  timerMinutes: number;
  turnTimerEnd: Date | null;
  waitingTimerEnd: Date | null;
}

export default function TimerDisplay({
  viewMode,
  timerEndTime,
  timerMinutes,
  turnTimerEnd,
  waitingTimerEnd,
}: TimerDisplayProps) {
  // 메인 타이머 (라운드 모드)
  const mainTimer = useMainTimer(timerEndTime);
  
  // 대기 타이머 (2분)
  const waitingTimer = useMainTimer(waitingTimerEnd);
  
  // 턴 타이머 (30초)
  const turnTimer = useTurnTimer(turnTimerEnd);

  // 뷰 모드에 따른 표시 시간 결정
  const getDisplayTime = () => {
    if (viewMode === 'turn') {
      return turnTimer.formattedTime;
    }
    if (viewMode === 'waiting') {
      return waitingTimer.formattedTime;
    }
    if (mainTimer.isRunning) {
      return mainTimer.formattedTime;
    }
    return formatStaticTime(timerMinutes);
  };

  const isTurnMode = viewMode === 'turn';
  const displayTime = getDisplayTime();

  return (
    <div className={styles.timerWrapper}>
      <div className={styles.timerContainer}>
        <div className={styles.timerRing} />
        
        {isTurnMode ? (
          <div className={styles.timerTextTurn}>{displayTime}</div>
        ) : (
          <div 
            className={styles.timerTextMain}
            style={{ color: mainTimer.isWarning ? '#ef4444' : '#fff' }}
          >
            {displayTime}
          </div>
        )}
      </div>
    </div>
  );
}
