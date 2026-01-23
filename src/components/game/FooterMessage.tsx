/**
 * Footer Message Component - 하단 메시지 표시
 */
'use client';

import styles from './game.module.css';
import { ViewMode } from '@/types/game';

interface FooterMessageProps {
  viewMode: ViewMode;
  turnPlayer: string;
  waitingPlayer: string;
  round: number;
}

export default function FooterMessage({
  viewMode,
  turnPlayer,
  waitingPlayer,
  round,
}: FooterMessageProps) {
  // 대기 모드 메시지
  if (viewMode === 'waiting') {
    return (
      <div className={styles.footerMessage}>
        <div className={styles.msgText}>
          이번 라운드에 유물 조각 획득 및 직업 선택을 하는
          <br />
          첫 플레이어는 <span className={styles.playerHighlight}>{waitingPlayer || 'PLAYER'}</span> 님 입니다.
        </div>
      </div>
    );
  }

  // 턴 모드 메시지
  if (viewMode === 'turn') {
    return (
      <div className={styles.footerMessage}>
        <div className={styles.msgText}>
          <span className={styles.playerHighlight}>{turnPlayer || 'PLAYER'}</span> 님의
          <br />
          유물 조각 획득 및 직업 선택 시간입니다.
        </div>
      </div>
    );
  }

  // 라운드 종료 메시지
  if (viewMode === 'end') {
    const nextMessage = round >= 4
      ? '잠시 후, 최종 점수가 공개됩니다.'
      : `잠시 후 ${round + 1} 라운드가 진행됩니다.`;

    return (
      <div className={styles.footerMessage}>
        <div className={styles.msgText}>{nextMessage}</div>
      </div>
    );
  }

  return null;
}
