// ============================================
// Theme Presets — 6 种视觉风格
// ============================================

import type { ColorScheme, VideoStyle } from "../types";

export interface ThemeConfig {
  colorScheme: ColorScheme;
  fontFamily: string;
  headingWeight: number;
  bodyWeight: number;
  borderRadius: number;
  letterSpacing: number;
}

const techTheme: ThemeConfig = {
  colorScheme: {
    primary: "#00D4FF",
    secondary: "#7B61FF",
    accent: "#00FFC8",
    background: "#0A0E27",
    text: "#FFFFFF",
  },
  fontFamily: "'Inter', 'Noto Sans SC', sans-serif",
  headingWeight: 700,
  bodyWeight: 400,
  borderRadius: 16,
  letterSpacing: 1,
};

const businessTheme: ThemeConfig = {
  colorScheme: {
    primary: "#1A56DB",
    secondary: "#4B7BF5",
    accent: "#F59E0B",
    background: "#FFFFFF",
    text: "#1F2937",
  },
  fontFamily: "'Inter', 'Noto Sans SC', sans-serif",
  headingWeight: 600,
  bodyWeight: 400,
  borderRadius: 12,
  letterSpacing: 0.5,
};

const playfulTheme: ThemeConfig = {
  colorScheme: {
    primary: "#FF6B6B",
    secondary: "#4ECDC4",
    accent: "#FFE66D",
    background: "#2C1654",
    text: "#FFFFFF",
  },
  fontFamily: "'Nunito', 'Noto Sans SC', sans-serif",
  headingWeight: 800,
  bodyWeight: 400,
  borderRadius: 24,
  letterSpacing: 0,
};

const educationTheme: ThemeConfig = {
  colorScheme: {
    primary: "#10B981",
    secondary: "#3B82F6",
    accent: "#F59E0B",
    background: "#F8FAFC",
    text: "#1E293B",
  },
  fontFamily: "'Inter', 'Noto Sans SC', sans-serif",
  headingWeight: 700,
  bodyWeight: 400,
  borderRadius: 16,
  letterSpacing: 0,
};

const elegantTheme: ThemeConfig = {
  colorScheme: {
    primary: "#D4AF37",
    secondary: "#8B7355",
    accent: "#C5A55A",
    background: "#1A1A2E",
    text: "#F5F5F5",
  },
  fontFamily: "'Playfair Display', 'Noto Serif SC', serif",
  headingWeight: 600,
  bodyWeight: 300,
  borderRadius: 8,
  letterSpacing: 2,
};

const dynamicTheme: ThemeConfig = {
  colorScheme: {
    primary: "#FF3366",
    secondary: "#FF6B35",
    accent: "#FFDD00",
    background: "#0D0D0D",
    text: "#FFFFFF",
  },
  fontFamily: "'Inter', 'Noto Sans SC', sans-serif",
  headingWeight: 900,
  bodyWeight: 400,
  borderRadius: 0,
  letterSpacing: -0.5,
};

export const themeMap: Record<VideoStyle, ThemeConfig> = {
  tech: techTheme,
  business: businessTheme,
  playful: playfulTheme,
  education: educationTheme,
  elegant: elegantTheme,
  dynamic: dynamicTheme,
};

export function getTheme(style: VideoStyle): ThemeConfig {
  return themeMap[style] ?? businessTheme;
}
