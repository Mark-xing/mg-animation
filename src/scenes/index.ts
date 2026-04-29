// ============================================
// Scene Component Registry
// ============================================

import type { SceneType, SceneComponentProps } from "../types";
import { TitleCard } from "./TitleCard";
import { TextReveal } from "./TextReveal";
import { BulletPoints } from "./BulletPoints";
import { Quote } from "./Quote";
import { IconGrid } from "./IconGrid";
import { CallToAction } from "./CallToAction";

export const sceneComponentMap: Partial<
  Record<SceneType, React.FC<SceneComponentProps>>
> = {
  "title-card": TitleCard,
  "text-reveal": TextReveal,
  "bullet-points": BulletPoints,
  "quote": Quote,
  "icon-grid": IconGrid,
  "call-to-action": CallToAction,
  "split-screen": BulletPoints,
  "number-counter": TextReveal,
  "timeline": BulletPoints,
  "character-scene": TextReveal,
  "transition-scene": TitleCard,
  "comparison": BulletPoints,
  "process-flow": BulletPoints,
  "data-chart": TextReveal,
};
