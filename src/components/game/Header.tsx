/**
 * Header Component - 게임 상단 헤더
 */
'use client';

import styles from './game.module.css';

interface HeaderProps {
  round: number;
}

export default function Header({ round }: HeaderProps) {
  return (
    <header className={styles.header}>
      {/* 왼쪽: 브랜드 */}
      <div className={styles.headerLeft}>
        <span className={styles.brandSub}>DO:LAB</span>
        <span className={styles.brandMain}>Neon Project</span>
      </div>

      {/* 중앙: 게임 타이틀 */}
      <div className={styles.headerCenter}>
        <h1 className={styles.gameTitle}>Trinity Force</h1>
      </div>

      {/* 오른쪽: 라운드 표시 */}
      <div className={styles.headerRight}>
        <div className={styles.roundBadge}>{round} ROUND</div>
      </div>
    </header>
  );
}
