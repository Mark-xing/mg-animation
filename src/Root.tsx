// ============================================
// Root.tsx — Remotion 合成注册
// ============================================

import { Composition } from "remotion";
import { Video } from "./Video";
import { demoStoryboard } from "./storyboard/demo";
import type { StoryboardJSON } from "./types";

export const RemotionRoot: React.FC = () => {
  const { meta, scenes } = demoStoryboard;
  const totalFrames = scenes.reduce(
    (sum, scene) => sum + Math.round(scene.duration * meta.fps),
    0
  );

  return (
    <>
      <Composition
        id="MGAnimation"
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        component={Video as any}
        durationInFrames={totalFrames}
        fps={meta.fps}
        width={meta.resolution.width}
        height={meta.resolution.height}
        defaultProps={{ storyboard: demoStoryboard }}
      />
    </>
  );
};
