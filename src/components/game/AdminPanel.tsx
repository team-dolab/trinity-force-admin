/**
 * Admin Panel Component - 관리자 제어 패널
 */
'use client';

import { useState, useCallback } from 'react';
import styles from './game.module.css';
import { GameState } from '@/types/game';

type TabId = 'intro' | 'waiting' | 'turn' | 'round' | 'end' | 'final';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  gameState: GameState;
  actions: {
    setIntroMode: () => void;
    setWaitingMode: (player: string) => void;
    setTurnMode: (player: string) => void;
    updateRoundInfo: (info: Partial<GameState>) => void;
    startMainTimer: (minutes: number) => void;
    resetMainTimer: (minutes: number) => void;
    setEndMode: () => void;
    setFinalMode: () => void;
    updateRankings: (rankings: string[]) => void;
  };
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'intro', label: '게임 시작' },
  { id: 'waiting', label: '라운드 대기' },
  { id: 'turn', label: '플레이어 턴' },
  { id: 'round', label: '라운드 진행' },
  { id: 'end', label: '라운드 종료' },
  { id: 'final', label: '최종 결과' },
];

export default function AdminPanel({ isOpen, onClose, gameState, actions }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>('intro');
  
  // 입력 상태
  const [waitingPlayer, setWaitingPlayer] = useState('');
  const [turnPlayer, setTurnPlayer] = useState('');
  const [round, setRound] = useState(gameState.round);
  const [relicA, setRelicA] = useState(gameState.relicA);
  const [relicB, setRelicB] = useState(gameState.relicB);
  const [relicC, setRelicC] = useState(gameState.relicC);
  const [merchant, setMerchant] = useState(gameState.merchant);
  const [alchemist, setAlchemist] = useState(gameState.alchemist);
  const [thief, setThief] = useState(gameState.thief);
  const [timerMinutes, setTimerMinutes] = useState(gameState.timerMinutes);
  const [rankingsText, setRankingsText] = useState(gameState.rankings.join('\n'));

  // 랭킹 파싱
  const parseRankings = useCallback(() => {
    return rankingsText.split('\n').map(r => r.trim()).filter(r => r !== '');
  }, [rankingsText]);

  // 라운드 정보 수집
  const getRoundInfo = useCallback(() => ({
    round,
    relicA,
    relicB,
    relicC,
    merchant,
    alchemist,
    thief,
    timerMinutes,
    rankings: parseRankings(),
  }), [round, relicA, relicB, relicC, merchant, alchemist, thief, timerMinutes, parseRankings]);

  if (!isOpen) return null;

  return (
    <div className={styles.adminPanel}>
      <div className={styles.adminBox}>
        {/* 닫기 버튼 */}
        <div className={styles.closeAdmin}>
          <span onClick={onClose}>&times; 닫기</span>
        </div>

        <h2 className={styles.adminTitle}>SYSTEM CONTROLLER</h2>

        {/* 탭 네비게이션 */}
        <div className={styles.tabContainer}>
          {TABS.map(({ id, label }) => (
            <div
              key={id}
              className={`${styles.tab} ${activeTab === id ? styles.active : ''}`}
              onClick={() => setActiveTab(id)}
            >
              {label}
            </div>
          ))}
        </div>

        {/* 인트로 탭 */}
        {activeTab === 'intro' && (
          <div className={styles.tabContent}>
            <p className={styles.tabDescription}>게임 시작 전 인트로 화면을 송출합니다.</p>
            <div className={styles.btnGroup}>
              <button className={`${styles.btn} ${styles.btnUpdate}`} onClick={actions.setIntroMode}>
                인트로 화면 송출
              </button>
            </div>
          </div>
        )}

        {/* 대기 모드 탭 */}
        {activeTab === 'waiting' && (
          <div className={styles.tabContent}>
            <div className={styles.inputGroup}>
              <label>첫 번째 플레이어 이름</label>
              <input
                type="text"
                value={waitingPlayer}
                onChange={(e) => setWaitingPlayer(e.target.value)}
                placeholder="예: 1"
              />
            </div>
            <div className={styles.btnGroup}>
              <button
                className={`${styles.btn} ${styles.btnYellow}`}
                onClick={() => {
                  if (!waitingPlayer.trim()) {
                    alert('플레이어 이름을 입력하세요');
                    return;
                  }
                  actions.setWaitingMode(waitingPlayer);
                }}
              >
                대기 모드 적용 & 타이머 시작
              </button>
            </div>
          </div>
        )}

        {/* 턴 모드 탭 */}
        {activeTab === 'turn' && (
          <div className={styles.tabContent}>
            <div className={styles.inputGroup}>
              <label>현재 턴 플레이어 이름</label>
              <input
                type="text"
                value={turnPlayer}
                onChange={(e) => setTurnPlayer(e.target.value)}
                placeholder="예: 1"
              />
            </div>
            <div className={styles.btnGroup}>
              <button
                className={`${styles.btn} ${styles.btnYellow}`}
                onClick={() => {
                  if (!turnPlayer.trim()) {
                    alert('플레이어 이름을 입력하세요');
                    return;
                  }
                  actions.setTurnMode(turnPlayer);
                }}
              >
                턴 모드 적용 & 타이머 시작
              </button>
            </div>
          </div>
        )}

        {/* 라운드 진행 탭 */}
        {activeTab === 'round' && (
          <div className={styles.tabContent}>
            <div className={styles.inputGroup}>
              <label>ROUND</label>
              <input
                type="number"
                value={round}
                onChange={(e) => setRound(parseInt(e.target.value) || 1)}
              />
            </div>

            <div className={styles.relicSection}>
              <label className={styles.sectionLabel}>유물 조각 현황</label>
              <div className={styles.relicInputs}>
                <div className={styles.inputGroup}>
                  <label>A</label>
                  <input type="number" value={relicA} onChange={(e) => setRelicA(parseInt(e.target.value) || 0)} />
                </div>
                <div className={styles.inputGroup}>
                  <label>B</label>
                  <input type="number" value={relicB} onChange={(e) => setRelicB(parseInt(e.target.value) || 0)} />
                </div>
                <div className={styles.inputGroup}>
                  <label>C</label>
                  <input type="number" value={relicC} onChange={(e) => setRelicC(parseInt(e.target.value) || 0)} />
                </div>
              </div>
            </div>

            <div className={styles.roleInputs}>
              <div className={styles.inputGroup}>
                <label>상인</label>
                <input type="number" value={merchant} onChange={(e) => setMerchant(parseInt(e.target.value) || 0)} />
              </div>
              <div className={styles.inputGroup}>
                <label>연금술사</label>
                <input type="number" value={alchemist} onChange={(e) => setAlchemist(parseInt(e.target.value) || 0)} />
              </div>
              <div className={styles.inputGroup}>
                <label>도둑</label>
                <input type="number" value={thief} onChange={(e) => setThief(parseInt(e.target.value) || 0)} />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>타이머 (분)</label>
              <input
                type="number"
                value={timerMinutes}
                onChange={(e) => setTimerMinutes(parseInt(e.target.value) || 20)}
              />
            </div>

            <div className={styles.btnGroup}>
              <button className={`${styles.btn} ${styles.btnUpdate}`} onClick={() => actions.updateRoundInfo(getRoundInfo())}>
                정보 업데이트
              </button>
              <button className={`${styles.btn} ${styles.btnStart}`} onClick={() => actions.startMainTimer(timerMinutes)}>
                라운드 시작
              </button>
              <button className={`${styles.btn} ${styles.btnReset}`} onClick={() => actions.resetMainTimer(timerMinutes)}>
                리셋
              </button>
            </div>
          </div>
        )}

        {/* 라운드 종료 탭 */}
        {activeTab === 'end' && (
          <div className={styles.tabContent}>
            <div className={styles.btnGroup}>
              <button className={`${styles.btn} ${styles.btnReset}`} onClick={actions.setEndMode}>
                라운드 종료 화면 송출
              </button>
            </div>
          </div>
        )}

        {/* 최종 결과 탭 */}
        {activeTab === 'final' && (
          <div className={styles.tabContent}>
            <div className={styles.btnGroup}>
              <button className={`${styles.btn} ${styles.btnYellow}`} onClick={actions.setFinalMode}>
                최종 결과 화면 송출
              </button>
            </div>
          </div>
        )}

        {/* 공통: 랭킹 입력 */}
        <div className={styles.rankingSection}>
          <div className={styles.inputGroup}>
            <label>RANKING LIST (공통)</label>
            <textarea
              value={rankingsText}
              onChange={(e) => setRankingsText(e.target.value)}
              placeholder={'PLAYER 1\nPLAYER 2\n...'}
            />
            <button
              className={`${styles.btn} ${styles.btnUpdate} ${styles.btnSmall}`}
              onClick={() => actions.updateRankings(parseRankings())}
            >
              랭킹만 업데이트
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
