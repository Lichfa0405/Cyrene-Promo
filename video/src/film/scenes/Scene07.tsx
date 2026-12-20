// 镜 07（900–1049）：以发送确认指令的方式演示。角落标 /cyrene_confirm。
// 虚线变实线，列表从 0 变 1，星点亮起。角标「流程示意 · 授权私聊」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { STAR_PATH } from '../../effects/memoryRippleCore';
import { StatusCard } from '../ui90';

export const Scene07: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  const inOpacity = fade(f, [0, 16], [136, 149]);
  // 发送确认指令：20–44（输入→发送）。
  const send = prog(f, [20, 44]);
  // 虚线变实线 + 星点亮起：50–80。
  const confirm = prog(f, [50, 80]);
  // 列表 0→1：84–104。
  const countUp = prog(f, [84, 104]);
  const starLit = confirm;

  return (
    <Canvas>
      {/* 左侧候选卡：虚线 → 实线 */}
      <StatusCard
        x={140}
        y={360}
        width={620}
        height={220}
        text={FILM_COPY.promisePlain}
        status={confirm > 0.5 ? FILM_COPY.confirmedCard : FILM_COPY.draftCard}
        confirmed={confirm > 0.5}
        fontSize={FONT_SIZE.message}
        opacity={inOpacity}
      />

      {/* 星点亮起（确认的视觉标记，与片尾同一粉白标记） */}
      {starLit > 0 && (
        <path
          d={STAR_PATH}
          fill="#FFF9FD"
          opacity={starLit}
          transform={`translate(${790} ${350}) scale(${0.5 + 0.3 * starLit})`}
        />
      )}

      {/* 右侧列表：0 → 1 */}
      <g opacity={inOpacity}>
        <rect
          x={900}
          y={200}
          width={880}
          height={640}
          rx={24}
          fill="rgba(10,18,42,0.8)"
          stroke={FILM_COLORS.ice}
          strokeOpacity={0.5}
          strokeWidth={2}
        />
        <text
          x={1340}
          y={280}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.message}
          fill={FILM_COLORS.text}
        >
          {FILM_COPY.listTitle}
        </text>
        <line
          x1={960}
          y1={320}
          x2={1720}
          y2={320}
          stroke={FILM_COLORS.ice}
          strokeOpacity={0.35}
          strokeWidth={1.5}
        />
        <text
          x={1340}
          y={420}
          textAnchor="middle"
          fontFamily={SERIF_STACK}
          fontSize={72}
          fill={countUp > 0.5 ? FILM_COLORS.memory : FILM_COLORS.ice}
        >
          {countUp > 0.5 ? FILM_COPY.oneCount : FILM_COPY.zeroCount}
        </text>
        {/* 确认后出现的一行记录 */}
        {countUp > 0.4 && (
          <g opacity={countUp}>
            <rect
              x={960}
              y={480}
              width={760}
              height={120}
              rx={16}
              fill="rgba(255,185,217,0.10)"
              stroke={FILM_COLORS.memory}
              strokeOpacity={0.6}
              strokeWidth={2}
            />
            <text
              x={1340}
              y={552}
              textAnchor="middle"
              fontFamily={SERIF_STACK}
              fontSize={FONT_SIZE.message}
              fill={FILM_COLORS.text}
            >
              {FILM_COPY.promisePlain}
            </text>
          </g>
        )}
      </g>

      {/* 发送确认指令条 */}
      <g opacity={inOpacity * fade(f, [16, 30], [136, 149])}>
        <rect
          x={140}
          y={720}
          width={620}
          height={72}
          rx={36}
          fill="rgba(169,205,255,0.12)"
          stroke={FILM_COLORS.ice}
          strokeOpacity={0.5}
          strokeWidth={2}
        />
        <text
          x={450}
          y={766}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.small}
          fill={FILM_COLORS.text}
        >
          {FILM_COPY.confirmCmd}
        </text>
        {send > 0 && send < 1 && (
          <rect
            x={140}
            y={720}
            width={620 * send}
            height={72}
            rx={36}
            fill="rgba(255,185,217,0.18)"
          />
        )}
      </g>

      {/* 角落命令标注（顶部右侧，避开底部字幕区） */}
      <text
        x={1824}
        y={170}
        textAnchor="end"
        fontFamily={SANS_STACK}
        fontSize={FONT_SIZE.small}
        fill={FILM_COLORS.ice}
        opacity={fade(f, [40, 56], [136, 149])}
      >
        {FILM_COPY.confirmCmd}
      </text>
    </Canvas>
  );
};