/**
 * Final Result Component - 최종 결과 화면
 *
 * 동점자 처리: "/" 로 구분된 플레이어들은 같은 순위로 표시
 * 예: ["PLAYER 1", "PLAYER 2/PLAYER 3", "PLAYER 4"]
 *   → 1st PLAYER 1 (우승), 2nd PLAYER 2, 2nd PLAYER 3, 3rd PLAYER 4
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

// 랭킹 데이터를 파싱하여 순위와 플레이어 목록으로 변환
interface RankEntry {
  rank: number;
  player: string;
}

function parseRankingsWithTies(rankings: string[]): RankEntry[] {
  const result: RankEntry[] = [];
  let currentRank = 1;

  rankings.forEach((entry) => {
    // "/" 로 구분된 동점자 처리
    const players = entry.split('/').map((p) => p.trim()).filter((p) => p !== '');

    players.forEach((player) => {
      result.push({ rank: currentRank, player });
    });

    // 다음 순위는 동점자 수만큼 건너뜀
    currentRank += players.length;
  });

  return result;
}

export default function FinalResult({ rankings, visible }: FinalResultProps) {
  if (!visible) return null;

  const parsedRankings = parseRankingsWithTies(rankings);

  // 1위 플레이어들 (공동 1위 가능)
  const winners = parsedRankings.filter((entry) => entry.rank === 1);
  // 2위 이하 플레이어들
  const others = parsedRankings.filter((entry) => entry.rank > 1);

  // 우승자 표시 텍스트
  const winnerText = winners.length > 0
    ? winners.map((w) => w.player).join(' & ')
    : '-';

  return (
    <div className={styles.finalResultContainer}>
      {/* 우승자 */}
      <div className={styles.winnerBox}>
        <i className={`fa-solid fa-crown ${styles.winnerIcon}`} />
        <div className={styles.winnerTitle}>
          {winners.length > 1 ? 'FINAL WINNERS' : 'FINAL WINNER'}
        </div>
        <div className={styles.winnerName}>{winnerText}</div>
      </div>

      {/* 나머지 순위 */}
      <div className={styles.othersBox}>
        <div className={styles.othersHeader}>RANKINGS</div>
        <div className={styles.othersListContainer}>
          {others.length === 0 ? (
            <div className={styles.noOtherPlayers}>NO OTHER PLAYERS</div>
          ) : (
            others.map((entry, index) => {
              const rankClass =
                entry.rank === 2 ? styles.rank2 : entry.rank === 3 ? styles.rank3 : '';

              return (
                <div key={index} className={`${styles.rankRow} ${rankClass}`}>
                  <span className={styles.rankNum}>{getOrdinal(entry.rank)}</span>
                  <span className={styles.rankName}>{entry.player}</span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
