// 镜 04（420–599）：把「有空去看星星吧」和「周五，一起看星星。」并排。
// 前者自然退到后景，后者由人的点击选中。不能表现成系统自行判断。
// 角标「流程示意 · 授权私聊」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FILM_EXTRA_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { Bubble } from '../ui90';

export const Scene04: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  // 两张卡并排淡入。
  const inOpacity = fade(f, [0, 20], [150, 174]);
  // 点击选中（人的手势）：70–90，右侧卡高亮，左侧退后景。
  const select = prog(f, [70, 90]);
  // 光标（手型指示）移到右侧卡：40–70 移动。
  const cursorMove = prog(f, [40, 70]);
  const cursorX = 500 + 700 * cursorMove;
  const cursorY = 640 - 40 * cursorMove;
  const cursorOpacity = fade(f, [30, 44], [150, 174]);

  // 左侧（自动候选）退到后景：缩小+降透明度。
  const leftScale = 1 - 0.12 * select;
  const leftOpacity = inOpacity * (1 - 0.55 * select);
  // 右侧（人选中）：保持并加粉色描边。
  const rightGlow = select;

  return (
    <Canvas>
      {/* 左侧：自然候选，退到后景 */}
      <g
        opacity={leftOpacity}
        transform={`translate(${560 * (1 - leftScale)} ${620 * (1 - leftScale)}) scale(${leftScale})`}
      >
        <Bubble
          x={220}
          y={520}
          width={620}
          text={FILM_COPY.candidateAuto}
          side="left"
          fontSize={FONT_SIZE.message}
        />
      </g>

      {/* 右侧：人选中的那句 */}
      <g opacity={inOpacity}>
        <Bubble
          x={1080}
          y={520}
          width={620}
          text={FILM_COPY.candidateHuman}
          side="right"
          fontSize={FONT_SIZE.message}
          stroke={rightGlow > 0.5 ? FILM_COLORS.memory : undefined}
        />
        {rightGlow > 0 && (
          <rect
            x={1080}
            y={520}
            width={620}
            height={FONT_SIZE.message * 2.1}
            rx={22}
            fill="none"
            stroke={FILM_COLORS.memory}
            strokeWidth={3}
            opacity={rightGlow}
          />
        )}
      </g>

      {/* 手型光标（点击选中） */}
      {cursorOpacity > 0 && (
        <g opacity={cursorOpacity} transform={`translate(${cursorX} ${cursorY})`}>
          <circle r={16} fill="none" stroke={FILM_COLORS.text} strokeWidth={3} />
          <circle r={5} fill={FILM_COLORS.text} />
        </g>
      )}

      {/* 说明：由人选中，系统不自行判断 */}
      <text
        x={960}
        y={880}
        textAnchor="middle"
        fontFamily={SANS_STACK}
        fontSize={FONT_SIZE.small}
        fill={FILM_COLORS.ice}
        opacity={fade(f, [96, 116], [156, 174])}
      >
        {FILM_COPY.selectHint}
      </text>
    </Canvas>
  );
};