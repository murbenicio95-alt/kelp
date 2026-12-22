# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What Kelp is

Kelp is a fitness, wellness and self-improvement app. It has two core features:

- **Daily video**: one new AI-generated video per day, 60 seconds long, on a fitness, wellness or self-improvement topic.
- **Workout split planner**: users plan how their training is divided across the week (for example push/pull/legs, upper/lower or full body).

## Status

Only a static landing page exists (Next.js App Router, TypeScript, Tailwind). Supabase, Vercel, the daily video and the planner are not set up yet. There is no test runner; when one is added, document how to run a single test here.

Read `AGENTS.md` before writing Next.js code: this version differs from older ones.

## Commands

- `npm install`: install dependencies
- `npm run dev`: run locally at http://localhost:3000
- `npm run build`: production build, including type checking
- `npm run lint`: ESLint

## Product rules

- **Spanish first.** Write all user-facing text in Spanish: UI, video scripts, captions, emails and error messages. Other languages may come later, so UI strings go in `src/messages/es.ts`, not in components.
- Code, identifiers, comments and commits are in English.
- **Free stack.** Everything should run on free tiers. Raise it with the user before adding a paid service or anything likely to exceed a free limit.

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
