/**
 * 【临时占位】记忆星光与水纹特效。
 *
 * 共用接口（planning/briefs/README.md）：
 *   主工程从 video/src/effects/MemoryRipple.tsx 具名导入 MemoryRipple，
 *   属性为 { frame: number; seed: number }，frame 为全片绝对帧 0–449，seed 固定 405，
 *   返回 1920×1080 透明 SVG，仅绘制星点、光晕与水纹。
 *
 * WorkBuddy 的实现尚未合入，这里在 scenes/ 内用空组件占位。
 * 集成时：把 CyreneTeaser.tsx 顶部的导入切回 './effects/MemoryRipple'，
 * 并删除本文件（按 brief 约定，主工程不改 src/effects/）。
 */
import React from 'react';

export type MemoryRippleProps = { frame: number; seed: number };

export const MemoryRipple: React.FC<MemoryRippleProps> = (_props) => {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
    />
  );
};
