// 镜 05（600–749）：授权私聊界面，手动选择登记。原话压成一张卡片，
// 虚线轮廓，状态「待确认」。操作角落标 /cyrene_commit。角标「流程示意 · 授权私聊」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { Bubble, ChatWindow, StatusCard } from '../ui90';

export const Scene05: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  const winOpacity = fade(f, [0, 16], [136, 149]);
  // 原话气泡 → 压成卡片：30–60。
  const press = prog(f, [30, 60]);
  // 「登记」按钮点击：66–78。
  const click = prog(f, [66, 78]);
  // 卡片出现：72–96（虚线+待确认）。
  const cardOpacity = fade(f, [72, 96], [136, 149]);

  return (
    <Canvas>
      <ChatWindow
        x={280}
        y={140}
        width={1360}
        height={760}
        title="AstrBot · 授权私聊"
        opacity={winOpacity}
      >
        {/* 原话气泡（登记前） */}
        {press < 1 && (
          <Bubble
            x={360}
            y={260}
            width={640}
            text={FILM_COPY.promisePlain}
            side="left"
            fontSize={FONT_SIZE.message}
            opacity={winOpacity * (1 - press)}
          />
        )}

        {/* 压成卡片后的原话（虚线待确认） */}
        {cardOpacity > 0 && (
          <StatusCard
            x={560}
            y={330}
            width={800}
            height={220}
            text={FILM_COPY.promisePlain}
            status={FILM_COPY.draftCard}
            confirmed={false}
            fontSize={FONT_SIZE.message}
            opacity={cardOpacity}
          />
        )}

        {/* 登记按钮 */}
        <g opacity={winOpacity * fade(f, [40, 56], [136, 149])}>
          <rect
            x={1180}
            y={640}
            width={320}
            height={72}
            rx={36}
            fill={click > 0.5 ? 'rgba(255,185,217,0.24)' : 'rgba(169,205,255,0.14)'}
            stroke={FILM_COLORS.memory}
            strokeOpacity={0.7}
            strokeWidth={2}
          />
          <text
            x={1340}
            y={686}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.small}
            fill={FILM_COLORS.memory}
          >
            手动登记这句话
          </text>
        </g>
      </ChatWindow>

      {/* 角落命令标注（顶部右侧，避开底部字幕区） */}
      <text
        x={1824}
        y={170}
        textAnchor="end"
        fontFamily={SANS_STACK}
        fontSize={FONT_SIZE.small}
        fill={FILM_COLORS.ice}
        opacity={fade(f, [84, 100], [136, 149])}
      >
        {FILM_COPY.commitCmd}
      </text>
    </Canvas>
  );
};