// 镜 09（1230–1409）：显示 /cyrene_commitments。先留半秒等待，再返回同一句原话。
// 与第 4 秒相同的星点落在句号上，观众看清结果后再动。角标「流程示意 · 授权私聊」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { STAR_PATH } from '../../effects/memoryRippleCore';
import { ChatWindow } from '../ui90';

export const Scene09: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  const winOpacity = fade(f, [0, 16], [150, 168]);
  // 等待：20–50（半秒+）。
  const waiting = f >= 20 && f <= 50;
  // 返回原话：56–80。
  const result = prog(f, [56, 80]);
  // 星点落句号：84–104。
  const starDrop = prog(f, [84, 104]);

  // 原话文本位置（用于星点落句号）。句号大约在文本右端。
  const textWidth = 12 * FONT_SIZE.message; // 「周五，一起看星星。」约 12 字
  const periodX = 960 + textWidth / 2 - FONT_SIZE.message * 0.4;
  const periodY = 560;

  return (
    <Canvas>
      <ChatWindow
        x={380}
        y={180}
        width={1160}
        height={680}
        title="新会话 · 同一授权账号"
        opacity={winOpacity}
      >
        {/* 查询命令 */}
        <text
          x={440}
          y={300}
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.small}
          fill={FILM_COLORS.ice}
          opacity={winOpacity}
        >
          {FILM_COPY.queryCmd}
        </text>

        {/* 等待指示 */}
        {waiting && (
          <text
            x={960}
            y={560}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.message}
            fill={FILM_COLORS.ice}
            opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 6))}
          >
            {FILM_COPY.waiting}
          </text>
        )}

        {/* 返回的原话 */}
        {result > 0 && (
          <text
            x={960}
            y={560}
            textAnchor="middle"
            fontFamily={SERIF_STACK}
            fontSize={FONT_SIZE.messageLarge}
            fill={FILM_COLORS.text}
            opacity={result}
          >
            {FILM_COPY.promisePlain}
          </text>
        )}

        {/* 星点落在句号上（与第 4 秒同一粉白标记） */}
        {starDrop > 0 && (
          <path
            d={STAR_PATH}
            fill="#FFF9FD"
            opacity={starDrop}
            transform={`translate(${periodX} ${periodY - 30 * (1 - starDrop)}) scale(${0.35 + 0.15 * starDrop})`}
          />
        )}
      </ChatWindow>

      {/* 结果确认后停留提示 */}
      <text
        x={960}
        y={920}
        textAnchor="middle"
        fontFamily={SANS_STACK}
        fontSize={FONT_SIZE.small}
        fill={FILM_COLORS.memory}
        opacity={fade(f, [110, 126], [150, 168])}
      >
        同一条约定，换窗仍在
      </text>
    </Canvas>
  );
};