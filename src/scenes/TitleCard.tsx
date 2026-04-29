// ============================================
// TitleCard — 开场/结尾标题卡
// ============================================

import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { DecoLine } from "../components/DecoLine";
import { getSpringForStyle } from "../animations/presets";
import type { SceneComponentProps } from "../types";

export const TitleCard: React.FC<SceneComponentProps> = ({
  scene,
  style,
  colorScheme,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const cfg = getSpringForStyle(style);

  // 标题入场
  const titleSpring = spring({ frame, fps, config: cfg, delay: 10 });
  const titleY = interpolate(titleSpring, [0, 1], [60, 0]);

  // 副标题延迟入场
  const subSpring = spring({
    frame,
    fps,
    config: { ...cfg, damping: cfg.damping + 3 },
    delay: 25,
  });
  const subY = interpolate(subSpring, [0, 1], [40, 0]);

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <GradientBackground style={style} colorScheme={colorScheme} />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          padding: "0 80px",
        }}
      >
        {/* 装饰线 */}
        <DecoLine color={colorScheme.accent} maxWidth={280} delay={8} />

        {/* 大标题 */}
        <h1
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: colorScheme.text,
            textAlign: "center",
            lineHeight: 1.3,
            margin: "20px 0",
            opacity: titleSpring,
            transform: `translateY(${titleY}px)`,
            fontFamily: "'Noto Sans SC', sans-serif",
            maxWidth: "85%",
          }}
        >
          {scene.text.headline}
        </h1>

        {/* 副标题 */}
        {scene.text.subtitle && (
          <p
            style={{
              fontSize: 30,
              fontWeight: 300,
              color: colorScheme.secondary,
              textAlign: "center",
              opacity: subSpring,
              transform: `translateY(${subY}px)`,
              letterSpacing: 2,
              fontFamily: "'Noto Sans SC', sans-serif",
            }}
          >
            {scene.text.subtitle}
          </p>
        )}

        {/* 底部装饰线 */}
        <DecoLine color={colorScheme.primary} maxWidth={200} delay={30} />
      </div>
    </div>
  );
};
