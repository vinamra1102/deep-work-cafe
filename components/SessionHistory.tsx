'use client';

import { Session } from '@/hooks/useTimer';
import { MODES } from '@/lib/constants';

interface SessionHistoryProps {
  sessions: Session[];
  isOpen: boolean;
  onClose: () => void;
}

export default function SessionHistory({
  sessions,
  isOpen,
  onClose,
}: SessionHistoryProps) {
  if (!isOpen) return null;

  const focusSessions = sessions.filter((s) => s.mode === 'focus');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="glass-panel rounded-2xl p-6 w-full max-w-sm mx-4 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h2
            className="text-lg font-medium"
            style={{ color: 'var(--cream)' }}
          >
            Session History
          </h2>
          <button
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {focusSessions.length === 0 ? (
          <p className="text-sm text-white/50 text-center py-8">
            No focus sessions completed yet.
            <br />
            Start your first focus session!
          </p>
        ) : (
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {focusSessions
              .slice()
              .reverse()
              .map((session, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 px-3 rounded-lg bg-white/5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: MODES[session.mode].color,
                      }}
                    />
                    <span className="text-sm" style={{ color: 'var(--cream)' }}>
                      {MODES[session.mode].label}
                    </span>
                  </div>
                  <span className="text-xs text-white/40">
                    {new Date(session.completedAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              ))}
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-sm text-white/50 text-center">
            {focusSessions.length} focus session
            {focusSessions.length !== 1 ? 's' : ''} completed
          </p>
        </div>
      </div>
    </div>
  );
}
