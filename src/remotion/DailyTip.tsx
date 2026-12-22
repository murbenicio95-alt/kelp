import type { ReactNode } from "react";
import { loadFont } from "@remotion/google-fonts/Geist";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Series,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { es } from "../messages/es";
import { Squat } from "./Squat";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

const REPS = 4;
const DOWN = 3 * FPS;
const HOLD = 1 * FPS;
const UP = 2 * FPS;
const REP = DOWN + HOLD + UP;

const SCENES = {
  intro: 6 * FPS,
  problem: 8 * FPS,
  tip: 10 * FPS,
  practice: REPS * REP,
  recap: 8 * FPS,
  outro: 4 * FPS,
};

export const DURATION_IN_FRAMES = Object.values(SCENES).reduce(
  (total, frames) => total + frames,
  0,
);

const colors = {
  background: "#0d1a14",
  foreground: "#e6efe8",
  muted: "#a3b8ab",
  accent: "#7fd0a5",
  line: "#294236",
};

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const t = es.dailyTip;

/** Full-frame scene that fades in and out at its own edges. */
const Scene = ({ children }: { children: ReactNode }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(
    frame,
    [0, 12, durationInFrames - 12, durationInFrames - 1],
    [0, 1, 1, 0],
    clamp,
  );

  return (
    <AbsoluteFill
      style={{ opacity, padding: "240px 96px", justifyContent: "center" }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Slides its children up into place, starting at the given frame. */
const Rise = ({ at = 0, children }: { at?: number; children: ReactNode }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [at, at + 24], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        opacity: progress,
        transform: `translateY(${(1 - progress) * 50}px)`,
      }}
    >
      {children}
    </div>
  );
};

const Brand = ({ caption }: { caption: string }) => (
  <Scene>
    <Rise>
      <div
        style={{
          color: colors.accent,
          fontSize: 340,
          fontWeight: 600,
          letterSpacing: "-0.04em",
          lineHeight: 1.1,
        }}
      >
        {t.brand}
      </div>
    </Rise>
    <Rise at={20}>
      <div style={{ fontSize: 72 }}>{caption}</div>
    </Rise>
  </Scene>
);

const Statement = ({ heading, body }: { heading: string; body: string }) => (
  <Scene>
    <Rise>
      <div style={{ fontSize: 128, fontWeight: 600, lineHeight: 1.1 }}>
        {heading}
      </div>
    </Rise>
    <Rise at={40}>
      <div
        style={{
          color: colors.muted,
          fontSize: 60,
          lineHeight: 1.4,
          marginTop: 56,
        }}
      >
        {body}
      </div>
    </Rise>
  </Scene>
);

const Practice = () => {
  const frame = useCurrentFrame();
  const rep = Math.min(REPS - 1, Math.floor(frame / REP));
  const repFrame = frame - rep * REP;

  const depth = interpolate(
    repFrame,
    [0, DOWN, DOWN + HOLD, REP],
    [0, 1, 1, 0],
    { ...clamp, easing: Easing.inOut(Easing.sin) },
  );

  let cue = t.practice.up;
  let phaseEnd = REP;
  if (repFrame < DOWN) {
    cue = t.practice.down;
    phaseEnd = DOWN;
  } else if (repFrame < DOWN + HOLD) {
    cue = t.practice.hold;
    phaseEnd = DOWN + HOLD;
  }
  const secondsLeft = Math.ceil((phaseEnd - repFrame) / FPS);

  return (
    <Scene>
      <div style={{ fontSize: 76, fontWeight: 600 }}>{t.practice.heading}</div>
      <div style={{ color: colors.muted, fontSize: 52, marginTop: 12 }}>
        {t.practice.repetition} {rep + 1}/{REPS}
      </div>
      <div
        style={{
          borderBottom: `6px solid ${colors.line}`,
          display: "flex",
          justifyContent: "center",
          marginTop: 40,
        }}
      >
        <Squat depth={depth} color={colors.accent} />
      </div>
      <div
        style={{
          alignItems: "baseline",
          display: "flex",
          fontSize: 150,
          fontVariantNumeric: "tabular-nums",
          fontWeight: 600,
          justifyContent: "space-between",
          marginTop: 32,
        }}
      >
        <span>{cue}</span>
        <span style={{ color: colors.accent }}>{secondsLeft}</span>
      </div>
    </Scene>
  );
};

const Recap = () => (
  <Scene>
    <Rise>
      <div style={{ fontSize: 108, fontWeight: 600 }}>{t.recap.heading}</div>
    </Rise>
    <div style={{ marginTop: 48 }}>
      {t.recap.points.map((point, index) => (
        <Rise key={point} at={25 + index * 25}>
          <div
            style={{
              borderTop: `3px solid ${colors.line}`,
              fontSize: 68,
              padding: "40px 0",
            }}
          >
            {point}
          </div>
        </Rise>
      ))}
    </div>
    <Rise at={110}>
      <div style={{ color: colors.muted, fontSize: 48, marginTop: 24 }}>
        {t.recap.safety}
      </div>
    </Rise>
  </Scene>
);

export const DailyTip = () => (
  <AbsoluteFill
    style={{
      backgroundColor: colors.background,
      color: colors.foreground,
      fontFamily,
    }}
  >
    <Series>
      <Series.Sequence durationInFrames={SCENES.intro}>
        <Brand caption={t.label} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.problem}>
        <Statement {...t.problem} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.tip}>
        <Statement {...t.tip} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.practice}>
        <Practice />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.recap}>
        <Recap />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENES.outro}>
        <Brand caption={t.outro} />
      </Series.Sequence>
    </Series>
  </AbsoluteFill>
);
