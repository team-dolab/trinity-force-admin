/**
 * Final Result Component - 최종 결과 화면
 */
'use client';

import styles from './game.module.css';

interface FinalResultProps {
  rankings: string[];
  visible: boolean;
}

// 서수 변환 (1st, 2nd, 3rd, ...)
function getOrdinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default function FinalResult({ rankings, visible }: FinalResultProps) {
  if (!visible) return null;

  const winner = rankings.length > 0 ? rankings[0] : '-';
  const others = rankings.slice(1);

  return (
    <div className={styles.finalResultContainer}>
      {/* 우승자 */}
      <div className={styles.winnerBox}>
        <i className={`fa-solid fa-crown ${styles.winnerIcon}`} />
        <div className={styles.winnerTitle}>FINAL WINNER</div>
        <div className={styles.winnerName}>{winner}</div>
      </div>

      {/* 나머지 순위 */}
      <div className={styles.othersBox}>
        <div className={styles.othersHeader}>RANKINGS</div>
        <div className={styles.othersListContainer}>
          {others.length === 0 ? (
            <div className={styles.noOtherPlayers}>NO OTHER PLAYERS</div>
          ) : (
            others.map((player, index) => {
              const rank = index + 2;
              const rankClass = rank === 2 ? styles.rank2 : rank === 3 ? styles.rank3 : '';
              
              return (
                <div key={index} className={`${styles.rankRow} ${rankClass}`}>
                  <span className={styles.rankNum}>{getOrdinal(rank)}</span>
                  <span className={styles.rankName}>{player}</span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
