/**
 * Home Page - 네비게이션
 */
import Link from 'next/link';

export default function Home() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Rajdhani', sans-serif",
        color: '#fff',
        padding: 20,
      }}
    >
      {/* 타이틀 */}
      <h1
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: 48,
          fontWeight: 900,
          color: '#38bdf8',
          marginBottom: 10,
          textShadow: '0 0 20px rgba(56, 189, 248, 0.5)',
          letterSpacing: 4,
        }}
      >
        TRINITY FORCE
      </h1>
      <p
        style={{
          color: '#94a3b8',
          fontSize: 18,
          marginBottom: 60,
        }}
      >
        DO:LAB Neon Project - Game System
      </p>

      {/* 네비게이션 카드 */}
      <div
        style={{
          display: 'flex',
          gap: 30,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {/* Display 카드 */}
        <Link
          href="/display"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '40px 50px',
            background: 'rgba(30, 41, 59, 0.8)',
            border: '2px solid rgba(56, 189, 248, 0.3)',
            borderRadius: 16,
            textDecoration: 'none',
            color: '#fff',
            transition: 'all 0.3s',
            minWidth: 280,
          }}
        >
          <div
            style={{
              fontSize: 60,
              marginBottom: 20,
            }}
          >
            📺
          </div>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 24,
              fontWeight: 700,
              marginBottom: 10,
              color: '#38bdf8',
            }}
          >
            DISPLAY
          </h2>
          <p
            style={{
              color: '#94a3b8',
              fontSize: 14,
              textAlign: 'center',
            }}
          >
            시청자용 게임 화면
            <br />
            (읽기 전용 / 실시간 동기화)
          </p>
        </Link>

        {/* Admin 카드 */}
        <Link
          href="/admin"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '40px 50px',
            background: 'rgba(30, 41, 59, 0.8)',
            border: '2px solid rgba(250, 204, 21, 0.3)',
            borderRadius: 16,
            textDecoration: 'none',
            color: '#fff',
            transition: 'all 0.3s',
            minWidth: 280,
          }}
        >
          <div
            style={{
              fontSize: 60,
              marginBottom: 20,
            }}
          >
            ⚙️
          </div>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 24,
              fontWeight: 700,
              marginBottom: 10,
              color: '#facc15',
            }}
          >
            ADMIN
          </h2>
          <p
            style={{
              color: '#94a3b8',
              fontSize: 14,
              textAlign: 'center',
            }}
          >
            관리자 제어 패널
            <br />
            (게임 상태 제어)
          </p>
        </Link>
      </div>

      {/* 사용법 */}
      <div
        style={{
          marginTop: 60,
          padding: 30,
          background: 'rgba(0, 0, 0, 0.3)',
          borderRadius: 12,
          maxWidth: 600,
          textAlign: 'center',
        }}
      >
        <h3
          style={{
            fontFamily: "'Orbitron', sans-serif",
            color: '#38bdf8',
            marginBottom: 15,
            fontSize: 18,
          }}
        >
          사용 방법
        </h3>
        <ol
          style={{
            textAlign: 'left',
            color: '#94a3b8',
            lineHeight: 2,
            paddingLeft: 20,
          }}
        >
          <li>
            <strong style={{ color: '#fff' }}>/display</strong> 페이지를 OBS나 프로젝터에 송출
          </li>
          <li>
            <strong style={{ color: '#fff' }}>/admin</strong> 페이지에서 게임 상태 제어
          </li>
          <li>관리자가 변경한 내용이 실시간으로 디스플레이에 반영됨</li>
        </ol>
      </div>

      {/* 푸터 */}
      <footer
        style={{
          marginTop: 60,
          color: '#475569',
          fontSize: 12,
        }}
      >
        Powered by Supabase Realtime + Next.js + Vercel
      </footer>

      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;600;700&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}
