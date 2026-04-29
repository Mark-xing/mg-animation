// ============================================
// CallToAction — 结尾行动号召
// ============================================

import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { DecoLine } from "../components/DecoLine";
import { getSpringForStyle } from "../animations/presets";
import type { SceneComponentProps } from "../types";

export const CallToAction: React.FC<SceneComponentProps> = ({
  scene,
  style,
  colorScheme,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const cfg = getSpringForStyle(style);

  // 主文字入场
  const mainSpring = spring({ frame, fps, config: cfg, delay: 8 });
  const mainScale = interpolate(mainSpring, [0, 1], [0.85, 1]);
  const mainY = interpolate(mainSpring, [0, 1], [40, 0]);

  // 按钮/副文字入场
  const ctaSpring = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 150, mass: 1 },
    delay: 25,
  });
  const ctaY = interpolate(ctaSpring, [0, 1], [30, 0]);

  // 脉冲光效
  const pulse = interpolate(frame % 60, [0, 30, 60], [0.8, 1, 0.8], {
    extrapolateRight: "clamp",
  });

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

      {/* 背景装饰圆环 */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: `2px solid ${colorScheme.accent}15`,
          opacity: mainSpring * pulse,
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          border: `1px solid ${colorScheme.primary}10`,
          opacity: mainSpring * pulse * 0.6,
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
        }}
      >
        {/* 主标题 */}
        <h1
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: colorScheme.text,
            textAlign: "center",
            opacity: mainSpring,
            transform: `translateY(${mainY}px) scale(${mainScale})`,
            fontFamily: "'Noto Sans SC', sans-serif",
            maxWidth: "80%",
            lineHeight: 1.3,
          }}
        >
          {scene.text.headline}
        </h1>

        <DecoLine color={colorScheme.accent} maxWidth={120} delay={20} />

        {/* 副文字 */}
        {scene.text.subtitle && (
          <p
            style={{
              fontSize: 28,
              color: colorScheme.secondary,
              textAlign: "center",
              opacity: ctaSpring,
              transform: `translateY(${ctaY}px)`,
              fontFamily: "'Noto Sans SC', sans-serif",
              fontWeight: 300,
              letterSpacing: 1,
            }}
          >
            {scene.text.subtitle}
          </p>
        )}

        {/* CTA 按钮 */}
        {scene.text.body && (
          <div
            style={{
              marginTop: 20,
              padding: "16px 48px",
              background: `linear-gradient(135deg, ${colorScheme.primary}, ${colorScheme.accent})`,
              borderRadius: style === "dynamic" ? 4 : 30,
              opacity: ctaSpring,
              transform: `translateY(${ctaY}px) scale(${interpolate(ctaSpring, [0, 1], [0.9, 1])})`,
            }}
          >
            <span
              style={{
                fontSize: 24,
                fontWeight: 600,
                color: "#FFFFFF",
                fontFamily: "'Noto Sans SC', sans-serif",
              }}
            >
              {scene.text.body}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
