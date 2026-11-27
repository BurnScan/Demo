import { Composition } from "remotion";
import { BurnscanDemo } from "./BurnscanDemo";
import { TOTAL_FRAMES, FPS } from "./timeline";
import { V2Demo } from "./v2/V2Demo";
import { V2_FPS, V2_TOTAL } from "./v2/timeline";
import "./v2/fonts";
import "./fonts";
import "./app.css";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BurnscanDemo"
        component={BurnscanDemo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="BurnscanV2Demo"
        component={V2Demo}
        durationInFrames={V2_TOTAL}
        fps={V2_FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
