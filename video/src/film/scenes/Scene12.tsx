// 镜 12（1770–1949）：左右两侧依次显示「AstrBot 私聊 → Cyrene Memory 插件 →
// Cyrene Mind 核心」，沿原方向一次点亮。底部小字「授权私聊试点」。
// 角标「流程示意 · 授权私聊」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';

const NODES = [FILM_COPY.chainAstrBot, FILM_COPY.chainPlugin, FILM_COPY.chainCore] as const;
const NODE_X = [360, 960, 1560];

export const Scene12: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  const inOpacity = fade(f, [0, 16], [150, 168]);
  // 三个节点依次点亮：20–50、50–80、80–110。
  const lit = [prog(f, [20, 50]), prog(f, [50, 80]), prog(f, [80, 110])];
  // 连接线依次生长。
  const line1 = prog(f, [44, 64]);
  const line2 = prog(f, [74, 94]);
  const pilotOpacity = fade(f, [110, 130], [150, 168]);

  return (
    <Canvas>
      {/* 连接线（随内容整体淡出，避免节点消失后残留线段） */}
      {line1 > 0 && (
        <line
          x1={NODE_X[0] + 150}
          y1={480}
          x2={NODE_X[0] + 150 + (NODE_X[1] - NODE_X[0] - 300) * line1}
          y2={480}
          stroke={FILM_COLORS.ice}
          strokeOpacity={0.6 * inOpacity}
          strokeWidth={2.5}
        />
      )}
      {line2 > 0 && (
        <line
          x1={NODE_X[1] + 150}
          y1={480}
          x2={NODE_X[1] + 150 + (NODE_X[2] - NODE_X[1] - 300) * line2}
          y2={480}
          stroke={FILM_COLORS.memory}
          strokeOpacity={0.6 * inOpacity}
          strokeWidth={2.5}
        />
      )}

      {/* 三个节点 */}
      {NODES.map((label, i) => {
        const l = lit[i];
        const x = NODE_X[i];
        return (
          <g key={label} opacity={inOpacity}>
            <rect
              x={x - 150}
              y={400}
              width={300}
              height={160}
              rx={20}
              fill={l > 0.5 ? 'rgba(255,185,217,0.12)' : 'rgba(169,205,255,0.06)'}
              stroke={l > 0.5 ? FILM_COLORS.memory : FILM_COLORS.ice}
              strokeOpacity={0.3 + 0.5 * l}
              strokeWidth={2.5}
            />
            <text
              x={x}
              y={490}
              textAnchor="middle"
              fontFamily={SANS_STACK}
              fontSize={FONT_SIZE.small + 2}
              fill={l > 0.5 ? FILM_COLORS.text : FILM_COLORS.ice}
              opacity={0.5 + 0.5 * l}
            >
              {label}
            </text>
          </g>
        );
      })}

      {/* 底部小字 */}
      {pilotOpacity > 0 && (
        <text
          x={960}
          y={720}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.small}
          fill={FILM_COLORS.ice}
          opacity={pilotOpacity * 0.85}
        >
          {FILM_COPY.pilotTag}
        </text>
      )}
    </Canvas>
  );
};