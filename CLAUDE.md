# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What Kelp is

Kelp is a fitness, wellness and self-improvement app. It has two core features:

- **Daily video**: one new AI-generated video per day, 60 seconds long, on a fitness, wellness or self-improvement topic.
- **Workout split planner**: users plan how their training is divided across the week (for example push/pull/legs, upper/lower or full body).

## Status

What exists: a static landing page (Next.js App Router, TypeScript, Tailwind) and one hand-written sample video in `src/remotion/` (Remotion, vertical 1080x1920, 30 fps, no audio). The landing page plays it live from code with `@remotion/player` (`src/components/DailyTipPlayer.tsx`), not from the rendered MP4. That component has its own controls because Remotion's built-in ones have hardcoded English labels. Import it through `LazyDailyTipPlayer.tsx`: rendering Remotion on the server breaks `npm run build`. Supabase, Vercel, AI video generation and the planner are not set up yet. There is no test runner; when one is added, document how to run a single test here.

Read `AGENTS.md` before writing Next.js code: this version differs from older ones.

## Commands

- `npm install`: install dependencies
- `npm run dev`: run locally at http://localhost:3000
- `npm run build`: production build, including type checking
- `npm run lint`: ESLint
- `npm run video:preview`: open the sample video in Remotion Studio
- `npm run video:render`: render it to `out/daily-tip.mp4` (git-ignored)

Keep `remotion` and all `@remotion/*` packages on the same exact version. Remotion's bundler does not know the `@/` alias, so use relative imports in `src/remotion/`.

## Product rules

- **Spanish first.** Write all user-facing text in Spanish: UI, video scripts, captions, emails and error messages. Other languages may come later, so UI strings go in `src/messages/es.ts`, not in components.
- Code, identifiers, comments and commits are in English.
- **Free stack.** Everything should run on free tiers. Raise it with the user before adding a paid service or anything likely to exceed a free limit.

## Rules

Product and safety:

- Kelp is not a dating app.
- No looks score.
- No face-reshaping or body-slimming filters.
- No calorie targets for teens.
- No loot boxes.
- No cash payouts for kelp points.
- No shame notifications.

Content and design:

- Spanish first (details under Product rules).
- Kel's clothes never cover his eyes or mouth.
- Avoid purple gradients, pill buttons, emoji icons, em dashes and fake counters.

Required before launch:

- Privacy policy
- Terms
- Account deletion
- Cookie consent

## Design

- **Kel**: the mascot, a small green kelp character with a leaf crown.
- **Kelpo**: Kel's buff gym version.
- **Clothing**: drawn as layers that never cover Kel's eyes or mouth.
- **Background**: dark teal gradient, `#0B3B3C` (top) to `#062426` (bottom).
- **Text**: `#EAFBF3`, muted `#C6E8DC`.
- **Accent greens**: `#3FE0A0` and `#18BE7A`.
- **Borders** `#1B6666`, **warning** `#F2C14E`, **error** `#FF9C94`.
- **Fonts**: Bricolage Grotesque for headings, Figtree for body text.
- **Buttons**: translucent glass with background blur, not pill-shaped (see Rules).

Colors and fonts are defined as Tailwind tokens in `src/app/globals.css`; use those instead of hex values. `src/components/Kel.tsx` is a first draft of Kel; Kelpo is not drawn yet. The scenes inside the sample video do not follow this section yet.

## Planned stack

- **Next.js**: frontend and server-side code
- **Supabase**: Postgres database, auth and file storage
- **Vercel**: hosting and deploys

## Architecture constraints

- Generate the daily video once and serve the same one to all users. Generating per user or per request would break the free-stack rule.
- Video is the heaviest use of storage and bandwidth. Check current Supabase and Vercel free limits before choosing where files live.
- Video rendering may outlast a serverless function's time limit, so don't assume it can run inside a Vercel request.
- User data such as workout splits lives in Supabase, protected by row level security so users can only access their own rows.
- The Supabase service role key bypasses row level security. Use it only in server code.

## Open decisions

Ask the user rather than assuming:

- Which tool generates the video, and whether it has a usable free tier
- Whether the daily video is published automatically or reviewed first
- Whether the app needs accounts from day one
- Which variety of Spanish to use (neutral Latin American, Spain or other)
