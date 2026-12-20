// 镜 10（1410–1589）：镜头轻轻拉远。查询结果与原消息通过一条细线相连，
// 标「来源示意」。不虚构能一键跳回宿主聊天的按钮。角标「流程示意 · 授权私聊」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';

export const Scene10: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  // 镜头拉远：0–40（整体缩小）。
  const zoom = 1 - 0.12 * prog(f, [0, 40]);
  // 细线连接：44–80。
  const lineGrow = prog(f, [44, 80]);
  const contentOpacity = fade(f, [0, 16], [150, 168]);

  return (
    <Canvas>
      <g opacity={contentOpacity} transform={`translate(${960 * (1 - zoom)} ${540 * (1 - zoom)}) scale(${zoom})`}>
        {/* 上：查询结果 */}
        <rect
          x={660}
          y={240}
          width={600}
          height={150}
          rx={18}
          fill="rgba(255,185,217,0.10)"
          stroke={FILM_COLORS.memory}
          strokeOpacity={0.6}
          strokeWidth={2}
        />
        <text
          x={960}
          y={330}
          textAnchor="middle"
          fontFamily={SERIF_STACK}
          fontSize={FONT_SIZE.message}
          fill={FILM_COLORS.text}
        >
          {FILM_COPY.promisePlain}
        </text>

        {/* 连接细线 */}
        {lineGrow > 0 && (
          <line
            x1={960}
            y1={390}
            x2={960}
            y2={390 + 260 * lineGrow}
            stroke={FILM_COLORS.ice}
            strokeOpacity={0.6}
            strokeWidth={2}
            strokeDasharray="6 8"
          />
        )}

        {/* 下：当时的原话 */}
        {lineGrow > 0.6 && (
          <g opacity={prog(f, [64, 88])}>
            <rect
              x={660}
              y={650}
              width={600}
              height={150}
              rx={18}
              fill="rgba(169,205,255,0.08)"
              stroke={FILM_COLORS.ice}
              strokeOpacity={0.5}
              strokeWidth={2}
            />
            <text
              x={960}
              y={720}
              textAnchor="middle"
              fontFamily={SERIF_STACK}
              fontSize={FONT_SIZE.message}
              fill={FILM_COLORS.text}
            >
              {FILM_COPY.promisePlain}
            </text>
            <text
              x={960}
              y={775}
              textAnchor="middle"
              fontFamily={SANS_STACK}
              fontSize={FONT_SIZE.small}
              fill={FILM_COLORS.ice}
            >
              {FILM_COPY.originalQuote}
            </text>
          </g>
        )}
      </g>

      {/* 来源示意标注（顶部右侧，避开底部字幕区） */}
      <text
        x={1824}
        y={170}
        textAnchor="end"
        fontFamily={SANS_STACK}
        fontSize={FONT_SIZE.small}
        fill={FILM_COLORS.ice}
        opacity={fade(f, [84, 100], [150, 168])}
      >
        {FILM_COPY.sourceTag}
      </text>
    </Canvas>
  );
};