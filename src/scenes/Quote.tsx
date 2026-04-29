// ============================================
// Quote — 引用/金句展示
// ============================================

import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { getSpringForStyle } from "../animations/presets";
import type { SceneComponentProps } from "../types";

export const Quote: React.FC<SceneComponentProps> = ({
  scene,
  style,
  colorScheme,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const cfg = getSpringForStyle(style);

  // 引号动画
  const quoteMarkSpring = spring({ frame, fps, config: cfg, delay: 5 });
  const quoteScale = interpolate(quoteMarkSpring, [0, 1], [0.3, 1]);

  // 正文动画
  const bodySpring = spring({ frame, fps, config: { ...cfg, damping: cfg.damping + 4 }, delay: 15 });
  const bodyY = interpolate(bodySpring, [0, 1], [30, 0]);

  // 来源动画
  const sourceSpring = spring({ frame, fps, config: cfg, delay: 35 });

  const quoteText = scene.text.body || scene.text.headline || "";
  const sourceText = scene.text.subtitle || "";

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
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
          maxWidth: "75%",
          gap: 30,
        }}
      >
        {/* 大引号 */}
        <div
          style={{
            fontSize: 120,
            fontWeight: 900,
            color: colorScheme.accent,
            opacity: quoteMarkSpring * 0.6,
            transform: `scale(${quoteScale})`,
            lineHeight: 0.8,
            fontFamily: "Georgia, serif",
          }}
        >
          &ldquo;
        </div>

        {/* 引用正文 */}
        <p
          style={{
            fontSize: 40,
            fontWeight: 500,
            color: colorScheme.text,
            textAlign: "center",
            lineHeight: 1.6,
            opacity: bodySpring,
            transform: `translateY(${bodyY}px)`,
            fontFamily: "'Noto Sans SC', sans-serif",
            fontStyle: style === "elegant" ? "italic" : "normal",
          }}
        >
          {quoteText}
        </p>

        {/* 来源 */}
        {sourceText && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              opacity: sourceSpring,
            }}
          >
            <div
              style={{
                width: 40,
                height: 2,
                background: colorScheme.secondary,
              }}
            />
            <span
              style={{
                fontSize: 22,
                color: colorScheme.secondary,
                fontWeight: 300,
                letterSpacing: 1.5,
                fontFamily: "'Noto Sans SC', sans-serif",
              }}
            >
              {sourceText}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
