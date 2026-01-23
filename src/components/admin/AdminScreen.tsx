/**
 * Admin Screen Component - 관리자 전용 제어 패널
 *
 * 게임 상태를 제어하고 실시간으로 시청자 화면에 반영합니다.
 */
'use client';

import { useState, useCallback, useEffect } from 'react';
import { useSupabaseGameState } from '@/hooks/useSupabaseGameState';
import styles from './admin.module.css';

type TabId = 'intro' | 'waiting' | 'turn' | 'round' | 'end' | 'final';

const TABS: { id: TabId; label: string }[] = [
  { id: 'intro', label: '게임 시작' },
  { id: 'waiting', label: '라운드 대기' },
  { id: 'turn', label: '플레이어 턴' },
  { id: 'round', label: '라운드 진행' },
  { id: 'end', label: '라운드 종료' },
  { id: 'final', label: '최종 결과' },
];

export default function AdminScreen() {
  const {
    gameState,
    isLoading,
    isConnected,
    error,
    setIntroMode,
    setWaitingMode,
    setTurnMode,
    updateRoundInfo,
    startMainTimer,
    resetMainTimer,
    setEndMode,
    setFinalMode,
    updateRankings,
  } = useSupabaseGameState({ readOnly: false });

  const [activeTab, setActiveTab] = useState<TabId>('intro');

  // 입력 상태
  const [waitingPlayer, setWaitingPlayer] = useState('');
  const [turnPlayer, setTurnPlayer] = useState('');
  const [round, setRound] = useState(1);
  const [relicA, setRelicA] = useState(0);
  const [relicB, setRelicB] = useState(0);
  const [relicC, setRelicC] = useState(0);
  const [merchant, setMerchant] = useState(5);
  const [alchemist, setAlchemist] = useState(4);
  const [thief, setThief] = useState(3);
  const [timerMinutes, setTimerMinutes] = useState(20);
  const [rankingsText, setRankingsText] = useState('');

  // 게임 상태가 로드되면 입력 필드 초기화
  useEffect(() => {
    if (!isLoading && gameState) {
      setRound(gameState.round);
      setRelicA(gameState.relicA);
      setRelicB(gameState.relicB);
      setRelicC(gameState.relicC);
      setMerchant(gameState.merchant);
      setAlchemist(gameState.alchemist);
      setThief(gameState.thief);
      setTimerMinutes(gameState.timerMinutes);
      setRankingsText(gameState.rankings.join('\n'));
    }
  }, [isLoading, gameState]);

  // 랭킹 파싱 - 숫자만 입력하면 PLAYER X 형식으로 변환, "/" 는 동점자 구분
  // 입력 예: "1\n2/3\n4" → ["PLAYER 1", "PLAYER 2/PLAYER 3", "PLAYER 4"]
  const parseRankings = useCallback(() => {
    return rankingsText
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line !== '')
      .map((line) => {
        // "/" 로 구분된 동점자 처리
        const players = line.split('/').map((p) => p.trim()).filter((p) => p !== '');
        const formattedPlayers = players.map((p) => {
          // 숫자만 입력된 경우 PLAYER X 형식으로 변환
          if (/^\d+$/.test(p)) {
            return `PLAYER ${p}`;
          }
          return p;
        });
        return formattedPlayers.join('/');
      });
  }, [rankingsText]);

  // 라운드 정보 수집
  const getRoundInfo = useCallback(
    () => ({
      round,
      relicA,
      relicB,
      relicC,
      merchant,
      alchemist,
      thief,
      timerMinutes,
      rankings: parseRankings(),
    }),
    [round, relicA, relicB, relicC, merchant, alchemist, thief, timerMinutes, parseRankings]
  );

  // 알림 메시지
  const [notification, setNotification] = useState<string | null>(null);
  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2000);
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingBox}>
          <div className={styles.spinner} />
          <p>연결 중...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.errorBox}>
          <h2>연결 오류</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>다시 시도</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* 알림 */}
      {notification && <div className={styles.notification}>{notification}</div>}

      {/* 헤더 */}
      <header className={styles.header}>
        <h1 className={styles.title}>TRINITY FORCE ADMIN</h1>
        <div className={styles.statusBadge}>
          <span
            className={styles.statusDot}
            style={{ background: isConnected ? '#22c55e' : '#ef4444' }}
          />
          {isConnected ? 'Connected' : 'Disconnected'}
        </div>
      </header>

      {/* 현재 상태 요약 */}
      <div className={styles.statusBar}>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>현재 모드</span>
          <span className={styles.statusValue}>{gameState.viewMode.toUpperCase()}</span>
        </div>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>라운드</span>
          <span className={styles.statusValue}>{gameState.round}</span>
        </div>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>타이머</span>
          <span className={styles.statusValue}>{gameState.timerMinutes}분</span>
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className={styles.mainContent}>
        {/* 탭 네비게이션 */}
        <nav className={styles.tabNav}>
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              className={`${styles.tabButton} ${activeTab === id ? styles.active : ''}`}
              onClick={() => setActiveTab(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* 탭 콘텐츠 */}
        <div className={styles.tabContent}>
          {/* 인트로 탭 */}
          {activeTab === 'intro' && (
            <div className={styles.tabPanel}>
              <h2>게임 시작 화면</h2>
              <p className={styles.description}>
                게임 시작 전 인트로 화면을 송출합니다. DO:LAB / NEON PROJECT / Trinity Force 로고가
                표시됩니다.
              </p>
              <button
                className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLarge}`}
                onClick={() => {
                  setIntroMode();
                  showNotification('인트로 화면 송출됨');
                }}
              >
                인트로 화면 송출
              </button>
            </div>
          )}

          {/* 대기 모드 탭 */}
          {activeTab === 'waiting' && (
            <div className={styles.tabPanel}>
              <h2>라운드 대기 모드</h2>
              <p className={styles.description}>
                라운드 시작 전 첫 플레이어를 안내합니다. 2분 대기 타이머가 시작됩니다.
              </p>
              <div className={styles.inputGroup}>
                <label>첫 번째 플레이어</label>
                <input
                  type="text"
                  value={waitingPlayer}
                  onChange={(e) => setWaitingPlayer(e.target.value)}
                  placeholder="숫자만 입력하면 PLAYER X 형식으로 변환"
                />
              </div>
              <button
                className={`${styles.btn} ${styles.btnWarning} ${styles.btnLarge}`}
                onClick={() => {
                  if (!waitingPlayer.trim()) {
                    alert('플레이어 이름을 입력하세요');
                    return;
                  }
                  setWaitingMode(waitingPlayer);
                  showNotification(`대기 모드 시작: ${waitingPlayer}`);
                  setWaitingPlayer('');
                }}
              >
                대기 모드 & 2분 타이머 시작
              </button>
            </div>
          )}

          {/* 턴 모드 탭 */}
          {activeTab === 'turn' && (
            <div className={styles.tabPanel}>
              <h2>플레이어 턴 모드</h2>
              <p className={styles.description}>
                현재 턴 플레이어의 선택 시간입니다. 30초 타이머가 시작됩니다.
              </p>
              <div className={styles.inputGroup}>
                <label>현재 턴 플레이어</label>
                <input
                  type="text"
                  value={turnPlayer}
                  onChange={(e) => setTurnPlayer(e.target.value)}
                  placeholder="숫자만 입력하면 PLAYER X 형식으로 변환"
                />
              </div>
              <button
                className={`${styles.btn} ${styles.btnWarning} ${styles.btnLarge}`}
                onClick={() => {
                  if (!turnPlayer.trim()) {
                    alert('플레이어 이름을 입력하세요');
                    return;
                  }
                  setTurnMode(turnPlayer);
                  showNotification(`턴 시작: ${turnPlayer}`);
                  setTurnPlayer('');
                }}
              >
                턴 모드 & 30초 타이머 시작
              </button>
            </div>
          )}

          {/* 라운드 진행 탭 */}
          {activeTab === 'round' && (
            <div className={styles.tabPanel}>
              <h2>라운드 진행</h2>

              <div className={styles.formGrid}>
                {/* 라운드 번호 */}
                <div className={styles.inputGroup}>
                  <label>라운드</label>
                  <input
                    type="number"
                    value={round}
                    onChange={(e) => setRound(parseInt(e.target.value) || 1)}
                    min={1}
                  />
                </div>

                {/* 타이머 */}
                <div className={styles.inputGroup}>
                  <label>타이머 (분)</label>
                  <input
                    type="number"
                    value={timerMinutes}
                    onChange={(e) => setTimerMinutes(parseInt(e.target.value) || 20)}
                    min={1}
                  />
                </div>
              </div>

              {/* 유물 조각 */}
              <div className={styles.section}>
                <h3>유물 조각</h3>
                <div className={styles.formGrid3}>
                  <div className={styles.inputGroup}>
                    <label>A (황금)</label>
                    <input
                      type="number"
                      value={relicA}
                      onChange={(e) => setRelicA(parseInt(e.target.value) || 0)}
                      min={0}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>B (은)</label>
                    <input
                      type="number"
                      value={relicB}
                      onChange={(e) => setRelicB(parseInt(e.target.value) || 0)}
                      min={0}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>C (적)</label>
                    <input
                      type="number"
                      value={relicC}
                      onChange={(e) => setRelicC(parseInt(e.target.value) || 0)}
                      min={0}
                    />
                  </div>
                </div>
              </div>

              {/* 직업 인원 */}
              <div className={styles.section}>
                <h3>직업 인원</h3>
                <div className={styles.formGrid3}>
                  <div className={styles.inputGroup}>
                    <label>상인</label>
                    <input
                      type="number"
                      value={merchant}
                      onChange={(e) => setMerchant(parseInt(e.target.value) || 0)}
                      min={0}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>연금술사</label>
                    <input
                      type="number"
                      value={alchemist}
                      onChange={(e) => setAlchemist(parseInt(e.target.value) || 0)}
                      min={0}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>도둑</label>
                    <input
                      type="number"
                      value={thief}
                      onChange={(e) => setThief(parseInt(e.target.value) || 0)}
                      min={0}
                    />
                  </div>
                </div>
              </div>

              {/* 버튼 그룹 */}
              <div className={styles.buttonGroup}>
                <button
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  onClick={() => {
                    updateRoundInfo(getRoundInfo());
                    showNotification('정보 업데이트됨');
                  }}
                >
                  정보 업데이트
                </button>
                <button
                  className={`${styles.btn} ${styles.btnSuccess}`}
                  onClick={() => {
                    startMainTimer(timerMinutes);
                    showNotification(`라운드 시작 (${timerMinutes}분)`);
                  }}
                >
                  라운드 시작
                </button>
                <button
                  className={`${styles.btn} ${styles.btnDanger}`}
                  onClick={() => {
                    resetMainTimer(timerMinutes);
                    showNotification('타이머 리셋됨');
                  }}
                >
                  타이머 리셋
                </button>
              </div>
            </div>
          )}

          {/* 라운드 종료 탭 */}
          {activeTab === 'end' && (
            <div className={styles.tabPanel}>
              <h2>라운드 종료</h2>
              <p className={styles.description}>
                현재 라운드를 종료하고 종료 메시지를 표시합니다.
              </p>
              <button
                className={`${styles.btn} ${styles.btnDanger} ${styles.btnLarge}`}
                onClick={() => {
                  setEndMode();
                  showNotification('라운드 종료됨');
                }}
              >
                라운드 종료 화면 송출
              </button>
            </div>
          )}

          {/* 최종 결과 탭 */}
          {activeTab === 'final' && (
            <div className={styles.tabPanel}>
              <h2>최종 결과</h2>
              <p className={styles.description}>
                게임 종료 후 최종 우승자와 순위를 표시합니다.
              </p>
              <button
                className={`${styles.btn} ${styles.btnWarning} ${styles.btnLarge}`}
                onClick={() => {
                  setFinalMode();
                  showNotification('최종 결과 화면 송출됨');
                }}
              >
                최종 결과 화면 송출
              </button>
            </div>
          )}
        </div>

        {/* 공통: 랭킹 섹션 */}
        <div className={styles.rankingSection}>
          <h3>랭킹 관리</h3>
          <p className={styles.description}>
            플레이어 순위를 입력합니다. 한 줄에 한 순위씩, 숫자만 입력하세요.<br />
            동점자는 &quot;/&quot;로 구분합니다. (예: 2/3 → PLAYER 2, 3이 공동 2위)
          </p>
          <div className={styles.inputGroup}>
            <textarea
              value={rankingsText}
              onChange={(e) => setRankingsText(e.target.value)}
              placeholder={'1\n2/3\n4\n5\n6/7/8\n9\n10\n11\n12'}
              rows={6}
            />
          </div>
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={() => {
              updateRankings(parseRankings());
              showNotification('랭킹 업데이트됨');
            }}
          >
            랭킹 업데이트
          </button>
        </div>
      </div>

      {/* 푸터 */}
      <footer className={styles.footer}>
        <p>
          Display URL:{' '}
          <code>
            {typeof window !== 'undefined' ? window.location.origin : ''}/display
          </code>
        </p>
      </footer>
    </div>
  );
}
