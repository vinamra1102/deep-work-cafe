'use client';

import { useState, useEffect, useCallback } from 'react';
import CafeBackground from '@/components/CafeBackground';
import TopBar from '@/components/TopBar';
import PomodoroPanel from '@/components/PomodoroPanel';
import MusicDock from '@/components/MusicDock';
import SessionHistory from '@/components/SessionHistory';
import { useTimer, Mode } from '@/hooks/useTimer';
import { SESSION_STORAGE_KEY } from '@/lib/constants';

export default function Home() {
  const [showHistory, setShowHistory] = useState(false);
  const [sessions, setSessions] = useState<any[]>([]);

  // Load sessions for history
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_STORAGE_KEY);
      if (stored) {
        setSessions(JSON.parse(stored));
      }
    } catch {}
  }, []);

  // Listen for storage changes
  useEffect(() => {
    const handleStorage = () => {
      try {
        const stored = localStorage.getItem(SESSION_STORAGE_KEY);
        if (stored) {
          setSessions(JSON.parse(stored));
        }
      } catch {}
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case ' ':
          e.preventDefault();
          // Play/pause is handled by PomodoroPanel internally
          break;
        case 'r':
          // Reset is handled by PomodoroPanel internally
          break;
        case 'h':
          setShowHistory((prev) => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <CafeBackground />

      {/* Top bar */}
      <TopBar />

      {/* Main content - centered dock */}
      <div className="fixed inset-0 z-10 flex items-end justify-center pb-8 px-4">
        <div className="w-full max-w-md space-y-4">
          {/* Music dock */}
          <MusicDock />

          {/* Pomodoro panel */}
          <PomodoroPanel />
        </div>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="fixed bottom-4 left-4 z-20">
        <button
          onClick={() => setShowHistory(true)}
          className="text-xs text-white/30 hover:text-white/60 transition-colors"
        >
          Press H for history
        </button>
      </div>

      {/* Session history modal */}
      <SessionHistory
        sessions={sessions}
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
      />
    </main>
  );
}
