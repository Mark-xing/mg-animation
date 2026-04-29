// ============================================
// MG Animation - Type Definitions
// ============================================

export type VideoStyle =
  | "tech"
  | "business"
  | "playful"
  | "education"
  | "elegant"
  | "dynamic";

export interface ColorScheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export type SceneType =
  | "title-card"
  | "text-reveal"
  | "bullet-points"
  | "split-screen"
  | "icon-grid"
  | "number-counter"
  | "timeline"
  | "quote"
  | "character-scene"
  | "transition-scene"
  | "call-to-action"
  | "comparison"
  | "process-flow"
  | "data-chart";

export type AnimationType =
  | "fade-in"
  | "fade-out"
  | "slide-up"
  | "slide-down"
  | "slide-left"
  | "slide-right"
  | "scale-in"
  | "scale-out"
  | "typewriter"
  | "bounce-in"
  | "spring-in"
  | "blur-in"
  | "rotate-in"
  | "stagger"
  | "none";

export type TransitionType =
  | "fade"
  | "slide"
  | "wipe"
  | "flip"
  | "clock-wipe"
  | "none";

export interface SceneElement {
  type: "icon" | "shape" | "image" | "badge";
  label?: string;
  icon?: string; // emoji or svg name
  color?: string;
  position?: { x: number; y: number };
}

export interface Scene {
  id: string;
  type: SceneType;
  duration: number; // seconds
  text: {
    headline?: string;
    subtitle?: string;
    body?: string;
    bullets?: string[];
  };
  animation: {
    entrance: AnimationType;
    exit: AnimationType;
    emphasis?: AnimationType;
  };
  transition: TransitionType;
  elements?: SceneElement[];
  voiceover?: string;
  mood: string;
}

export interface StoryboardMeta {
  title: string;
  style: VideoStyle;
  colorScheme: ColorScheme;
  totalDuration: number;
  fps: number;
  resolution: {
    width: number;
    height: number;
  };
}

export interface StoryboardJSON {
  meta: StoryboardMeta;
  scenes: Scene[];
}

// Scene component props
export interface SceneComponentProps {
  scene: Scene;
  style: VideoStyle;
  colorScheme: ColorScheme;
}
