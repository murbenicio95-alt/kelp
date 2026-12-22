# Kelp design system

Taken from the mockup. These are the real values used across all 195 screens.

## Colours

| Role | Hex |
|---|---|
| Text, primary | `#EAFBF3` |
| Text, muted | `#C6E8DC` |
| Text, dim | `#E3F7EE` |
| Background, deepest | `#04251F` |
| Surface, teal dark | `#083F43` |
| Surface, teal mid | `#062E32` |
| Surface, blue-teal | `#07405E` |
| Accent green, bright | `#46F0AB` |
| Accent green, primary | `#3FE0A0` |
| Accent green, mid | `#2EE09A` |
| Accent green, deep | `#18BE7A` |
| Accent green, darker | `#14B574` |
| Accent green, darkest | `#12A06C` / `#0F9B68` |
| Border / hairline | `#0A6B4A` |
| Pale mint (highlights) | `#7CF5C4`, `#9CF9D2`, `#B4FFDD` |
| Warning amber | `#F2C14E` |
| Error / alert | `#FF9C94` |
| Teal accent (secondary) | `#0E8A9A` |

## Background gradient

The animated page background:

```css
background: linear-gradient(120deg,#083F43,#0A6556,#0C7C56,#083F43);
background-size: 300% 300%;
animation: sh 8s ease infinite;   /* class .kg */
```

## Typography

- Headings: **Bricolage Grotesque**, weights 600 and 700
- Body: **Figtree**, weights 400, 500 and 600
- Loaded from Google Fonts in every screen

## Glass buttons ("liquid glass")

```css
background: linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.04));
backdrop-filter: blur(14px);
border: 1px solid rgba(234,251,243,.28);
box-shadow: inset 0 1px 0 rgba(255,255,255,.35);
border-radius: 16px;   /* rounded, never a pill */
```

Primary buttons are solid green (`#3FE0A0` into `#18BE7A`), not glass.

## Motion

All animations are disabled under `prefers-reduced-motion: reduce`.

| Class | Effect | Timing |
|---|---|---|
| `.kg` | gradient drift on backgrounds | 8s ease, infinite |
| `.bb` | rising bubbles | 7s linear, infinite |
| `.bob` | mascot floating up and down | 4s ease-in-out |
| `.br` | slow breathing scale (0.74 to 1.0) | 8s ease-in-out |
| `.tilt` | 3D Y-axis tilt, -16deg to 16deg | 6s ease-in-out |
| `.pop` | lift and scale on reward moments | 1.6s ease-in-out |

## Mascots

- **Kel**: small, round, green, leaf crown, simple face. Has arms and legs.
- **Kelpo**: the gym version. Same character, heavily muscled, anatomical
  shading on traps, delts, pecs, biceps, triceps, forearms, serratus, abs,
  obliques, quads and calves.
- **Outfit layering order**: body, bottoms, tops, shoes, glasses, hats.
  Garments are clipped to the body shape.
- **Hard rule**: nothing ever covers Kel's eyes or mouth.

## Accessibility floors

- Body text never smaller than 12px.
- Tap targets at least 44x44px; checkboxes at least 24x24px.
- Contrast must pass WCAG AA against the teal background.

## Never do

Purple gradients. Pill-shaped buttons. Emoji used as icons. Fake counters,
fake reviews, fake metrics. Cursor-follow animations. AI-generated-looking
images. Em dashes in copy. "Made with AI" badges.
