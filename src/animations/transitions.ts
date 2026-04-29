// ============================================
// Transition Mapping
// ============================================

import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import type { TransitionType } from "../types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getTransitionPresentation(type: TransitionType): any {
  switch (type) {
    case "fade":
      return fade();
    case "slide":
      return slide({ direction: "from-right" });
    case "wipe":
      return wipe({ direction: "from-left" });
    case "flip":
      return fade();
    case "clock-wipe":
      return wipe({ direction: "from-left" });
    default:
      return fade();
  }
}

/** 转场持续帧数 */
export function getTransitionDuration(fps: number): number {
  return Math.round(fps * 0.5);
}
