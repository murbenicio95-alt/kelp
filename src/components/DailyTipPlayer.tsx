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
  const elapsed =
    frame === DURATION_IN_FRAMES - 1 ? total : formatTime(frame);
  const progress = `${(frame / (DURATION_IN_FRAMES - 1)) * 100}%`;

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 rounded-2xl border border-line bg-surface p-3">
      <button
        type="button"
        onClick={(event) => playerRef.current?.toggle(event)}
        className="primary-button min-h-11 min-w-28 px-4 font-semibold"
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
        aria-valuetext={`${elapsed} ${t.timeSeparator} ${total}`}
        className="seek-slider order-first h-11 w-full min-w-0 sm:order-none sm:w-auto sm:flex-1"
        style={{ "--progress": progress } as CSSProperties}
      />
      <span className="whitespace-nowrap text-foreground tabular-nums">
        {elapsed} / {total}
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
    <div className="mx-auto w-full max-w-md">
      {/* Not clickToPlay: with a composition-size poster, Remotion handles the
          click twice, so the video would start and pause at once. */}
      <div
        className="cursor-pointer"
        onClick={(event) => playerRef.current?.toggle(event)}
      >
        <Player
          ref={playerRef}
          component={DailyTip}
          durationInFrames={DURATION_IN_FRAMES}
          fps={FPS}
          compositionWidth={WIDTH}
          compositionHeight={HEIGHT}
          clickToPlay={false}
          moveToBeginningWhenEnded={false}
          renderPoster={renderPoster}
          posterFillMode="composition-size"
          showPosterWhenUnplayed={!hasSeeked}
          showPosterWhenEnded
          className="rounded-2xl ring-4 ring-surface"
          style={{ width: "100%" }}
        />
      </div>
      <Controls playerRef={playerRef} onSeek={() => setHasSeeked(true)} />
    </div>
  );
};
