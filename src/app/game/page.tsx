/**
 * Game Page - Trinity Force 라운드 진행 화면
 *
 * 접속 URL:
 * - /game - 일반 시청자 모드
 * - /game?mode=admin - 관리자 모드 (설정 패널 자동 열림)
 */
import GameScreen from '@/components/game/GameScreen';

export const metadata = {
  title: 'Trinity Force Game',
  description: 'DO:LAB Neon Project - Trinity Force Game System',
};

// 빌드 시 정적 생성 방지 (실시간 데이터 필요)
export const dynamic = 'force-dynamic';

export default function GamePage() {
  return <GameScreen />;
}
