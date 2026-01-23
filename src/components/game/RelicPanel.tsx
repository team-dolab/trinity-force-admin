/**
 * Relic Panel Component - 유물 조각 현황 패널
 */
'use client';

import styles from './game.module.css';

interface RelicPanelProps {
  relicA: number;
  relicB: number;
  relicC: number;
  hidden?: boolean;
}

const RELICS = [
  { id: 'A', colorClass: 'orbYellow' },
  { id: 'B', colorClass: 'orbSilver' },
  { id: 'C', colorClass: 'orbRed' },
] as const;

export default function RelicPanel({ relicA, relicB, relicC, hidden }: RelicPanelProps) {
  const counts = { A: relicA, B: relicB, C: relicC };

  return (
    <div 
      className={`${styles.sidePanel} ${styles.relicPanel}`}
      style={hidden ? { visibility: 'hidden' } : undefined}
    >
      <div className={styles.panelHeader}>RELIC FRAGMENTS</div>
      <div className={styles.relicList}>
        {RELICS.map(({ id, colorClass }) => (
          <div key={id} className={styles.relicItem}>
            <div className={`${styles.orb} ${styles[colorClass]}`} />
            <div className={styles.relicInfo}>
              <span className={styles.relicName}>{id}</span>
              <div>
                <span className={styles.relicCount}>{counts[id]}</span>
                <span className={styles.relicUnit}>개</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
