// 镜 01（0–119）：从聊天框右上角「新对话」点开 → 旧消息一闪 → 空白窗口占满画面。
// 保留问句，最后半秒只剩闪烁光标。角标「情景演示」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, linear, prog, cursorBlink } from '../lib';
import { Bubble, ChatWindow } from '../ui90';

/** 0–119 本地帧。旧消息 6–40 可见（一闪），41 起被空白窗口取代。 */
export const Scene01: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];

  // 问句卡片：0–14 淡入，停在画面中央；44–70 随窗口扩大淡出。
  const qOpacity = fade(f, [0, 14], [44, 70]);
  // 「新对话」按钮点击：96–104 缩放反馈。
  const clickScale = 1 + 0.06 * Math.sin(prog(f, [96, 104]) * Math.PI);
  // 空白窗口：70–96 从右上展开占满画面。
  const winGrow = prog(f, [70, 96]);
  const winX = 1360 - 1264 * winGrow;
  const winY = 120 - 60 * winGrow;
  const winW = 464 + 1456 * winGrow;
  const winH = 96 + 780 * winGrow;
  const winOpacity = f >= 70 ? 1 : 0;
  // 最后半秒（105–119）只剩光标。
  const cursorOpacity = f >= 105 ? cursorBlink(f) : 0;
  const hintOpacity = fade(f, [78, 92], [100, 112]);

  return (
    <Canvas>
      {qOpacity > 0 && (
        <g opacity={qOpacity}>
          <rect
            x={297}
            y={341}
            width={1326}
            height={220}
            rx={42}
            fill={FILM_COLORS.night}
            fillOpacity={0.55}
            stroke={FILM_COLORS.ice}
            strokeOpacity={0.48}
            strokeWidth={2}
          />
          <text
            x={960}
            y={470}
            textAnchor="middle"
            fontFamily={SERIF_STACK}
            fontSize={FONT_SIZE.title}
            fill={FILM_COLORS.text}
          >
            {FILM_COPY.question}
          </text>
        </g>
      )}

      {/* 旧消息一闪：在窗口扩大前短暂浮现又消失 */}
      {f >= 6 && f <= 44 && (
        <Bubble
          x={360}
          y={620}
          width={620}
          text={FILM_COPY.promisePlain}
          side="left"
          fontSize={FONT_SIZE.message}
          opacity={fade(f, [6, 14], [34, 44]) * 0.9}
        />
      )}

      {/* 「新对话」按钮（右上角） */}
      <g opacity={fade(f, [0, 10], [96, 108])} transform={`translate(${1620} ${150}) scale(${clickScale}) translate(${-1620} ${-150})`}>
        <rect
          x={1500}
          y={122}
          width={240}
          height={56}
          rx={28}
          fill="rgba(255,185,217,0.14)"
          stroke={FILM_COLORS.memory}
          strokeOpacity={0.7}
          strokeWidth={2}
        />
        <text
          x={1620}
          y={159}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.small}
          fill={FILM_COLORS.memory}
        >
          {FILM_COPY.newChat}
        </text>
      </g>

      {/* 空白窗口占满画面 */}
      {winOpacity > 0 && (
        <ChatWindow
          x={winX}
          y={winY}
          width={winW}
          height={winH}
          title={FILM_COPY.newSession}
          opacity={winOpacity}
        >
          {hintOpacity > 0 && (
            <text
              x={winX + winW / 2}
              y={winY + winH / 2}
              textAnchor="middle"
              fontFamily={SANS_STACK}
              fontSize={FONT_SIZE.small}
              fill="rgba(169,205,255,0.5)"
              opacity={hintOpacity}
            >
              {FILM_COPY.emptyHint}
            </text>
          )}
        </ChatWindow>
      )}

      {/* 最后半秒只剩光标 */}
      {cursorOpacity > 0 && (
        <rect
          x={winX + 48}
          y={winY + winH - 120}
          width={4}
          height={44}
          fill={FILM_COLORS.text}
          opacity={cursorOpacity}
        />
      )}
      {f >= 105 && (
        <text
          x={960}
          y={980}
          textAnchor="middle"
          fontFamily={SERIF_STACK}
          fontSize={FONT_SIZE.message}
          fill={FILM_COLORS.text}
          opacity={linear(f, [105, 112])}
        >
          {FILM_COPY.question}
        </text>
      )}
    </Canvas>
  );
};