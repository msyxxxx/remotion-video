import {
  AbsoluteFill,
  Composition,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ===== مشهد الفيديو =====
const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // العنوان: دخول نابض
  const titleScale = spring({frame, fps, config: {damping: 12}});

  // النص الفرعي: ظهور تدريجي بعد ثانية
  const subtitleOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // شارة السعر: تظهر عند الثانية 7
  const badgeScale = spring({
    frame: frame - 210,
    fps,
    config: {damping: 10},
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFF6E9",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
        direction: "rtl",
      }}
    >
      <div
        style={{
          fontSize: 130,
          fontWeight: "bold",
          color: "#7A3E1D",
          transform: `scale(${titleScale})`,
        }}
      >
        قرمشة لا تقاوم
      </div>

      <div
        style={{
          fontSize: 56,
          color: "#A9744F",
          marginTop: 30,
          opacity: subtitleOpacity,
        }}
      >
        بسكويت طازج كل يوم
      </div>

      <div
        style={{
          fontSize: 64,
          fontWeight: "bold",
          color: "#FFFFFF",
          backgroundColor: "#E4572E",
          padding: "20px 60px",
          borderRadius: 999,
          marginTop: 80,
          transform: `scale(${badgeScale})`,
        }}
      >
        ابتداء من 500 أوقية
      </div>
    </AbsoluteFill>
  );
};

// ===== مواصفات الفيديو =====
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MyComp"
      component={MyVideo}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={300}
    />
  );
};
