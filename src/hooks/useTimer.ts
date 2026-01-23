/**
 * Timer Hooks - 메인 타이머 & 턴 타이머
 */
'use client';

import { useState, useEffect, useCallback } from 'react';

// 메인 타이머 훅 (분:초 형식)
export function useMainTimer(endTime: Date | null) {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!endTime) {
      setIsRunning(false);
      return;
    }

    setIsRunning(true);
    
    const tick = () => {
      const diff = endTime.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft(0);
        setIsRunning(false);
        return;
      }
      setTimeLeft(Math.ceil(diff / 1000));
    };

    tick();
    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  const formatTime = useCallback((seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
  }, []);

  return {
    timeLeft,
    formattedTime: formatTime(timeLeft),
    isRunning,
    isWarning: timeLeft <= 60 && timeLeft > 0,
  };
}

// 턴 타이머 훅 (소수점 1자리 초 형식)
export function useTurnTimer(endTime: Date | null) {
  const [timeLeft, setTimeLeft] = useState<number>(30);

  useEffect(() => {
    if (!endTime) {
      setTimeLeft(30);
      return;
    }

    const tick = () => {
      const diff = endTime.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft(0);
        return;
      }
      setTimeLeft(diff / 1000);
    };

    tick();
    const interval = setInterval(tick, 50);

    return () => clearInterval(interval);
  }, [endTime]);

  return {
    timeLeft,
    formattedTime: timeLeft.toFixed(1),
  };
}

// 정적 시간 포맷팅 (타이머 미시작 시 사용)
export function formatStaticTime(minutes: number): string {
  const m = minutes;
  return `${m < 10 ? '0' + m : m}:00`;
}
