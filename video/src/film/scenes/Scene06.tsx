// 镜 06（750–899）：右侧拉出「已确认的约定」，明确显示 0 条。
// 左边候选仍然存在。让观众同时看到两个状态。角标「流程示意 · 授权私聊」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { StatusCard } from '../ui90';

export const Scene06: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  const inOpacity = fade(f, [0, 16], [136, 149]);
  // 右侧面板拉出：24–54。
  const pull = prog(f, [24, 54]);
  const panelX = 1920 - 640 * pull;
  // 「0 条」计数强调：60–80 放大脉冲。
  const pulse = 1 + 0.12 * Math.sin(prog(f, [60, 80]) * Math.PI);

  return (
    <Canvas>
      {/* 左侧：候选仍然存在（虚线待确认卡） */}
      <StatusCard
        x={140}
        y={380}
        width={620}
        height={220}
        text={FILM_COPY.promisePlain}
        status={FILM_COPY.draftCard}
        confirmed={false}
        fontSize={FONT_SIZE.message}
        opacity={inOpacity}
      />
      <text
        x={450}
        y={660}
        textAnchor="middle"
        fontFamily={SANS_STACK}
        fontSize={FONT_SIZE.small}
        fill={FILM_COLORS.ice}
        opacity={inOpacity * 0.85}
      >
        候选 · 仍未确认
      </text>

      {/* 右侧拉出的「已确认的约定」面板 */}
      <g opacity={inOpacity}>
        <rect
          x={panelX}
          y={200}
          width={600}
          height={640}
          rx={24}
          fill="rgba(10,18,42,0.8)"
          stroke={FILM_COLORS.ice}
          strokeOpacity={0.5}
          strokeWidth={2}
        />
        <text
          x={panelX + 300}
          y={280}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.message}
          fill={FILM_COLORS.text}
        >
          {FILM_COPY.listTitle}
        </text>
        <line
          x1={panelX + 60}
          y1={320}
          x2={panelX + 540}
          y2={320}
          stroke={FILM_COLORS.ice}
          strokeOpacity={0.35}
          strokeWidth={1.5}
        />
        {/* 0 条 */}
        <text
          x={panelX + 300}
          y={520}
          textAnchor="middle"
          fontFamily={SERIF_STACK}
          fontSize={96 * pulse}
          fill={FILM_COLORS.ice}
          opacity={fade(f, [56, 76], [136, 149])}
        >
          {FILM_COPY.zeroCount}
        </text>
        <text
          x={panelX + 300}
          y={600}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.small}
          fill="rgba(169,205,255,0.6)"
          opacity={fade(f, [64, 84], [136, 149])}
        >
          还没有已确认的约定
        </text>
      </g>

      {/* 查询命令（顶部左侧，避开底部字幕区） */}
      <text
        x={96}
        y={170}
        fontFamily={SANS_STACK}
        fontSize={FONT_SIZE.small}
        fill={FILM_COLORS.ice}
        opacity={fade(f, [20, 36], [136, 149])}
      >
        {FILM_COPY.queryCmd}
      </text>
    </Canvas>
  );
};