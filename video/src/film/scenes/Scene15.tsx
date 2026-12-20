// 镜 15（2310–2489）：主对话向独立任务卡交出「整理观星清单」，
// 回传「清单草稿 · 待查看」。不展示真实外部服务或已上线按钮。
// 角标「未来预览 · 规划中」。淡紫虚线、半透明草稿。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FILM_EXTRA_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';

export const Scene15: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  const inOpacity = fade(f, [0, 16], [150, 168]);
  // 交出任务：20–50（主对话 → 任务卡）。
  const handoff = prog(f, [20, 50]);
  // 回传草稿：80–110（任务卡 → 主对话）。
  const back = prog(f, [80, 110]);

  // 主对话框（左）与任务卡（右）。
  const mainX = 240;
  const taskX = 1180;
  const midY = 480;

  // 交出/回传的运动点。
  const handDot = { x: mainX + 420 + (taskX - mainX - 420) * handoff, y: midY };
  const backDot = { x: taskX + (mainX + 420 - taskX) * back, y: midY + 60 };

  return (
    <Canvas>
      {/* 主对话框 */}
      <g opacity={inOpacity}>
        <rect
          x={mainX}
          y={360}
          width={420}
          height={240}
          rx={20}
          fill="rgba(169,205,255,0.06)"
          stroke={FILM_COLORS.ice}
          strokeOpacity={0.4}
          strokeWidth={2}
        />
        <text
          x={mainX + 210}
          y={470}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.small + 2}
          fill={FILM_COLORS.text}
        >
          主对话
        </text>
        <text
          x={mainX + 210}
          y={530}
          textAnchor="middle"
          fontFamily={SERIF_STACK}
          fontSize={FONT_SIZE.small + 4}
          fill={FILM_EXTRA_COLORS.draft}
        >
          {FILM_COPY.taskCard}
        </text>
      </g>

      {/* 独立任务卡 */}
      <g opacity={inOpacity}>
        <rect
          x={taskX}
          y={360}
          width={500}
          height={240}
          rx={20}
          fill="rgba(201,184,240,0.08)"
          stroke={FILM_EXTRA_COLORS.future}
          strokeOpacity={0.6}
          strokeWidth={2.5}
          strokeDasharray="12 9"
        />
        <text
          x={taskX + 250}
          y={470}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.small + 2}
          fill={FILM_EXTRA_COLORS.future}
        >
          独立任务
        </text>
        <text
          x={taskX + 250}
          y={530}
          textAnchor="middle"
          fontFamily={SERIF_STACK}
          fontSize={FONT_SIZE.small + 4}
          fill={FILM_EXTRA_COLORS.draft}
        >
          {FILM_COPY.taskCard}
        </text>
      </g>

      {/* 交出轨迹 */}
      {handoff > 0 && handoff < 1 && (
        <>
          <line
            x1={mainX + 420}
            y1={midY}
            x2={handDot.x}
            y2={handDot.y}
            stroke={FILM_EXTRA_COLORS.future}
            strokeOpacity={0.5}
            strokeWidth={2}
            strokeDasharray="6 8"
          />
          <circle cx={handDot.x} cy={handDot.y} r={8} fill={FILM_EXTRA_COLORS.future} opacity={0.9} />
        </>
      )}

      {/* 回传轨迹 */}
      {back > 0 && (
        <>
          <line
            x1={taskX}
            y1={midY + 60}
            x2={backDot.x}
            y2={backDot.y}
            stroke={FILM_COLORS.memory}
            strokeOpacity={0.5}
            strokeWidth={2}
            strokeDasharray="6 8"
          />
          <circle cx={backDot.x} cy={backDot.y} r={8} fill={FILM_COLORS.memory} opacity={0.9} />
        </>
      )}

      {/* 回传结果标签 */}
      {back > 0.6 && (
        <text
          x={960}
          y={720}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.small + 2}
          fill={FILM_COLORS.memory}
          opacity={prog(f, [96, 116])}
        >
          {FILM_COPY.taskReturn}
        </text>
      )}
    </Canvas>
  );
};