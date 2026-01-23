/**
 * Ranking Panel Component - 실시간 랭킹 패널
 *
 * 동점자 처리: "/" 로 구분된 플레이어들은 같은 순위로 표시
 * 예: ["PLAYER 1", "PLAYER 2/PLAYER 3", "PLAYER 4"]
 *   → 1st PLAYER 1, 2nd PLAYER 2, 2nd PLAYER 3, 3rd PLAYER 4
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

export default function RankingPanel({ rankings }: RankingPanelProps) {
  const parsedRankings = parseRankingsWithTies(rankings);

  return (
    <div className={styles.sidePanel}>
      <div className={styles.panelHeader}>LIVE RANKING</div>
      <div className={styles.lbList}>
        {parsedRankings.length === 0 ? (
          <div className={styles.noData}>NO DATA</div>
        ) : (
          parsedRankings.map((entry, index) => (
            <div key={index} className={styles.lbItem}>
              <span className={styles.lbRank}>{getOrdinal(entry.rank)}</span>
              <span className={styles.lbName}>{entry.player}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
