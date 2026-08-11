'use client';

import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';

export function useOnlineCount() {
  const [online, setOnline] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (supabase) {
      // Real Supabase presence
      const channel = supabase.channel('deep-work-cafe', {
        config: { presence: { key: crypto.randomUUID() } },
      });

      channel.on('presence', { event: 'sync' }, () => {
        setOnline(Object.keys(channel.presenceState()).length);
      });

      channel.subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({ at: Date.now() });
        }
      });

      return () => {
        supabase!.removeChannel(channel);
      };
    } else {
      // Fallback: simulate online count
      const base = 20 + Math.floor(Math.random() * 16); // 20-35
      setOnline(base);

      intervalRef.current = setInterval(() => {
        setOnline((prev) => {
          const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
          return Math.max(1, prev + delta);
        });
      }, 8000);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, []);

  return online;
}
