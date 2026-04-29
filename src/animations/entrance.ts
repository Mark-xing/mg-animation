// ============================================
// Entrance Animation Utilities
// ============================================

import { spring, interpolate } from "remotion";
import type { AnimationType } from "../types";
import type { SpringConfig } from "./presets";

interface EntranceParams {
  frame: number;
  fps: number;
  type: AnimationType;
  delay?: number;
  config?: SpringConfig;
}

interface EntranceResult {
  opacity: number;
  transform: string;
}

export function getEntranceStyle(params: EntranceParams): EntranceResult {
  const {
    frame,
    fps,
    type,
    delay = 0,
    config = { damping: 12, stiffness: 180, mass: 0.8 },
  } = params;

  const s = spring({ frame, fps, config, delay });

  switch (type) {
    case "fade-in":
      return { opacity: s, transform: "none" };

    case "slide-up": {
      const y = interpolate(s, [0, 1], [60, 0]);
      return { opacity: s, transform: `translateY(${y}px)` };
    }

    case "slide-down": {
      const y = interpolate(s, [0, 1], [-60, 0]);
      return { opacity: s, transform: `translateY(${y}px)` };
    }

    case "slide-left": {
      const x = interpolate(s, [0, 1], [80, 0]);
      return { opacity: s, transform: `translateX(${x}px)` };
    }

    case "slide-right": {
      const x = interpolate(s, [0, 1], [-80, 0]);
      return { opacity: s, transform: `translateX(${x}px)` };
    }

    case "scale-in": {
      const scale = interpolate(s, [0, 1], [0.5, 1]);
      return { opacity: s, transform: `scale(${scale})` };
    }

    case "bounce-in": {
      const bounceSpring = spring({
        frame,
        fps,
        config: { damping: 6, stiffness: 150, mass: 1 },
        delay,
      });
      const scale = interpolate(bounceSpring, [0, 1], [0.3, 1]);
      return { opacity: bounceSpring, transform: `scale(${scale})` };
    }

    case "spring-in": {
      const y = interpolate(s, [0, 1], [100, 0]);
      const scale = interpolate(s, [0, 1], [0.8, 1]);
      return {
        opacity: s,
        transform: `translateY(${y}px) scale(${scale})`,
      };
    }

    case "rotate-in": {
      const rotation = interpolate(s, [0, 1], [-15, 0]);
      const scale = interpolate(s, [0, 1], [0.8, 1]);
      return {
        opacity: s,
        transform: `rotate(${rotation}deg) scale(${scale})`,
      };
    }

    case "none":
      return { opacity: 1, transform: "none" };

    default:
      return { opacity: s, transform: "none" };
  }
}
