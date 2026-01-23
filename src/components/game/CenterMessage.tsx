/**
 * Center Message Component - 라운드 종료 중앙 메시지
 */
'use client';

import styles from './game.module.css';

interface CenterMessageProps {
  round: number;
  visible: boolean;
}

export default function CenterMessage({ round, visible }: CenterMessageProps) {
  if (!visible) return null;

  return (
    <div className={styles.centerMessage}>
      {round} ROUND 종료
    </div>
  );
}
