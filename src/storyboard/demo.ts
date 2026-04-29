// ============================================
// Demo Storyboard — 示例分镜数据
// ============================================

import type { StoryboardJSON } from "../types";

export const demoStoryboard: StoryboardJSON = {
  meta: {
    title: "云上无限可能",
    style: "tech",
    colorScheme: {
      primary: "#00D4FF",
      secondary: "#7B61FF",
      accent: "#00FFC8",
      background: "#0A0E27",
      text: "#FFFFFF",
    },
    totalDuration: 30,
    fps: 30,
    resolution: {
      width: 1920,
      height: 1080,
    },
  },
  scenes: [
    {
      id: "scene-001",
      type: "title-card",
      duration: 5,
      text: {
        headline: "云上无限可能",
        subtitle: "数字化转型的核心驱动力",
      },
      animation: {
        entrance: "spring-in",
        exit: "fade-out",
      },
      transition: "fade",
      mood: "inspiring",
    },
    {
      id: "scene-002",
      type: "text-reveal",
      duration: 5,
      text: {
        headline: "数字化浪潮",
        body: "在数字化浪潮席卷全球的今天，云计算已成为企业转型的核心驱动力",
      },
      animation: {
        entrance: "slide-up",
        exit: "fade-out",
      },
      transition: "slide",
      mood: "informative",
    },
    {
      id: "scene-003",
      type: "icon-grid",
      duration: 6,
      text: {
        headline: "全方位云服务",
        bullets: [
          "基础设施",
          "应用服务",
          "数据安全",
          "AI 赋能",
          "开发工具",
          "生态体系",
        ],
      },
      animation: {
        entrance: "stagger",
        exit: "fade-out",
      },
      transition: "fade",
      elements: [
        { type: "icon", icon: "🏗️" },
        { type: "icon", icon: "⚡" },
        { type: "icon", icon: "🔒" },
        { type: "icon", icon: "🤖" },
        { type: "icon", icon: "🛠️" },
        { type: "icon", icon: "🌐" },
      ],
      mood: "comprehensive",
    },
    {
      id: "scene-004",
      type: "bullet-points",
      duration: 6,
      text: {
        headline: "核心优势",
        bullets: [
          "强大的技术实力与自研能力",
          "丰富的行业生态体系",
          "为千行百业提供智能化解决方案",
          "从底层到应用层的完整服务版图",
        ],
      },
      animation: {
        entrance: "stagger",
        exit: "fade-out",
      },
      transition: "wipe",
      mood: "professional",
    },
    {
      id: "scene-005",
      type: "quote",
      duration: 5,
      text: {
        body: "让我们一起探索，云上的无限可能",
        subtitle: "腾讯云",
      },
      animation: {
        entrance: "scale-in",
        exit: "fade-out",
      },
      transition: "fade",
      mood: "inspiring",
    },
    {
      id: "scene-006",
      type: "call-to-action",
      duration: 4,
      text: {
        headline: "开启云上之旅",
        subtitle: "携手腾讯云，共建数字未来",
        body: "立即体验",
      },
      animation: {
        entrance: "scale-in",
        exit: "fade-out",
      },
      transition: "none",
      mood: "motivating",
    },
  ],
};
