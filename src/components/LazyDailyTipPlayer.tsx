"use client";

import dynamic from "next/dynamic";

// Remotion reads the current time while rendering, which Next.js does not allow
// during prerendering. Loading it in the browser only keeps the page static.
export const LazyDailyTipPlayer = dynamic(
  () => import("./DailyTipPlayer").then((module) => module.DailyTipPlayer),
  {
    ssr: false,
    // Same size as the player and its controls, to avoid a layout shift.
    loading: () => (
      <div className="w-full max-w-xs pb-15">
        <div className="aspect-9/16 rounded-xl bg-line" />
      </div>
    ),
  },
);
