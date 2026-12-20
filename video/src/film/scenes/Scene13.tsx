// 镜 13 v2（1950–2129，65–71 秒）：双轨预告（未来预览开篇）。
// v2：把「未来预览 · 规划中」持续可读（FilmLabels 药丸 1950–2489 全程），
// 用双轨、因雨改期、委托回传呈现愿景。本镜是双轨起点：
// 沿同一颗星分出两条轨迹——左侧即时对话，右侧后台整理记忆。
// 每次切镜保留上一镜一个对象作为衔接（本镜保留共享星）。
// 未来段视觉：淡紫虚线、半透明草稿。角标「未来预览 · 规划中」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FILM_EXTRA_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { STAR_PATH } from '../../effects/memoryRippleCore';

/** 共享星的位置（两条轨迹的分叉点；镜 14/15 保留此对象衔接）。 */
const SHARED_STAR = { x: 960, y: 280 };

export const Scene13: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0]; // 0–179
  const inOpacity = fade(f, [0, 16], [160, 176]);
  // 两条轨迹生长：0–60（转场首帧即开始，保证 1950 帧有内容）。
  const grow = prog(f, [0, 60]);
  // 左轨（即时对话）与右轨（后台整理）上的运动点。
  const drift = (f / 60) % 1;

  const leftEnd = { x: 480, y: 720 };
  const rightEnd = { x: 1440, y: 720 };
  const lerpPt = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => ({
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  });
  const leftDot = lerpPt(SHARED_STAR, leftEnd, grow * (0.3 + 0.7 * drift));
  const rightDot = lerpPt(SHARED_STAR, rightEnd, grow * (0.3 + 0.7 * (1 - drift)));

  // 左侧即时对话示例（具体的一件事）：80–120。
  const chatOpacity = fade(f, [80, 110], [160, 176]);
  // 右侧后台整理：矛盾卡片并排标「待核对」：100–140。
  const cardsOpacity = fade(f, [100, 130], [160, 176]);

  return (
    <Canvas>
      {/* 两条共享同一颗星的轨迹（淡紫虚线） */}
      {grow > 0 && (
        <>
          <path
            d={`M ${SHARED_STAR.x} ${SHARED_STAR.y} Q ${(SHARED_STAR.x + leftEnd.x) / 2} ${(SHARED_STAR.y + leftEnd.y) / 2 - 60} ${SHARED_STAR.x + (leftEnd.x - SHARED_STAR.x) * grow} ${SHARED_STAR.y + (leftEnd.y - SHARED_STAR.y) * grow}`}
            fill="none"
            stroke={FILM_EXTRA_COLORS.future}
            strokeOpacity={0.55}
            strokeWidth={2.5}
            strokeDasharray="10 8"
          />
          <path
            d={`M ${SHARED_STAR.x} ${SHARED_STAR.y} Q ${(SHARED_STAR.x + rightEnd.x) / 2} ${(SHARED_STAR.y + rightEnd.y) / 2 - 60} ${SHARED_STAR.x + (rightEnd.x - SHARED_STAR.x) * grow} ${SHARED_STAR.y + (rightEnd.y - SHARED_STAR.y) * grow}`}
            fill="none"
            stroke={FILM_EXTRA_COLORS.future}
            strokeOpacity={0.55}
            strokeWidth={2.5}
            strokeDasharray="10 8"
          />
        </>
      )}

      {/* 共享的星（镜 14/15 保留衔接） */}
      <path
        d={STAR_PATH}
        fill={FILM_EXTRA_COLORS.future}
        opacity={inOpacity * 0.9}
        transform={`translate(${SHARED_STAR.x} ${SHARED_STAR.y}) scale(0.5)`}
      />

      {/* 轨迹上的运动点 */}
      {grow > 0.2 && (
        <>
          <circle cx={leftDot.x} cy={leftDot.y} r={7} fill={FILM_COLORS.memory} opacity={0.8} />
          <circle cx={rightDot.x} cy={rightDot.y} r={7} fill={FILM_EXTRA_COLORS.future} opacity={0.8} />
        </>
      )}

      {/* 左侧：即时对话（具体示例） */}
      {chatOpacity > 0 && (
        <g opacity={chatOpacity}>
          <rect
            x={220}
            y={640}
            width={520}
            height={150}
            rx={16}
            fill="rgba(201,184,240,0.08)"
            stroke={FILM_EXTRA_COLORS.future}
            strokeOpacity={0.5}
            strokeWidth={2}
          />
          <text
            x={480}
            y={700}
            textAnchor="middle"
            fontFamily={SERIF_STACK}
            fontSize={FONT_SIZE.message}
            fill={FILM_EXTRA_COLORS.draft}
          >
            「周五一起看星星」
          </text>
          <text
            x={480}
            y={760}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.small}
            fill={FILM_COLORS.text}
          >
            即时对话
          </text>
        </g>
      )}

      {/* 右侧：后台整理，矛盾卡片并排标「待核对」 */}
      {cardsOpacity > 0 && (
        <g opacity={cardsOpacity}>
          <rect
            x={1200}
            y={640}
            width={220}
            height={130}
            rx={14}
            fill="rgba(201,184,240,0.08)"
            stroke={FILM_EXTRA_COLORS.future}
            strokeOpacity={0.6}
            strokeWidth={2}
            strokeDasharray="8 6"
          />
          <text
            x={1310}
            y={712}
            textAnchor="middle"
            fontFamily={SERIF_STACK}
            fontSize={FONT_SIZE.small + 6}
            fill={FILM_EXTRA_COLORS.draft}
          >
            周五 · 看星星
          </text>
          <rect
            x={1450}
            y={640}
            width={220}
            height={130}
            rx={14}
            fill="rgba(201,184,240,0.08)"
            stroke={FILM_EXTRA_COLORS.future}
            strokeOpacity={0.6}
            strokeWidth={2}
            strokeDasharray="8 6"
          />
          <text
            x={1560}
            y={712}
            textAnchor="middle"
            fontFamily={SERIF_STACK}
            fontSize={FONT_SIZE.small + 6}
            fill={FILM_EXTRA_COLORS.draft}
          >
            周六 · 看星星
          </text>
          <text
            x={1440}
            y={830}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.small}
            fill={FILM_EXTRA_COLORS.future}
          >
            {FILM_COPY.futureSort} · {FILM_COPY.pendingCheck}
          </text>
        </g>
      )}
    </Canvas>
  );
};