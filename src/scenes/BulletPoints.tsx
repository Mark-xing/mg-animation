// ============================================
// BulletPoints — 要点列表（错落入场）
// ============================================

import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { AnimatedText } from "../components/AnimatedText";
import { getSpringForStyle, staggerDelay } from "../animations/presets";
import type { SceneComponentProps } from "../types";

export const BulletPoints: React.FC<SceneComponentProps> = ({
  scene,
  style,
  colorScheme,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const cfg = getSpringForStyle(style);
  const bullets = scene.text.bullets || [];

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        flexDirection: "column",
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
          padding: "0 120px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {/* 标题 */}
        {scene.text.headline && (
          <div style={{ marginBottom: 40 }}>
            <AnimatedText
              text={scene.text.headline}
              fontSize={48}
              fontWeight={700}
              color={colorScheme.primary}
              delay={5}
              mode="whole"
              springConfig={cfg}
              textAlign="left"
            />
          </div>
        )}

        {/* 要点列表 */}
        {bullets.map((bullet, i) => {
          const delay = staggerDelay(i, style, 10) + 10;
          const s = spring({ frame, fps, config: cfg, delay });
          const x = interpolate(s, [0, 1], [80, 0]);

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: 16,
                opacity: s,
                transform: `translateX(${x}px)`,
              }}
            >
              {/* 圆点/序号 */}
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: style === "dynamic" ? 4 : 20,
                  background: `linear-gradient(135deg, ${colorScheme.primary}, ${colorScheme.accent})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 24,
                  flexShrink: 0,
                  fontSize: 18,
                  fontWeight: 700,
                  color: colorScheme.background,
                }}
              >
                {i + 1}
              </div>

              {/* 文字 */}
              <span
                style={{
                  fontSize: 32,
                  color: colorScheme.text,
                  lineHeight: 1.5,
                  fontFamily: "'Noto Sans SC', sans-serif",
                  fontWeight: 400,
                }}
              >
                {bullet}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
