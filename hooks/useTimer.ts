'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { MODES, SESSION_STORAGE_KEY } from '@/lib/constants';

export type Mode = keyof typeof MODES;

export interface Session {
  mode: Mode;
  completedAt: string;
}

export function useTimer() {
  const [mode, setMode] = useState<Mode>('focus');
  const [timeLeft, setTimeLeft] = useState(MODES.focus.duration);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState<Session[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load sessions from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_STORAGE_KEY);
      if (stored) {
        setSessions(JSON.parse(stored));
      }
    } catch {}
  }, []);

  // Save sessions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessions));
    } catch {}
  }, [sessions]);

  // Timer tick
  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Timer completed
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          setIsRunning(false);

          if (mode === 'focus') {
            setSessions((s) => [
              ...s,
              { mode: 'focus', completedAt: new Date().toISOString() },
            ]);
          }

          // Play beep sound
          playBeep();

          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, mode]);

  const playBeep = useCallback(() => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.frequency.setValueAtTime(660, audioCtx.currentTime);
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.8);

      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + 0.8);
    } catch {}
  }, []);

  const togglePlay = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(MODES[mode].duration);
  }, [mode]);

  const switchMode = useCallback(
    (newMode: Mode) => {
      setIsRunning(false);
      setMode(newMode);
      setTimeLeft(MODES[newMode].duration);
    },
    []
  );

  const focusSessions = sessions.filter((s) => s.mode === 'focus').length;

  // After 4 focus sessions, suggest long break
  const suggestLongBreak = focusSessions > 0 && focusSessions % 4 === 0;

  return {
    mode,
    timeLeft,
    isRunning,
    sessions,
    focusSessions,
    suggestLongBreak,
    togglePlay,
    reset,
    switchMode,
  };
}
