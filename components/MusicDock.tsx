'use client';

import { useState } from 'react';
import { SPOTIFY_PLAYLIST } from '@/lib/constants';

export default function MusicDock() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Music pill strip */}
      <div className="glass-panel rounded-full px-4 py-3 flex items-center gap-4">
        {/* Spinning album disc */}
        <div className="relative w-10 h-10 flex-shrink-0">
          <div
            className={`w-10 h-10 rounded-full border-2 border-white/20 ${
              isPlaying ? 'animate-spin-slow' : ''
            }`}
            style={{
              background:
                'conic-gradient(from 0deg, var(--espresso), var(--wood), var(--caramel), var(--espresso))',
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-black/50" />
            </div>
          </div>
        </div>

        {/* Track info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate" style={{ color: 'var(--cream)' }}>
            Deep Focus
          </p>
          <p className="text-xs text-white/50">Spotify · Café Vibes</p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
            style={{ color: 'var(--cream)' }}
            title="Toggle Music (M)"
          >
            {isPlaying ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
            style={{ color: 'var(--cream)' }}
            title="Toggle Spotify Player"
          >
            <span className="text-lg">♪</span>
          </button>
        </div>
      </div>

      {/* Expandable Spotify embed */}
      {isExpanded && (
        <div className="mt-2 rounded-xl overflow-hidden transition-all">
          <iframe
            src={`https://open.spotify.com/embed/playlist/${SPOTIFY_PLAYLIST}?utm_source=generator&theme=0`}
            width="100%"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            style={{ borderRadius: '12px' }}
          />
        </div>
      )}
    </div>
  );
}
