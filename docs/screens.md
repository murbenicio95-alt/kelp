# Kelp screens: index

The Kelp mockup contains 195 screens. Their full contents are in
`docs/screens/`, one file per area. Read the file for an area before
building anything in it, and match the wording in the mockup exactly.

| File | Area | Screens |
|---|---|---|
| `screens/01-daily-loop.md` | Daily loop: today, plan, workout, streaks | 26 |
| `screens/02-onboarding.md` | Onboarding, survey, account, language | 20 |
| `screens/03-social-video.md` | Feed, video maker, profiles, moderation | 27 |
| `screens/04-character-rewards.md` | Kel, outfits, store, kelp points, quests | 19 |
| `screens/05-gym-kelpo.md` | Kelpo, the gym version | 4 |
| `screens/06-looks-style.md` | Style, wardrobe, scent, skin, grooming | 26 |
| `screens/07-wellness.md` | Food, sleep, mood, tracking, coach | 21 |
| `screens/08-speaking.md` | Words, speaking practice, confidence | 5 |
| `screens/09-settings-system.md` | Settings, legal, help, system states | 13 |
| `screens/10-devices.md` | Desktop, iPad, TV, watch, fold, headset, fridge | 18 |
| `screens/11-reference.md` | Idea toolbox and design research boards | 13 |

## Rules for using these files

- The bullets under each screen are the real text from the mockup.
  Use that wording. Do not rewrite it in your own words.
- All user-facing text is Spanish. Strings live in `src/messages/es.ts`.
- Design rules are in `docs/design.md`. Product rules are in `CLAUDE.md`.
  Both win over anything in these files if they ever disagree.
- `screens/11-reference.md` is research, not screens. Do not build it.

## Not to be built

`DatingHub`, `DatingPhotos` and `DatingBoundaries` are leftovers from an
earlier direction. Kelp is not a dating app. Delete them from the mockup
when convenient; never build them.
