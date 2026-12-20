// 镜 14（2130–2309）：未来示例中用户补充「周五有雨，改周六吧」。
// 旧日期保留为历史，新日期显示「等待确认」。不覆盖前面已经验证的约定。
// 角标「未来预览 · 规划中」。淡紫虚线、半透明草稿。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FILM_EXTRA_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { Bubble } from '../ui90';

export const Scene14: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  const inOpacity = fade(f, [0, 16], [150, 168]);
  // 用户补充消息：20–44。
  const userMsg = prog(f, [20, 44]);
  // 旧日期保留为历史（划线不删除）：50–70。
  const oldKeep = prog(f, [50, 70]);
  // 新日期「等待确认」：76–100。
  const newDate = prog(f, [76, 100]);

  return (
    <Canvas>
      {/* 用户补充 */}
      {userMsg > 0 && (
        <Bubble
          x={1000}
          y={200}
          width={640}
          text={FILM_COPY.futureUserLine}
          side="right"
          fontSize={FONT_SIZE.message}
          opacity={inOpacity * userMsg}
          dashed
          fill="rgba(201,184,240,0.10)"
          stroke={FILM_EXTRA_COLORS.future}
        />
      )}

      {/* 旧日期：保留为历史 */}
      <g opacity={inOpacity * fade(f, [10, 30], [150, 168])}>
        <rect
          x={280}
          y={420}
          width={560}
          height={130}
          rx={16}
          fill="rgba(169,205,255,0.06)"
          stroke={FILM_COLORS.ice}
          strokeOpacity={0.4}
          strokeWidth={2}
        />
        <text
          x={560}
          y={495}
          textAnchor="middle"
          fontFamily={SERIF_STACK}
          fontSize={FONT_SIZE.message}
          fill={FILM_EXTRA_COLORS.draft}
        >
          {FILM_COPY.oldDate}
        </text>
        {/* 历史划线 */}
        {oldKeep > 0 && (
          <line
            x1={320}
            y1={485}
            x2={320 + 480 * oldKeep}
            y2={485}
            stroke={FILM_COLORS.ice}
            strokeOpacity={0.5}
            strokeWidth={2}
          />
        )}
        <text
          x={560}
          y={600}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.small}
          fill={FILM_COLORS.ice}
          opacity={oldKeep}
        >
          保留为历史，不覆盖
        </text>
      </g>

      {/* 新日期：等待确认 */}
      {newDate > 0 && (
        <g opacity={inOpacity * newDate}>
          <rect
            x={1080}
            y={420}
            width={560}
            height={130}
            rx={16}
            fill="rgba(201,184,240,0.10)"
            stroke={FILM_EXTRA_COLORS.future}
            strokeOpacity={0.7}
            strokeWidth={2.5}
            strokeDasharray="12 9"
          />
          <text
            x={1360}
            y={495}
            textAnchor="middle"
            fontFamily={SERIF_STACK}
            fontSize={FONT_SIZE.message}
            fill={FILM_EXTRA_COLORS.draft}
          >
            {FILM_COPY.newDate}
          </text>
          <text
            x={1360}
            y={600}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.small}
            fill={FILM_EXTRA_COLORS.future}
          >
            变化需说明原因，等待确认
          </text>
        </g>
      )}
    </Canvas>
  );
};