// ============================================
// DecoLine — 装饰线条/分割线动画
// ============================================

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface DecoLineProps {
  color?: string;
  maxWidth?: number;
  height?: number;
  delay?: number;
  direction?: "center" | "left" | "right";
}

export const DecoLine: React.FC<DecoLineProps> = ({
  color = "#00D4FF",
  maxWidth = 300,
  height = 3,
  delay = 10,
  direction = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineWidth = interpolate(frame, [delay, delay + fps * 0.8], [0, maxWidth], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const justify =
    direction === "center"
      ? "center"
      : direction === "left"
        ? "flex-start"
        : "flex-end";

  return (
    <div style={{ display: "flex", justifyContent: justify, width: "100%" }}>
      <div
        style={{
          width: lineWidth,
          height,
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          borderRadius: height,
        }}
      />
    </div>
  );
};
