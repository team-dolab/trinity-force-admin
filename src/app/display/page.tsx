/**
 * Display Page - 시청자용 화면 (읽기 전용)
 *
 * 이 페이지는 관리자가 설정한 게임 상태를 실시간으로 표시합니다.
 * OBS나 프로젝터 등에 송출할 용도로 사용됩니다.
 *
 * URL: /display
 */
import DisplayScreen from '@/components/game/DisplayScreen';

export const metadata = {
  title: 'Trinity Force - Display',
  description: 'DO:LAB Neon Project - Trinity Force Game Display',
};

// 빌드 시 정적 생성 방지 (실시간 데이터 필요)
export const dynamic = 'force-dynamic';

export default function DisplayPage() {
  return <DisplayScreen />;
}
