# Deep Work Café ☕

A focused work environment for your browser. Sit down, start the timer, let the café music play.

Inspired by [saloon.wtf](https://saloon.wtf).

## Features

- **Pomodoro timer** — Focus (25 min), Short Break (5 min), Long Break (15 min)
- **Session tracking** — dots fill up as you complete sessions, persisted in localStorage
- **Live café music** — Spotify lo-fi café playlist embedded, plays in the background
- **People online** — live count of who's in the café right now (Supabase Realtime presence)
- **Live clock** — always shows the current time
- **Keyboard shortcuts** — `Space` play/pause · `R` reset · `1/2/3` switch modes · `M` music · `H` history

## Stack

- [Next.js 15](https://nextjs.org) — App Router + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Supabase Realtime](https://supabase.com) — presence channel for online count
- [Spotify Embed](https://developer.spotify.com/documentation/embeds) — no API keys needed
- Deployed on [Vercel](https://vercel.com)

## Local setup

```bash
git clone https://github.com/vinamra1102/deep-work-cafe
cd deep-work-cafe
npm install
```

Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Background image

The café background with the painted wall sign is in `/public/cafe-bg.png`. Generated with DALL-E, typography added via ChatGPT image edit.

## License

MIT
