import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import {
  Caption,
  Cursor,
  FixedSidebar,
  IntroSheet,
  OutroSheet,
  ProgressRail,
  Screen,
} from "./components";
import {
  V2_CLICKS,
  V2_NOTIFY,
  V2_SCENES,
  V2_VOICE,
  V2_WHOOPS,
} from "./timeline";
import { dmSans } from "./fonts";
import { TelegramAlert } from "./TelegramAlert";

const fade = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const V2Demo: React.FC = () => {
  const frame = useCurrentFrame();

  const mapHero = 1 - fade(frame, 270, 284);
  const mapScale = interpolate(frame, [86, 174], [1.035, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapDetail = fade(frame, 270, 284) * (1 - fade(frame, 336, 348));
  const dashboard = fade(frame, 336, 348) * (1 - fade(frame, 486, 498));
  const calendar = fade(frame, 486, 498) * (1 - fade(frame, 627, 639));
  const alert = fade(frame, 627, 639) * (1 - fade(frame, 747, 759));

  const detailScale = interpolate(frame, [284, 336], [1, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashScale = interpolate(frame, [348, 486], [1, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const calendarPan = interpolate(frame, [516, 627], [0, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const alertScale = interpolate(frame, [627, 747], [1.015, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#f6f3ec", fontFamily: dmSans }}>
      <Screen
        src="v2/map-hero.png"
        opacity={mapHero}
        scale={mapScale}
      />
      <Screen
        src="v2/map-detail.png"
        opacity={mapDetail}
        scale={detailScale}
        originX={1200}
        originY={480}
      />
      <Screen
        src="v2/dashboard-full.png"
        opacity={dashboard}
        scale={dashScale}
        originX={960}
        originY={520}
      />
      <Screen
        src="v2/calendar-full.png"
        opacity={calendar}
        panY={calendarPan}
      />
      <Screen
        src="v2/map-hero.png"
        opacity={alert}
        scale={alertScale}
      />

      <FixedSidebar src="v2/calendar-full.png" opacity={calendar} />

      <Sequence
        from={V2_SCENES.intro.from}
        durationInFrames={92}
        name="Intro sheet"
      >
        <IntroSheet />
      </Sequence>

      <Cursor />
      <ProgressRail />

      <Sequence
        from={V2_SCENES.map.from}
        durationInFrames={V2_SCENES.map.to - V2_SCENES.map.from}
        name="Map caption"
      >
        <Caption
          index="01"
          label="Explore"
          text="Filter the archive. Inspect any hotspot cluster."
          durationInFrames={V2_SCENES.map.to - V2_SCENES.map.from}
        />
      </Sequence>

      <Sequence
        from={V2_SCENES.dashboard.from}
        durationInFrames={V2_SCENES.dashboard.to - V2_SCENES.dashboard.from}
        name="Dashboard caption"
      >
        <Caption
          index="02"
          label="Understand"
          text="Seasons, provinces, and peak days at a glance."
          durationInFrames={
            V2_SCENES.dashboard.to - V2_SCENES.dashboard.from
          }
        />
      </Sequence>

      <Sequence
        from={V2_SCENES.calendar.from}
        durationInFrames={V2_SCENES.calendar.to - V2_SCENES.calendar.from}
        name="Calendar caption"
      >
        <Caption
          index="03"
          label="See the season"
          text="Monthly intensity — and real coverage gaps."
          durationInFrames={V2_SCENES.calendar.to - V2_SCENES.calendar.from}
        />
      </Sequence>

      <Sequence
        from={V2_SCENES.alert.from}
        durationInFrames={V2_SCENES.alert.to - V2_SCENES.alert.from}
        name="Telegram alert"
      >
        <Caption
          index="04"
          label="Act early"
          text="Critical provinces push straight to Telegram."
          durationInFrames={V2_SCENES.alert.to - V2_SCENES.alert.from}
        />
        <TelegramAlert
          durationInFrames={V2_SCENES.alert.to - V2_SCENES.alert.from}
        />
      </Sequence>

      <Sequence
        from={V2_SCENES.outro.from}
        durationInFrames={V2_SCENES.outro.to - V2_SCENES.outro.from}
        name="Outro"
      >
        <OutroSheet />
      </Sequence>

      {V2_VOICE.map((voice) => (
        <Sequence key={voice.src} from={voice.from} name={voice.src}>
          <Audio src={staticFile(voice.src)} volume={1} />
        </Sequence>
      ))}

      {V2_CLICKS.map((click) => (
        <Sequence
          key={`click-${click}`}
          from={click}
          durationInFrames={10}
          name="UI click"
        >
          <Audio src={staticFile("sfx/click.wav")} volume={0.32} />
        </Sequence>
      ))}

      {V2_WHOOPS.map((whoosh) => (
        <Sequence
          key={`whoosh-${whoosh}`}
          from={whoosh}
          durationInFrames={16}
          name="Transition whoosh"
        >
          <Audio src={staticFile("v2/sfx/whoosh.wav")} volume={0.3} />
        </Sequence>
      ))}

      {V2_NOTIFY.map((notify) => (
        <Sequence
          key={`notify-${notify}`}
          from={notify}
          durationInFrames={20}
          name="Telegram notification"
        >
          <Audio src={staticFile("v2/sfx/telegram.wav")} volume={0.55} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
