// ============================================
// Spring Animation Presets
// ============================================

import type { VideoStyle } from "../types";

export interface SpringConfig {
  damping: number;
  mass: number;
  stiffness: number;
  overshootClamping?: boolean;
}

export const springPresets = {
  snappy: { damping: 15, mass: 0.5, stiffness: 200 },
  bouncy: { damping: 8, mass: 1, stiffness: 150 },
  gentle: { damping: 20, mass: 1, stiffness: 80 },
  heavy: { damping: 12, mass: 2, stiffness: 100 },
  instant: { damping: 30, mass: 0.5, stiffness: 300 },
  elastic: { damping: 6, mass: 0.8, stiffness: 120 },
} as const;

/** 根据整体风格选择默认弹簧 */
export function getSpringForStyle(style: VideoStyle): SpringConfig {
  const map: Record<VideoStyle, SpringConfig> = {
    tech: springPresets.snappy,
    business: springPresets.gentle,
    education: springPresets.bouncy,
    playful: springPresets.elastic,
    elegant: springPresets.gentle,
    dynamic: springPresets.snappy,
  };
  return map[style] ?? springPresets.gentle;
}

/** 错落入场的延迟帧数 */
export function staggerDelay(
  index: number,
  style: VideoStyle,
  baseDelay = 8
): number {
  const multipliers: Record<VideoStyle, number> = {
    tech: 1.0,
    business: 1.2,
    education: 1.0,
    playful: 0.8,
    elegant: 1.5,
    dynamic: 0.6,
  };
  return Math.round(baseDelay * (multipliers[style] ?? 1) * (index + 1));
}
