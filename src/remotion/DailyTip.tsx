import type { ReactNode } from "react";
import { loadFont as loadHeadingFont } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadBodyFont } from "@remotion/google-fonts/Figtree";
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

const { fontFamily: headingFont } = loadHeadingFont("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadBodyFont("normal", {
  weights: ["400", "500"],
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

// Same values as src/app/globals.css, which is not loaded when rendering a video.
const colors = {
  surface: "#062e32",
  foreground: "#eafbf3",
  accent: "#3fe0a0",
  accentDeep: "#18be7a",
  line: "#0a6b4a",
};

const GRADIENT_PERIOD = 8 * FPS;

const panel = {
  backgroundColor: colors.surface,
  border: `3px solid ${colors.line}`,
  borderRadius: 48,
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
          fontFamily: headingFont,
          fontSize: 340,
          fontWeight: 700,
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
      <div
        style={{
          fontFamily: headingFont,
          fontSize: 128,
          fontWeight: 700,
          lineHeight: 1.1,
        }}
      >
        {heading}
      </div>
    </Rise>
    <Rise at={40}>
      <div
        style={{
          fontSize: 64,
          fontWeight: 500,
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
      <div style={{ fontFamily: headingFont, fontSize: 76, fontWeight: 600 }}>
        {t.practice.heading}
      </div>
      <div style={{ fontSize: 56, fontWeight: 500, marginTop: 12 }}>
        {t.practice.repetition} {rep + 1}/{REPS}
      </div>
      {/* Green is only readable on a dark surface, not on the gradient. */}
      <div style={{ ...panel, marginTop: 40, padding: "24px 56px" }}>
        <div
          style={{
            borderBottom: `6px solid ${colors.accentDeep}`,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Squat depth={depth} color={colors.accent} />
        </div>
        <div
          style={{
            alignItems: "baseline",
            display: "flex",
            fontFamily: headingFont,
            fontSize: 150,
            fontVariantNumeric: "tabular-nums",
            fontWeight: 600,
            justifyContent: "space-between",
            marginTop: 16,
          }}
        >
          <span>{cue}</span>
          <span style={{ color: colors.accent }}>{secondsLeft}</span>
        </div>
      </div>
    </Scene>
  );
};

const Recap = () => (
  <Scene>
    <Rise>
      <div style={{ fontFamily: headingFont, fontSize: 108, fontWeight: 700 }}>
        {t.recap.heading}
      </div>
    </Rise>
    <div style={{ ...panel, marginTop: 48, padding: "8px 48px" }}>
      {t.recap.points.map((point, index) => (
        <Rise key={point} at={25 + index * 25}>
          <div
            style={{
              borderTop: index > 0 ? `3px solid ${colors.line}` : undefined,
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
      <div style={{ fontSize: 50, fontWeight: 500, marginTop: 24 }}>
        {t.recap.safety}
      </div>
    </Rise>
  </Scene>
);

/** The drifting page gradient, driven by the frame so that it renders to MP4. */
const Background = () => {
  const frame = useCurrentFrame();
  const drift = (1 - Math.cos((2 * Math.PI * frame) / GRADIENT_PERIOD)) / 2;

  return (
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(120deg, #083f43, #0a6556, #0c7c56, #083f43)",
        backgroundPosition: `${drift * 100}% 50%`,
        backgroundSize: "300% 300%",
      }}
    />
  );
};

export const DailyTip = () => (
  <AbsoluteFill
    style={{
      color: colors.foreground,
      fontFamily: bodyFont,
      textAlign: "left",
    }}
  >
    <Background />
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
