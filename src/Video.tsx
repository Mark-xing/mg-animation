// ============================================
// Video.tsx — 主视频编排组件
// 根据 StoryboardJSON 编排所有场景
// ============================================

import React from "react";
import { useVideoConfig } from "remotion";
import {
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import { sceneComponentMap } from "./scenes";
import { getTransitionPresentation, getTransitionDuration } from "./animations/transitions";
import type { StoryboardJSON } from "./types";

interface VideoProps {
  storyboard: StoryboardJSON;
}

export const Video: React.FC<VideoProps> = ({ storyboard }) => {
  const { fps } = useVideoConfig();
  const { meta, scenes } = storyboard;
  const transitionDuration = getTransitionDuration(fps);

  return (
    <div
      style={{
        width: meta.resolution.width,
        height: meta.resolution.height,
        overflow: "hidden",
        fontFamily: "'Noto Sans SC', sans-serif",
      }}
    >
      <TransitionSeries>
        {scenes.map((scene, index) => {
          const SceneComponent = sceneComponentMap[scene.type];
          const durationInFrames = Math.round(scene.duration * fps);

          if (!SceneComponent) {
            console.warn(`Unknown scene type: ${scene.type}, skipping.`);
            return null;
          }

          return (
            <React.Fragment key={scene.id}>
              {/* 场景间转场（非首个 + 非 none） */}
              {index > 0 && scene.transition !== "none" && (
                <TransitionSeries.Transition
                  presentation={getTransitionPresentation(scene.transition)}
                  timing={linearTiming({ durationInFrames: transitionDuration })}
                />
              )}

              {/* 场景内容 */}
              <TransitionSeries.Sequence durationInFrames={durationInFrames}>
                <SceneComponent
                  scene={scene}
                  style={meta.style}
                  colorScheme={meta.colorScheme}
                />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </div>
  );
};
