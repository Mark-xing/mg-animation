// ============================================
// IconGrid — 图标/特性网格展示
// ============================================

import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { AnimatedText } from "../components/AnimatedText";
import { getSpringForStyle, staggerDelay } from "../animations/presets";
import type { SceneComponentProps } from "../types";

export const IconGrid: React.FC<SceneComponentProps> = ({
  scene,
  style,
  colorScheme,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const cfg = getSpringForStyle(style);

  // 用 bullets 作为网格项，用 elements 的 icon 作为图标
  const items = (scene.text.bullets || []).map((label, i) => ({
    label,
    icon: scene.elements?.[i]?.icon || ["🚀", "⚡", "🎯", "💡", "🔒", "📊"][i % 6],
  }));

  const columns = items.length <= 3 ? items.length : items.length <= 4 ? 2 : 3;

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
          gap: 50,
          padding: "0 80px",
        }}
      >
        {/* 标题 */}
        {scene.text.headline && (
          <AnimatedText
            text={scene.text.headline}
            fontSize={48}
            fontWeight={700}
            color={colorScheme.text}
            delay={5}
            mode="whole"
            springConfig={cfg}
          />
        )}

        {/* 网格 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: 40,
            maxWidth: "90%",
          }}
        >
          {items.map((item, i) => {
            const delay = staggerDelay(i, style, 8) + 15;
            const s = spring({ frame, fps, config: cfg, delay });
            const scale = interpolate(s, [0, 1], [0.5, 1]);

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                  opacity: s,
                  transform: `scale(${scale})`,
                }}
              >
                {/* 图标容器 */}
                <div
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: style === "dynamic" ? 8 : 45,
                    background: `${colorScheme.primary}15`,
                    border: `2px solid ${colorScheme.primary}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 40,
                  }}
                >
                  {item.icon}
                </div>

                {/* 标签 */}
                <span
                  style={{
                    fontSize: 22,
                    color: colorScheme.text,
                    textAlign: "center",
                    fontWeight: 500,
                    fontFamily: "'Noto Sans SC', sans-serif",
                    maxWidth: 180,
                    lineHeight: 1.3,
                  }}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
