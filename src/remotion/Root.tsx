import { Composition } from "remotion";
import {
  DailyTip,
  DURATION_IN_FRAMES,
  FPS,
  HEIGHT,
  WIDTH,
} from "./DailyTip";

export const Root = () => (
  <Composition
    id="DailyTip"
    component={DailyTip}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
