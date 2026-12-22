# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What Kelp is

Kelp is a fitness, wellness and self-improvement app. Its core product is two features:

- **Daily video**: one new AI-generated video per day, 60 seconds long, on a fitness, wellness or self-improvement topic.
- **Workout split planner**: users plan how their training is divided across the week (for example push/pull/legs, upper/lower or full body).

They are the core product but not the first build step: `docs/roadmap.md` decides build order.

## Status

What exists: a static landing page (Next.js App Router, TypeScript, Tailwind) and one hand-written sample video in `src/remotion/` (Remotion, vertical 1080x1920, 30 fps, no audio). The landing page plays it live from code with `@remotion/player` (`src/components/DailyTipPlayer.tsx`), not from the rendered MP4. That component has its own controls because Remotion's built-in ones have hardcoded English labels. Import it through `LazyDailyTipPlayer.tsx`: rendering Remotion on the server breaks `npm run build`. Sign up, log in and log out exist (see Auth). The onboarding survey exists (see Survey). AI video generation and the planner are not built. The landing page copy is translated from `DLanding` in `docs/screens/10-devices.md`, in the future tense because nothing it describes has shipped. Items in the "Now" and "Next" lists of `docs/roadmap.md` are marked "Próximamente", everything after that "Más adelante". Promise only that creating an account will be free, because a paid tier (Kelp+) is planned. Its log in, sign up, store and legal links are left out until those pages exist. Never add counters, reviews or numbers that are not real. There is no test runner; when one is added, document how to run a single test here.

Read `AGENTS.md` before writing Next.js code: this version differs from older ones.

## Commands

- `npm install`: install dependencies
- `npm run dev`: run locally at http://localhost:3000
- `npm run build`: production build, including type checking
- `npm run lint`: ESLint
- `npm run video:preview`: open the sample video in Remotion Studio
- `npm run video:render`: render it to `out/daily-tip.mp4` (git-ignored)

Keep `remotion` and all `@remotion/*` packages on the same exact version. Remotion's bundler does not know the `@/` alias, so use relative imports in `src/remotion/`.

### Running commands

Run small, single-purpose shell commands that the user can read before approving. One command does one thing. Do not:

- bundle several scripts or steps into one long command
- write a script inside a shell command; create it as a file first, then run it separately
- start background programs inside a larger command

## Project docs

- `docs/design.md`: the source of truth for colors, fonts and motion. Where the Design section below differs, `docs/design.md` wins.
- `docs/screens.md`: index of the mockup screens. Before building a screen, read its area file in `docs/screens/` and use the exact wording there, translated as described below. Do not rewrite it.
- `docs/roadmap.md`: decides build order: what ships in version one and what is held for later. Check it before starting a feature.

## Auth

Supabase email and password auth, server-side only (`@supabase/ssr`, server actions in `src/app/(auth)/actions.ts`). Settings come from `.env.local` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`), which is git-ignored and must stay that way.

- Every protected page or action must call `requireUser()` from `src/lib/auth.ts`, inside `<Suspense>` for pages. Also add the path to `matcher` in `src/proxy.ts`, which refreshes the session and redirects early but is not the security check.
- `/auth/callback` handles the email confirmation link. Its full URL must be in the redirect URLs allowed in Supabase.
- `/today` is a placeholder. It sends people who have not finished the survey to `/survey`.
- `/signup` is not linked from the landing page. Before opening it to the public it needs the Terms and Privacy Policy agreement from the mockup, account deletion, and an email provider (Supabase's built-in one only emails project team members).

## Survey

One question per screen at `/survey/[step]`. Questions, their order and option values are in `src/lib/survey.ts`; the values must match the checks in `supabase/migrations/`. Migrations are run by hand in the Supabase SQL editor.

- Answers go in `survey_answers`, one row per user, with row level security.
- A database trigger sets `is_under_18` and rejects anyone under 13. It is recomputed only when the row is saved, so it can stay true after an 18th birthday.
- Users under 18 are not asked their weight or offered "lose fat"; the trigger also removes both.
- The last question opens `/today` with a full page load. With `cacheComponents`, Next.js keeps visited pages hidden, and one that redirected while rendering repeats that redirect when shown again.
- Left out because the features do not exist: the daily reminder switch and the `SurveyPlan` summary.

## Product rules

- **Spanish first.** Write all user-facing text in Spanish: UI, video scripts, captions, emails and error messages. Other languages may come later, so UI strings go in `src/messages/es.ts`, not in components.
- **Translating the mockup.** The mockup text is in English. Translate it into neutral Latin American Spanish, addressing the user as "tú", and keep the meaning exact: do not add, drop or soften anything.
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

Summary of `docs/design.md`, which has the full palette, motion classes and accessibility floors.

- **Kel**: the mascot, small, round and green, with a leaf crown, a simple face, arms and legs.
- **Kelpo**: Kel's buff gym version.
- **Clothing**: drawn as layers that never cover Kel's eyes or mouth.
- **Background**: animated gradient, `#083F43`, `#0A6556`, `#0C7C56`, `#083F43`. Dark surfaces on top of it use `#062E32`.
- **Text**: `#EAFBF3`, or muted `#C6E8DC`. Never green.
- **Greens** `#3FE0A0` and `#18BE7A`: only for accents, buttons and icons on dark surfaces.
- **Borders** `#0A6B4A`, **warning** `#F2C14E`, **error** `#FF9C94`.
- **Fonts**: Bricolage Grotesque for headings, Figtree for body text.
- **Buttons**: primary is solid green with dark text. Others are glass. Radius 16px, never a pill.

Measured contrast (WCAG AA needs 4.5): directly on the gradient, `#EAFBF3` is at least 4.86, but `#C6E8DC` drops to 3.96 and text on a glass button to 3.61. So use only `#EAFBF3` directly on the gradient, and put muted text and glass buttons on dark surfaces.

Colors and fonts are defined as Tailwind tokens in `src/app/globals.css`; use those instead of hex values. Rendered videos do not load that file, so `src/remotion/DailyTip.tsx` repeats the colors and gradient and loads the fonts itself: change both together. `src/components/Kel.tsx` is a first draft of Kel; Kelpo is not drawn yet.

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
- Which ages count as a teen, and how the app asks
