/**
 * Ranking Panel Component - 실시간 랭킹 패널
 */
'use client';

import styles from './game.module.css';

interface RankingPanelProps {
  rankings: string[];
}

// 서수 변환 (1st, 2nd, 3rd, ...)
function getOrdinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default function RankingPanel({ rankings }: RankingPanelProps) {
  return (
    <div className={styles.sidePanel}>
      <div className={styles.panelHeader}>LIVE RANKING</div>
      <div className={styles.lbList}>
        {rankings.length === 0 ? (
          <div className={styles.noData}>NO DATA</div>
        ) : (
          rankings.map((player, index) => (
            <div key={index} className={styles.lbItem}>
              <span className={styles.lbRank}>{getOrdinal(index + 1)}</span>
              <span className={styles.lbName}>{player}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
