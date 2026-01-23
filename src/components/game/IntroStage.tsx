/**
 * Intro Stage Component - 게임 시작 전 인트로 화면
 */
'use client';

import styles from './game.module.css';

export default function IntroStage() {
  return (
    <div className={styles.introStage}>
      {/* 왼쪽 */}
      <div className={styles.introLeft}>
        <div className={styles.introSub}>DO:LAB</div>
        <div className={styles.introMain}>NEON PROJECT</div>
        <div className={styles.introSeries}>SERIES 1</div>
      </div>

      {/* 구분선 */}
      <div className={styles.introDivider} />

      {/* 오른쪽 */}
      <div className={styles.introRight}>
        <div className={styles.introTrinity}>Trinity</div>
        <div className={styles.introForce}>Force</div>
        <div className={styles.introGame}>Game</div>
      </div>
    </div>
  );
}
