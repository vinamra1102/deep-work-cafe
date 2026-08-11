'use client';

import { useClock } from '@/hooks/useClock';
import { useOnlineCount } from '@/hooks/useOnlineCount';
import { SPOTIFY_URL, YT_MUSIC_URL } from '@/lib/constants';

export default function TopBar() {
  const time = useClock();
  const online = useOnlineCount();

  return (
    <div className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between py-4" style={{ paddingLeft: '28px', paddingRight: '28px' }}>
      {/* Clock - left */}
      <div
        className="text-xl font-light tracking-wide"
        style={{ color: 'var(--cream)' }}
      >
        {time}
      </div>

      {/* Online counter - center */}
      <div className="flex items-center gap-2">
        <span
          className="inline-block w-2 h-2 rounded-full animate-pulse-green"
          style={{ backgroundColor: '#4ade80' }}
        />
        <span className="text-sm" style={{ color: 'var(--cream)' }}>
          {online} online
        </span>
      </div>

      {/* Links - right */}
      <div className="flex items-center gap-4">
        <a
          href={SPOTIFY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-sm transition-colors hover:text-white"
          style={{ color: 'var(--cream)' }}
        >
          Spotify
          <span className="text-xs">↗</span>
        </a>
        <a
          href={YT_MUSIC_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-sm transition-colors hover:text-white"
          style={{ color: 'var(--cream)' }}
        >
          YT Music
          <span className="text-xs">↗</span>
        </a>
      </div>
    </div>
  );
}
