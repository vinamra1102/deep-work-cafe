'use client';

import { useTimer, Mode } from '@/hooks/useTimer';
import { MODES } from '@/lib/constants';

export default function PomodoroPanel() {
  const {
    mode,
    timeLeft,
    isRunning,
    focusSessions,
    suggestLongBreak,
    togglePlay,
    reset,
    switchMode,
  } = useTimer();

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = 1 - timeLeft / MODES[mode].duration;

  const modeKeys = Object.keys(MODES) as Mode[];

  return (
    <div className="glass-panel rounded-2xl p-6 w-full max-w-md mx-auto mobile-dock">
      {/* Mode tabs */}
      <div className="flex gap-2 mb-4 mobile-tabs">
        {modeKeys.map((key) => (
          <button
            key={key}
            onClick={() => switchMode(key)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              mode === key
                ? 'text-white'
                : 'text-white/60 hover:text-white/80'
            }`}
            style={{
              background:
                mode === key
                  ? 'rgba(232, 196, 154, 0.18)'
                  : 'transparent',
            }}
          >
            {MODES[key].label}
            {suggestLongBreak && key === 'longBreak' && (
              <span className="ml-1 text-xs">💡</span>
            )}
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-full h-1 rounded-full bg-white/10 mb-4 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-linear"
          style={{
            width: `${progress * 100}%`,
            backgroundColor: MODES[mode].color,
          }}
        />
      </div>

      {/* Timer */}
      <div className="text-center mb-6">
        <span
          className="font-mono font-extralight mobile-timer"
          style={{
            fontSize: '56px',
            color: 'var(--cream)',
            letterSpacing: '0.05em',
          }}
        >
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </span>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between" style={{ minHeight: '56px' }}>
        <button
          onClick={reset}
          className="text-2xl transition-colors hover:text-white flex items-center justify-center"
          style={{ color: 'var(--cream)', width: '56px', height: '56px' }}
          title="Reset (R)"
        >
          ↺
        </button>

        <button
          onClick={togglePlay}
          className="rounded-full flex items-center justify-center transition-all hover:scale-105"
          style={{
            width: '56px',
            height: '56px',
            backgroundColor: MODES[mode].color,
            boxShadow: `0 0 20px ${MODES[mode].color}66`,
          }}
          title="Play/Pause (Space)"
        >
          {isRunning ? (
            <svg
              className="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 text-white ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      {/* Session dots */}
      <div className="mt-4 flex items-center justify-center gap-2 min-h-[24px]">
        {focusSessions === 0 ? (
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>No sessions yet</span>
        ) : (
          <>
            {Array.from({ length: Math.min(focusSessions, 12) }).map(
              (_, i) => (
                <span
                  key={i}
                  className="rounded-full"
                  style={{ width: '8px', height: '8px', backgroundColor: 'var(--caramel)', opacity: 0.8 }}
                />
              )
            )}
            {focusSessions > 12 && (
              <span className="text-xs" style={{ color: 'var(--caramel)' }}>
                +{focusSessions - 12}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}
