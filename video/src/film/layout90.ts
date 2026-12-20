// CyreneFilm90 视觉参数：复用 assets/brand/tokens.json 的配色与种子，
// 另按任务书排版规范定义字号（左右安全区 96px、上下 72px）。

import tokens from '../../../assets/brand/tokens.json';

export const FILM_COLORS = tokens.colors;
export const FILM_SEED = tokens.seed; // 405

/** 安全区（任务书：左右各 96px，上下各 72px）。 */
export const SAFE = { left: 96, right: 96, top: 72, bottom: 72 } as const;
export const SAFE_W = 1920 - SAFE.left - SAFE.right; // 1728

/** 字号下限（任务书）：标题 72–88、主消息 56–68、角标 ≥32、字幕 48–54、网址 ≥48。 */
export const FONT_SIZE = {
  title: 80,
  brand: 84,
  brandSub: 44,
  message: 60,
  messageLarge: 68,
  corner: 32,
  caption: 50,
  url: 48,
  small: 32,
} as const;

/** 未来段用淡紫虚线与半透明草稿；当前能力段用实线与白色正文。 */
export const FILM_EXTRA_COLORS = {
  future: '#C9B8F0',
  futureDim: 'rgba(201,184,240,0.55)',
  draft: 'rgba(248,246,255,0.72)',
  line: 'rgba(169,205,255,0.6)',
  cardBg: 'rgba(10,18,42,0.72)',
  cardStroke: 'rgba(169,205,255,0.45)',
} as const;

export { tokens as FILM_TOKENS };