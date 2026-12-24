import React from "react";
import {
  AbsoluteFill,
  Composition,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const CookieVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleScale = spring({frame, fps, config: {damping: 12}});
  const titleY = interpolate(frame, [0, 30], [120, 0], {
    extrapolateRight: "clamp",
  });
  const badgeScale = spring({
    frame: frame - 210,
    fps,
    config: {damping: 10},
  });
  const pulse = 1 + Math.sin(frame / 8) * 0.08;

  const circles = [
    {color: "#E8A33D", x: 180, y: 1050, size: 300},
    {color: "#C96F2E", x: 480, y: 1150, size: 380},
    {color: "#F2C572", x: 800, y: 1050, size: 300},
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFF6E9",
        fontFamily: "Arial, sans-serif",
        direction: "rtl",
      }}
    >
      <div
        style={{
          marginTop: 320,
          textAlign: "center",
          fontSize: 130,
          fontWeight: 900,
          color: "#4A2C14",
          transform: `translateY(${titleY}px) scale(${titleScale})`,
          padding: "0 60px",
          lineHeight: 1.3,
        }}
      >
        قرمشة لا تقاوم
      </div>

      <div
        style={{
          textAlign: "center",
          fontSize: 56,
          color: "#8A5A2B",
          marginTop: 40,
          opacity: interpolate(frame, [40, 70], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        بسكويت طازج كل يوم
      </div>

      {circles.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: c.x - c.size / 2,
            top: c.y - c.size / 2,
            width: c.size,
            height: c.size,
            borderRadius: "50%",
            backgroundColor: c.color,
            transform: `scale(${pulse})`,
            boxShadow: "0 30px 60px rgba(74,44,20,0.25)",
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          bottom: 260,
          alignSelf: "center",
          backgroundColor: "#4A2C14",
          color: "#FFF6E9",
          fontSize: 64,
          fontWeight: 800,
          padding: "36px 70px",
          borderRadius: 999,
          transform: `scale(${Math.max(0, badgeScale)})`,
        }}
      >
        ابتداء من 500 أوقية
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MyComp"
      component={CookieVideo}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
