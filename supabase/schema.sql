-- ============================================
-- Trinity Force Game - Supabase Schema
-- ============================================
-- 이 SQL을 Supabase SQL Editor에서 실행하세요.
-- Dashboard > SQL Editor > New Query
-- ============================================

-- 1. game_state 테이블 생성
CREATE TABLE IF NOT EXISTS public.game_state (
    id TEXT PRIMARY KEY DEFAULT 'main',

    -- 화면 모드
    view_mode TEXT NOT NULL DEFAULT 'intro'
        CHECK (view_mode IN ('intro', 'waiting', 'turn', 'round', 'end', 'final')),

    -- 라운드 정보
    round INTEGER NOT NULL DEFAULT 1,

    -- 직업 인원
    merchant INTEGER NOT NULL DEFAULT 5,
    alchemist INTEGER NOT NULL DEFAULT 4,
    thief INTEGER NOT NULL DEFAULT 3,

    -- 유물 조각
    relic_a INTEGER NOT NULL DEFAULT 0,
    relic_b INTEGER NOT NULL DEFAULT 0,
    relic_c INTEGER NOT NULL DEFAULT 0,

    -- 랭킹 (JSON 배열)
    rankings JSONB NOT NULL DEFAULT '[]'::jsonb,

    -- 메인 타이머
    timer_minutes INTEGER NOT NULL DEFAULT 20,
    timer_state TEXT NOT NULL DEFAULT 'stopped'
        CHECK (timer_state IN ('running', 'stopped')),
    timer_end_time TIMESTAMPTZ,

    -- 턴 관련
    turn_player TEXT NOT NULL DEFAULT '',
    turn_timer_end TIMESTAMPTZ,

    -- 대기 관련
    waiting_player TEXT NOT NULL DEFAULT '',
    waiting_timer_end TIMESTAMPTZ,

    -- 타임스탬프
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. updated_at 자동 업데이트 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. updated_at 트리거 생성
DROP TRIGGER IF EXISTS update_game_state_updated_at ON public.game_state;
CREATE TRIGGER update_game_state_updated_at
    BEFORE UPDATE ON public.game_state
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 4. RLS (Row Level Security) 설정
ALTER TABLE public.game_state ENABLE ROW LEVEL SECURITY;

-- 5. 읽기 정책 (모든 사용자 허용 - 시청자용)
DROP POLICY IF EXISTS "Allow public read" ON public.game_state;
CREATE POLICY "Allow public read" ON public.game_state
    FOR SELECT
    USING (true);

-- 6. 쓰기 정책 (모든 사용자 허용 - 데모용)
-- 프로덕션에서는 인증된 사용자만 허용하도록 수정하세요
DROP POLICY IF EXISTS "Allow public write" ON public.game_state;
CREATE POLICY "Allow public write" ON public.game_state
    FOR ALL
    USING (true)
    WITH CHECK (true);

-- 7. Realtime 활성화
-- 방법 A: Supabase Dashboard > Table Editor > game_state > Settings > Enable Realtime
-- 방법 B: 아래 SQL 실행
DO $$
BEGIN
  -- supabase_realtime publication이 없으면 생성
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime'
  ) THEN
    CREATE PUBLICATION supabase_realtime;
  END IF;
END
$$;

-- game_state 테이블을 Realtime에 추가 (이미 있으면 무시)
DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.game_state;
EXCEPTION
  WHEN duplicate_object THEN
    NULL; -- 이미 추가되어 있으면 무시
END
$$;

-- 8. 초기 데이터 삽입 (없으면)
INSERT INTO public.game_state (id)
VALUES ('main')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- 확인용 쿼리
-- ============================================
-- SELECT * FROM public.game_state;
