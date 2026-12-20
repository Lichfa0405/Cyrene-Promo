// 镜 14 v2（2130–2309，71–77 秒）：因雨改期（未来预览的具体演示）。
// v2 重做（v1-audit 第 4 条）：用户说「周五有雨，改周六吧」，
// 左侧回复「好，我先记下这个提议」，右侧同时保留周五原约定和周六待确认。
// 改到周六的提议停在待确认，不改变已验证段落的周五约定。
// 每次切镜保留上一镜一个对象作为衔接（保留镜 13 的共享星）。
// 「未来预览 · 规划中」全程可读（FilmLabels）。淡紫虚线、半透明草稿。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FILM_EXTRA_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { STAR_PATH } from '../../effects/memoryRippleCore';
import { estimateTextWidth, SendBubble } from '../ui90';

/** 衔接对象：镜 13 的共享星（位置一致）。 */
const SHARED_STAR = { x: 960, y: 280 };

export const Scene14: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0]; // 0–179
  const inOpacity = fade(f, [0, 16], [160, 176]);

  // 用户补充「周五有雨，改周六吧」：16–40。
  const userMsg = prog(f, [16, 40]);
  // 左侧回复「好，我先记下这个提议」：44–68。
  const reply = prog(f, [44, 68]);
  // 右侧：周五原约定保留 + 周六待确认：72–100。
  const fridayKeep = prog(f, [72, 92]);
  const saturdayPending = prog(f, [92, 116]);

  const userW = Math.ceil(estimateTextWidth(FILM_COPY.futureUserLine, FONT_SIZE.message)) + 80;

  return (
    <Canvas>
      {/* 衔接：共享星保留 */}
      <path
        d={STAR_PATH}
        fill={FILM_EXTRA_COLORS.future}
        opacity={inOpacity * 0.7}
        transform={`translate(${SHARED_STAR.x} ${SHARED_STAR.y}) scale(0.4)`}
      />

      {/* 用户补充（右侧发送） */}
      {userMsg > 0 && (
        <SendBubble
          x={1780 - userW}
          y={200}
          width={userW}
          text={FILM_COPY.futureUserLine}
          opacity={inOpacity * userMsg}
        />
      )}

      {/* 左侧回复：好，我先记下这个提议 */}
      {reply > 0 && (
        <g opacity={inOpacity * reply}>
          <rect
            x={140}
            y={380}
            width={640}
            height={120}
            rx={36}
            fill="rgba(169,205,255,0.10)"
            stroke={FILM_COLORS.ice}
            strokeOpacity={0.45}
            strokeWidth={2}
          />
          <text
            x={460}
            y={452}
            textAnchor="middle"
            fontFamily={SERIF_STACK}
            fontSize={FONT_SIZE.message}
            fill={FILM_COLORS.text}
          >
            {FILM_COPY.futureReply}
          </text>
        </g>
      )}

      {/* 右侧：周五原约定保留（不覆盖） */}
      {fridayKeep > 0 && (
        <g opacity={inOpacity * fridayKeep}>
          <rect
            x={900}
            y={380}
            width={400}
            height={120}
            rx={16}
            fill="rgba(255,185,217,0.10)"
            stroke={FILM_COLORS.memory}
            strokeOpacity={0.6}
            strokeWidth={2}
          />
          <text
            x={1100}
            y={436}
            textAnchor="middle"
            fontFamily={SERIF_STACK}
            fontSize={FONT_SIZE.message}
            fill={FILM_COLORS.text}
          >
            {FILM_COPY.oldPromise}
          </text>
          <text
            x={1100}
            y={484}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.small}
            fill={FILM_COLORS.memory}
          >
            原约定保留，不覆盖
          </text>
        </g>
      )}

      {/* 右侧：周六待确认（提议停在这里） */}
      {saturdayPending > 0 && (
        <g opacity={inOpacity * saturdayPending}>
          <rect
            x={1360}
            y={380}
            width={420}
            height={120}
            rx={16}
            fill="rgba(201,184,240,0.10)"
            stroke={FILM_EXTRA_COLORS.future}
            strokeOpacity={0.7}
            strokeWidth={2.5}
            strokeDasharray="12 9"
          />
          <text
            x={1570}
            y={436}
            textAnchor="middle"
            fontFamily={SERIF_STACK}
            fontSize={FONT_SIZE.message}
            fill={FILM_EXTRA_COLORS.draft}
          >
            {FILM_COPY.newPromisePending}
          </text>
          <text
            x={1570}
            y={484}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.small}
            fill={FILM_EXTRA_COLORS.future}
          >
            提议待确认
          </text>
        </g>
      )}

      {/* 底部说明：规划中，不改变已验证段落 */}
      <text
        x={960}
        y={700}
        textAnchor="middle"
        fontFamily={SANS_STACK}
        fontSize={FONT_SIZE.small}
        fill={FILM_EXTRA_COLORS.future}
        opacity={fade(f, [120, 140], [160, 176])}
      >
        改期提议停在待确认 · 周五约定不变（规划中）
      </text>
    </Canvas>
  );
};