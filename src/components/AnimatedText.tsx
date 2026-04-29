// ============================================
// AnimatedText — 支持逐字/逐行入场动画的文字组件
// ============================================

import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import type { SpringConfig } from "../animations/presets";

interface AnimatedTextProps {
  text: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  fontFamily?: string;
  delay?: number;
  mode?: "word" | "char" | "line" | "whole";
  springConfig?: SpringConfig;
  textAlign?: React.CSSProperties["textAlign"];
  maxWidth?: string;
  lineHeight?: number;
  letterSpacing?: number;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  fontSize = 48,
  fontWeight = 700,
  color = "#FFFFFF",
  fontFamily = "'Noto Sans SC', sans-serif",
  delay = 0,
  mode = "whole",
  springConfig = { damping: 12, stiffness: 180, mass: 0.8 },
  textAlign = "center",
  maxWidth = "90%",
  lineHeight = 1.4,
  letterSpacing = 0,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (mode === "whole") {
    const s = spring({ frame, fps, config: springConfig, delay });
    const y = interpolate(s, [0, 1], [40, 0]);
    return (
      <div
        style={{
          fontSize,
          fontWeight,
          color,
          fontFamily,
          textAlign,
          maxWidth,
          lineHeight,
          letterSpacing,
          opacity: s,
          transform: `translateY(${y}px)`,
          ...style,
        }}
      >
        {text}
      </div>
    );
  }

  if (mode === "char") {
    const chars = text.split("");
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent:
            textAlign === "center" ? "center" : "flex-start",
          maxWidth,
          ...style,
        }}
      >
        {chars.map((char, i) => {
          const charDelay = delay + i * 2;
          const s = spring({ frame, fps, config: springConfig, delay: charDelay });
          const y = interpolate(s, [0, 1], [20, 0]);
          return (
            <span
              key={i}
              style={{
                fontSize,
                fontWeight,
                color,
                fontFamily,
                lineHeight,
                letterSpacing,
                opacity: s,
                transform: `translateY(${y}px)`,
                display: "inline-block",
                whiteSpace: char === " " ? "pre" : undefined,
              }}
            >
              {char}
            </span>
          );
        })}
      </div>
    );
  }

  if (mode === "word") {
    const words = text.split(/\s+/);
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent:
            textAlign === "center" ? "center" : "flex-start",
          maxWidth,
          gap: `0 ${fontSize * 0.3}px`,
          ...style,
        }}
      >
        {words.map((word, i) => {
          const wordDelay = delay + i * 4;
          const s = spring({ frame, fps, config: springConfig, delay: wordDelay });
          const y = interpolate(s, [0, 1], [30, 0]);
          return (
            <span
              key={i}
              style={{
                fontSize,
                fontWeight,
                color,
                fontFamily,
                lineHeight,
                letterSpacing,
                opacity: s,
                transform: `translateY(${y}px)`,
                display: "inline-block",
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    );
  }

  // mode === "line"
  const lines = text.split("\n");
  return (
    <div style={{ maxWidth, ...style }}>
      {lines.map((line, i) => {
        const lineDelay = delay + i * 10;
        const s = spring({ frame, fps, config: springConfig, delay: lineDelay });
        const y = interpolate(s, [0, 1], [30, 0]);
        return (
          <div
            key={i}
            style={{
              fontSize,
              fontWeight,
              color,
              fontFamily,
              lineHeight,
              letterSpacing,
              textAlign,
              opacity: s,
              transform: `translateY(${y}px)`,
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};
