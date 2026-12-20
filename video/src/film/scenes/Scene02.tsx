// 镜 02（120–239）：先给答案。旧消息从一颗星的倒影里浮出，
// 右下出现「这句话，是怎么留下来的？」，随后倒回到约定当晚。角标「情景演示」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { STAR_PATH } from '../../effects/memoryRippleCore';

/** 星倒影点（水面），旧消息从它浮出。 */
const REFLECT = { x: 960, y: 800 };

export const Scene02: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  // 旧消息：20–50 从倒影浮出（向上+淡入），停住读，100–119 淡出。
  const rise = prog(f, [20, 50]);
  const msgOpacity = fade(f, [20, 50], [100, 119]);
  const msgY = REFLECT.y - 320 * rise;
  // 提示句：56–76 淡入，停到镜头结束前。
  const hintOpacity = fade(f, [56, 76], [108, 119]);
  // 倒回：100–119 一颗小星从消息落回水面（时间倒流感）。
  const rewind = prog(f, [100, 119]);

  return (
    <Canvas>
      {/* 水面倒影星（固定微光） */}
      <g opacity={0.85}>
        <ellipse cx={REFLECT.x} cy={REFLECT.y + 26} rx={150} ry={20} fill="rgba(169,205,255,0.10)" />
        <path
          d={STAR_PATH}
          fill={FILM_COLORS.memory}
          opacity={0.9}
          transform={`translate(${REFLECT.x} ${REFLECT.y}) scale(0.55)`}
        />
      </g>

      {/* 旧消息从倒影浮出 */}
      {msgOpacity > 0 && (
        <text
          x={960}
          y={msgY}
          textAnchor="middle"
          fontFamily={SERIF_STACK}
          fontSize={FONT_SIZE.messageLarge}
          fill={FILM_COLORS.text}
          opacity={msgOpacity}
        >
          {FILM_COPY.promise}
        </text>
      )}

      {/* 右下提示句 */}
      {hintOpacity > 0 && (
        <text
          x={1824}
          y={900}
          textAnchor="end"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.message}
          fill={FILM_COLORS.ice}
          opacity={hintOpacity}
        >
          {FILM_COPY.hintLine}
        </text>
      )}

      {/* 倒回小星：落回水面 */}
      {rewind > 0 && rewind < 1 && (
        <path
          d={STAR_PATH}
          fill={FILM_COLORS.memory}
          opacity={0.9 * (1 - rewind)}
          transform={`translate(${REFLECT.x} ${msgY + (REFLECT.y - msgY) * rewind}) scale(${0.4 + 0.2 * rewind})`}
        />
      )}
    </Canvas>
  );
};