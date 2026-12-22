"use client";

import {
  type CSSProperties,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { Freeze } from "remotion";
import { es } from "@/messages/es";
import {
  DailyTip,
  DURATION_IN_FRAMES,
  FPS,
  HEIGHT,
  WIDTH,
} from "@/remotion/DailyTip";

// The first and last frames are blank (scenes fade), so show this one instead.
const COVER_FRAME = 2 * FPS;

const t = es.landing.video;

const formatTime = (frame: number) => {
  const seconds = Math.floor(frame / FPS);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

// Remotion's built-in controls have hardcoded English labels, so we use our own.
const Controls = ({
  playerRef,
  onSeek,
}: {
  playerRef: RefObject<PlayerRef | null>;
  onSeek: () => void;
}) => {
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onFrame = (event: { detail: { frame: number } }) =>
      setFrame(event.detail.frame);

    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    player.addEventListener("ended", onPause);
    player.addEventListener("frameupdate", onFrame);
    return () => {
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("ended", onPause);
      player.removeEventListener("frameupdate", onFrame);
    };
  }, [playerRef]);

  const total = formatTime(DURATION_IN_FRAMES);
  const progress = `${(frame / (DURATION_IN_FRAMES - 1)) * 100}%`;

  return (
    <div className="mt-4 flex items-center gap-4">
      <button
        type="button"
        onClick={(event) => playerRef.current?.toggle(event)}
        className="glass-button min-h-11 min-w-28 px-4 font-semibold"
      >
        {playing ? t.pause : t.play}
      </button>
      <input
        type="range"
        min={0}
        max={DURATION_IN_FRAMES - 1}
        step={1}
        value={frame}
        onChange={(event) => {
          playerRef.current?.seekTo(Number(event.target.value));
          onSeek();
        }}
        aria-label={t.seek}
        aria-valuetext={`${formatTime(frame)} ${t.timeSeparator} ${total}`}
        className="seek-slider h-11 min-w-0 flex-1"
        style={{ "--progress": progress } as CSSProperties}
      />
      <span className="text-sm text-muted tabular-nums">
        {formatTime(frame)}
      </span>
    </div>
  );
};

const renderPoster = () => (
  <Freeze frame={COVER_FRAME}>
    <DailyTip />
  </Freeze>
);

export const DailyTipPlayer = () => {
  const playerRef = useRef<PlayerRef>(null);
  // Seeking before the first play must also reveal the video.
  const [hasSeeked, setHasSeeked] = useState(false);

  return (
    <div className="w-full max-w-xs">
      <Player
        ref={playerRef}
        component={DailyTip}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        compositionWidth={WIDTH}
        compositionHeight={HEIGHT}
        clickToPlay
        moveToBeginningWhenEnded={false}
        renderPoster={renderPoster}
        posterFillMode="composition-size"
        showPosterWhenUnplayed={!hasSeeked}
        showPosterWhenEnded
        className="rounded-xl ring-1 ring-line"
        style={{ width: "100%" }}
      />
      <Controls playerRef={playerRef} onSeek={() => setHasSeeked(true)} />
    </div>
  );
};
