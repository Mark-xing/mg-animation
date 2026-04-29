// ============================================
// TextReveal — 文字逐步/逐字展现
// ============================================

import React from "react";
import { useVideoConfig } from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { GradientBackground } from "../components/GradientBackground";
import { getSpringForStyle } from "../animations/presets";
import type { SceneComponentProps } from "../types";

export const TextReveal: React.FC<SceneComponentProps> = ({
  scene,
  style,
  colorScheme,
}) => {
  const { width, height } = useVideoConfig();
  const cfg = getSpringForStyle(style);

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
          gap: 30,
          padding: "0 100px",
        }}
      >
        {/* 标题 */}
        {scene.text.headline && (
          <AnimatedText
            text={scene.text.headline}
            fontSize={56}
            fontWeight={700}
            color={colorScheme.text}
            delay={5}
            mode="word"
            springConfig={cfg}
          />
        )}

        {/* 正文 - 逐字展现 */}
        {scene.text.body && (
          <AnimatedText
            text={scene.text.body}
            fontSize={32}
            fontWeight={400}
            color={`${colorScheme.text}CC`}
            delay={20}
            mode="char"
            springConfig={{ ...cfg, damping: cfg.damping + 5 }}
            lineHeight={1.6}
            maxWidth="80%"
          />
        )}

        {/* 副标题 */}
        {scene.text.subtitle && (
          <AnimatedText
            text={scene.text.subtitle}
            fontSize={26}
            fontWeight={300}
            color={colorScheme.secondary}
            delay={40}
            mode="whole"
            springConfig={cfg}
            style={{ letterSpacing: 1.5 }}
          />
        )}
      </div>
    </div>
  );
};
