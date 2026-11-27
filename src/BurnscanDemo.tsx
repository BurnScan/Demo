import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Background } from "./components/Background";
import { AppWindow } from "./components/AppWindow";
import { Cursor } from "./components/Cursor";
import { LowerThird } from "./components/LowerThird";
import { Intro } from "./scenes/Intro";
import { Outro } from "./scenes/Outro";
import { CLICKS, SCENES, TOTAL_FRAMES, VOICE } from "./timeline";

export const BurnscanDemo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#080c13" }}>
      <Background />
      <Intro />

      <AppWindow frame={frame} />

      <Sequence
        from={SCENES.calendar.from}
        durationInFrames={SCENES.calendar.to - SCENES.calendar.from}
        name="Calendar caption"
      >
        <LowerThird
          index="01"
          label="The record"
          text="Every month since 2000, scored against history."
          durationInFrames={SCENES.calendar.to - SCENES.calendar.from}
        />
      </Sequence>

      <Sequence
        from={SCENES.map.from}
        durationInFrames={SCENES.map.to - SCENES.map.from}
        name="Map caption"
      >
        <LowerThird
          index="02"
          label="The season"
          text="Replay February 2026 across all 25 provinces."
          durationInFrames={SCENES.map.to - SCENES.map.from}
        />
      </Sequence>

      <Sequence
        from={SCENES.alerts.from}
        durationInFrames={SCENES.alerts.to - SCENES.alerts.from}
        name="Alerts caption"
      >
        <LowerThird
          index="03"
          label="Early warning"
          text="Critical provinces, flagged before the peak."
          durationInFrames={SCENES.alerts.to - SCENES.alerts.from}
        />
      </Sequence>

      <Sequence
        from={SCENES.methods.from}
        durationInFrames={SCENES.methods.to - SCENES.methods.from}
        name="Methods caption"
      >
        <LowerThird
          index="04"
          label="The method"
          text="Two sensors, never averaged."
          durationInFrames={SCENES.methods.to - SCENES.methods.from}
        />
      </Sequence>

      <Sequence
        from={SCENES.outro.from}
        durationInFrames={TOTAL_FRAMES - SCENES.outro.from}
        name="Outro"
      >
        <Outro />
      </Sequence>

      <Cursor />

      {VOICE.map((voice) => (
        <Sequence key={voice.src} from={voice.from} name={voice.src}>
          <Audio src={staticFile(voice.src)} volume={1} />
        </Sequence>
      ))}

      {CLICKS.map((click) => (
        <Sequence key={`click-${click}`} from={click} durationInFrames={10} name="UI click">
          <Audio src={staticFile("sfx/click.wav")} volume={0.35} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
