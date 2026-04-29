// ============================================
// GradientBackground — 根据风格渲染背景
// ============================================

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import type { VideoStyle, ColorScheme } from "../types";

interface GradientBackgroundProps {
  style: VideoStyle;
  colorScheme: ColorScheme;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  style,
  colorScheme,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // 缓慢移动的渐变角度
  const angle = interpolate(frame, [0, 300], [135, 165], {
    extrapolateRight: "clamp",
  });

  const baseStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    width,
    height,
    zIndex: 0,
  };

  if (style === "tech") {
    // 深色 + 微光网格
    return (
      <div style={baseStyle}>
        {/* 主渐变 */}
        <div
          style={{
            ...baseStyle,
            background: `linear-gradient(${angle}deg, ${colorScheme.background}, #0F1640, #0A0E27)`,
          }}
        />
        {/* 光晕 */}
        <div
          style={{
            ...baseStyle,
            background: `radial-gradient(ellipse 60% 40% at 70% 30%, ${colorScheme.primary}15, transparent)`,
          }}
        />
        <div
          style={{
            ...baseStyle,
            background: `radial-gradient(ellipse 50% 50% at 20% 70%, ${colorScheme.secondary}10, transparent)`,
          }}
        />
      </div>
    );
  }

  if (style === "business") {
    return (
      <div style={baseStyle}>
        <div
          style={{
            ...baseStyle,
            background: colorScheme.background,
          }}
        />
        {/* 微妙的渐变色块 */}
        <div
          style={{
            ...baseStyle,
            background: `linear-gradient(${angle}deg, ${colorScheme.primary}05, transparent 60%)`,
          }}
        />
      </div>
    );
  }

  if (style === "playful") {
    return (
      <div style={baseStyle}>
        <div
          style={{
            ...baseStyle,
            background: `linear-gradient(${angle}deg, ${colorScheme.background}, #1A0D3A)`,
          }}
        />
        {/* 多色光晕 */}
        <div
          style={{
            ...baseStyle,
            background: `radial-gradient(circle at 25% 25%, ${colorScheme.primary}20, transparent 50%)`,
          }}
        />
        <div
          style={{
            ...baseStyle,
            background: `radial-gradient(circle at 75% 75%, ${colorScheme.secondary}20, transparent 50%)`,
          }}
        />
        <div
          style={{
            ...baseStyle,
            background: `radial-gradient(circle at 50% 50%, ${colorScheme.accent}10, transparent 40%)`,
          }}
        />
      </div>
    );
  }

  if (style === "elegant") {
    return (
      <div style={baseStyle}>
        <div
          style={{
            ...baseStyle,
            background: `linear-gradient(${angle}deg, #0F0F23, ${colorScheme.background}, #16162A)`,
          }}
        />
        <div
          style={{
            ...baseStyle,
            background: `radial-gradient(ellipse 80% 50% at 50% 50%, ${colorScheme.primary}08, transparent)`,
          }}
        />
      </div>
    );
  }

  if (style === "dynamic") {
    const shift = interpolate(frame, [0, 200], [0, 30], {
      extrapolateRight: "clamp",
    });
    return (
      <div style={baseStyle}>
        <div
          style={{
            ...baseStyle,
            background: colorScheme.background,
          }}
        />
        <div
          style={{
            ...baseStyle,
            background: `linear-gradient(${angle + shift}deg, ${colorScheme.primary}15, transparent 40%, ${colorScheme.secondary}10)`,
          }}
        />
      </div>
    );
  }

  // education / default
  return (
    <div style={baseStyle}>
      <div
        style={{
          ...baseStyle,
          background: `linear-gradient(${angle}deg, ${colorScheme.background}, #EFF6FF)`,
        }}
      />
    </div>
  );
};
