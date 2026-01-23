/**
 * Admin Layout - 관리자 전용 레이아웃
 */

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;600;700&family=Noto+Sans+KR:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Admin Panel Container */}
      <main
        style={{
          minHeight: '100vh',
          fontFamily: "'Rajdhani', sans-serif",
        }}
      >
        {children}
      </main>
    </>
  );
}
