// CyreneFilm90 通用 UI 组件：模拟聊天窗口、卡片、角标、字幕条。
// 全部为虚构演示界面（任务书口径），不出现真实账号、令牌或生产后台。

import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FILM_COLORS, FILM_EXTRA_COLORS, FONT_SIZE, SAFE } from './layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts';

/** 模拟聊天窗口外壳：圆角深色面板 + 顶部标题栏。 */
export const ChatWindow: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  titleRight?: string;
  opacity?: number;
  children?: React.ReactNode;
}> = ({ x, y, width, height, title, titleRight, opacity = 1, children }) => (
  <g opacity={opacity}>
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={28}
      fill={FILM_EXTRA_COLORS.cardBg}
      stroke={FILM_EXTRA_COLORS.cardStroke}
      strokeWidth={2}
    />
    <line
      x1={x}
      y1={y + 64}
      x2={x + width}
      y2={y + 64}
      stroke={FILM_EXTRA_COLORS.cardStroke}
      strokeWidth={1.5}
    />
    <text
      x={x + 32}
      y={y + 42}
      fontFamily={SANS_STACK}
      fontSize={FONT_SIZE.small}
      fill={FILM_COLORS.ice}
    >
      {title}
    </text>
    {titleRight ? (
      <text
        x={x + width - 32}
        y={y + 42}
        textAnchor="end"
        fontFamily={SANS_STACK}
        fontSize={FONT_SIZE.small}
        fill={FILM_COLORS.memory}
      >
        {titleRight}
      </text>
    ) : null}
    {children}
  </g>
);

/** 聊天气泡（对方/用户两种）。 */
export const Bubble: React.FC<{
  x: number;
  y: number;
  width: number;
  text: string;
  side: 'left' | 'right';
  fontSize?: number;
  opacity?: number;
  dashed?: boolean;
  fill?: string;
  stroke?: string;
}> = ({ x, y, width, text, side, fontSize = FONT_SIZE.message, opacity = 1, dashed = false, fill, stroke }) => {
  const height = fontSize * 2.1;
  const rx = 22;
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={rx}
        fill={fill ?? (side === 'right' ? 'rgba(255,185,217,0.16)' : 'rgba(169,205,255,0.12)')}
        stroke={stroke ?? (side === 'right' ? FILM_COLORS.memory : FILM_COLORS.ice)}
        strokeOpacity={0.5}
        strokeWidth={2}
        strokeDasharray={dashed ? '10 8' : undefined}
      />
      <text
        x={x + width / 2}
        y={y + height / 2 + fontSize * 0.36}
        textAnchor="middle"
        fontFamily={SERIF_STACK}
        fontSize={fontSize}
        fill={FILM_COLORS.text}
      >
        {text}
      </text>
    </g>
  );
};

/** 状态卡片：虚线=待确认，实线=已确认。 */
export const StatusCard: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  status: string;
  confirmed: boolean;
  fontSize?: number;
  opacity?: number;
}> = ({ x, y, width, height, text, status, confirmed, fontSize = FONT_SIZE.message, opacity = 1 }) => (
  <g opacity={opacity}>
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={18}
      fill={confirmed ? 'rgba(255,185,217,0.10)' : 'rgba(169,205,255,0.06)'}
      stroke={confirmed ? FILM_COLORS.memory : FILM_COLORS.ice}
      strokeWidth={2.5}
      strokeDasharray={confirmed ? undefined : '12 9'}
    />
    <text
      x={x + width / 2}
      y={y + height / 2 - fontSize * 0.28}
      textAnchor="middle"
      fontFamily={SERIF_STACK}
      fontSize={fontSize}
      fill={FILM_COLORS.text}
    >
      {text}
    </text>
    <text
      x={x + width / 2}
      y={y + height / 2 + fontSize * 0.95}
      textAnchor="middle"
      fontFamily={SANS_STACK}
      fontSize={FONT_SIZE.small}
      fill={confirmed ? FILM_COLORS.memory : FILM_COLORS.ice}
    >
      {status}
    </text>
  </g>
);

/** 左上角角标（全片统一位置）。 */
export const CornerLabel: React.FC<{ text: string; opacity?: number; color?: string }> = ({
  text,
  opacity = 1,
  color,
}) => (
  <g opacity={opacity}>
    <text
      x={SAFE.left}
      y={SAFE.top + FONT_SIZE.corner}
      fontFamily={SANS_STACK}
      fontSize={FONT_SIZE.corner}
      fill={color ?? FILM_COLORS.ice}
    >
      {text}
    </text>
  </g>
);

/** 底部字幕条（仅 review 版烧录；clean 版不渲染）。 */
export const CaptionBar: React.FC<{ text: string; opacity?: number }> = ({ text, opacity = 1 }) => (
  <g opacity={opacity}>
    <rect
      x={SAFE.left + 140}
      y={1080 - SAFE.bottom - 84}
      width={1728 - 280}
      height={76}
      rx={16}
      fill="rgba(7,13,34,0.78)"
      stroke="rgba(169,205,255,0.28)"
      strokeWidth={1.5}
    />
    <text
      x={960}
      y={1080 - SAFE.bottom - 32}
      textAnchor="middle"
      fontFamily={SANS_STACK}
      fontSize={FONT_SIZE.caption}
      fill={FILM_COLORS.text}
    >
      {text}
    </text>
  </g>
);

/** 全屏遮罩（重启熄灯用）。 */
export const Blackout: React.FC<{ opacity: number }> = ({ opacity }) => (
  <AbsoluteFill style={{ backgroundColor: '#000', opacity, pointerEvents: 'none' }} />
);