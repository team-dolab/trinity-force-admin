/**
 * Admin Page - 관리자 전용 제어판
 *
 * 이 페이지에서 게임 상태를 제어하면 /display 페이지에
 * 실시간으로 반영됩니다.
 *
 * URL: /admin
 */
import AdminScreen from '@/components/admin/AdminScreen';

export const metadata = {
  title: 'Trinity Force - Admin',
  description: 'DO:LAB Neon Project - Trinity Force Admin Panel',
};

// 빌드 시 정적 생성 방지 (실시간 데이터 필요)
export const dynamic = 'force-dynamic';

export default function AdminPage() {
  return <AdminScreen />;
}
