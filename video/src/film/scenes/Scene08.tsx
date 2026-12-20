// 镜 08（1050–1229）：短暂熄灯。服务重启与新会话依次显示。
// 新窗口完全空白，顶部标「同一授权账号」，不残留旧聊天气泡。角标「流程示意 · 授权私聊」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { ChatWindow } from '../ui90';

export const Scene08: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  // 熄灯：0–20 黑屏，20–40 亮起。
  const blackout = f < 20 ? 1 : 1 - prog(f, [20, 40]);
  // 重启中 → 已重启：30–70。
  const restartDone = prog(f, [30, 70]);
  // 新会话窗口：76–104 出现。
  const winOpacity = fade(f, [76, 104], [150, 168]);
  const restartOpacity = fade(f, [24, 40], [64, 80]);

  return (
    <Canvas>
      {/* 重启状态 */}
      {restartOpacity > 0 && (
        <g opacity={restartOpacity}>
          <text
            x={960}
            y={520}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.message}
            fill={restartDone > 0.5 ? FILM_COLORS.memory : FILM_COLORS.ice}
          >
            {restartDone > 0.5 ? FILM_COPY.restartDone : FILM_COPY.restart}
          </text>
          {/* 重启进度点 */}
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={900 + i * 60}
              cy={600}
              r={10}
              fill={FILM_COLORS.ice}
              opacity={0.3 + 0.7 * ((Math.floor(f / 8) + i) % 3 === 0 ? 1 : 0.25)}
            />
          ))}
        </g>
      )}

      {/* 新会话窗口：完全空白 */}
      {winOpacity > 0 && (
        <ChatWindow
          x={380}
          y={180}
          width={1160}
          height={680}
          title={FILM_COPY.newSession}
          titleRight={FILM_COPY.sameAccount}
          opacity={winOpacity}
        >
          <text
            x={960}
            y={520}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.small}
            fill="rgba(169,205,255,0.5)"
          >
            {FILM_COPY.emptyHint}
          </text>
        </ChatWindow>
      )}

      {/* 熄灯遮罩（在 Canvas 内用半透明矩形模拟，避免额外 AbsoluteFill 层级问题） */}
      {blackout > 0 && (
        <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={blackout} />
      )}
    </Canvas>
  );
};