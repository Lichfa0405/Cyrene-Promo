// 视觉参数单一来源：assets/brand/tokens.json（设计画布坐标，等比缩放）。
// 文案与字体排布以导演稿和字幕稿为准。
import tokens from '../../assets/brand/tokens.json';
import { SANS_STACK, SERIF_STACK } from './fonts';

export const COLORS = tokens.colors;
export const SEED = tokens.seed;

/** 文字：坐标为基线位置（tokens.json）。 */
export const TYPOGRAPHY = {
  label: tokens.label,
  question: tokens.question,
  reply: tokens.reply,
  tagline: tokens.tagline,
} as const;

/** 组合标：920×160 横版 lockup，按原比例放置，禁止重排。 */
export const LOCKUP = tokens.lockup as {
  x: number;
  y: number;
  width: number;
  height: number;
};

// 导演稿 0–17：框左上 (297,341)，1326×305，圆角 42。
export const MESSAGE_BOX = { x: 297, y: 341, width: 1326, height: 305, radius: 42 } as const;

// 特效层专用（MemoryRipple 约定坐标，此处仅作文档对照）：
// 触水点 impact = (960, 768)；组合标星位 = (581, 493)。

export const COPY = {
  label: '概念演示',
  question: '换个窗口，你还记得我们的约定吗？',
  reply: '「周五，一起看星星。」',
  tagline: '让记忆延续，让故事生长。',
} as const;

/** 正文主句：Noto Serif CJK SC Regular（Google Fonts 发布名 Noto Serif SC）。 */
export const SERIF_FONT = SERIF_STACK;
/** 标注：Noto Sans CJK SC Regular（Google Fonts 发布名 Noto Sans SC）。 */
export const SANS_FONT = SANS_STACK;
