// 镜 16（2490–2699）：两条线收成水纹，四角星飞入字标。
// 第 85 秒（帧 2550）前稳定显示项目地址与「查看代码 · 参与讨论」。
// 最后两秒（2640–2699）静止，禁止淡到黑屏。83 秒后只保留品牌与网址。

import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { LOCKUP } from '../../layout';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { STAR_PATH } from '../../effects/memoryRippleCore';

export const Scene16: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0]; // 0–209
  // 水纹收成：0–40（两圈水纹收缩）。
  const ripple = prog(f, [0, 40]);
  // 四角星飞入字标：30–70。
  const starFly = prog(f, [30, 70]);
  // 字标显现：50–80。
  const lockOpacity = fade(f, [50, 80], null);
  // 项目地址 + CTA：80–110 出现，稳定显示到帧 2550（即 f=60 之后保持）。
  const urlOpacity = fade(f, [80, 110], null);
  // 最后两秒静止：f >= 150（帧 2640）后一切静止，不淡出。
  const settle = f >= 150;

  // 水纹中心（字标下方）。
  const cx = 960;
  const cy = 700;
  const ringR = 300 * (1 - ripple) + 60;

  // 星飞入起点（水面）到字标星位。
  const starStart = { x: cx, y: cy };
  const starEnd = { x: LOCKUP.x + 81, y: LOCKUP.y - 60 + 80 }; // lockup 星位近似
  const sx = starStart.x + (starEnd.x - starStart.x) * starFly;
  const sy = starStart.y + (starEnd.y - starStart.y) * starFly;

  return (
    <AbsoluteFill>
      <Canvas>
        {/* 水纹收成 */}
        {ripple < 1 && (
          <>
            <ellipse
              cx={cx}
              cy={cy}
              rx={ringR}
              ry={ringR * 0.135}
              fill="none"
              stroke={FILM_COLORS.ice}
              strokeOpacity={0.5 * (1 - ripple)}
              strokeWidth={2.5}
            />
            <ellipse
              cx={cx}
              cy={cy}
              rx={ringR * 0.6}
              ry={ringR * 0.6 * 0.135}
              fill="none"
              stroke={FILM_COLORS.memory}
              strokeOpacity={0.6 * (1 - ripple)}
              strokeWidth={3}
            />
          </>
        )}

        {/* 四角星飞入字标 */}
        {starFly > 0 && starFly < 1 && (
          <path
            d={STAR_PATH}
            fill="#FFF9FD"
            opacity={0.9}
            transform={`translate(${sx} ${sy}) scale(${0.4 + 0.2 * starFly})`}
          />
        )}

        {/* 收尾问句（83 秒后只保留品牌与网址，问句在字标上方短暂出现后让位） */}
        <text
          x={960}
          y={300}
          textAnchor="middle"
          fontFamily={SERIF_STACK}
          fontSize={FONT_SIZE.title}
          fill={FILM_COLORS.text}
          opacity={fade(f, [0, 24], [120, 150])}
        >
          {FILM_COPY.closingQuestion}
        </text>

        {/* 项目地址 + CTA */}
        {urlOpacity > 0 && (
          <g opacity={urlOpacity}>
            <text
              x={960}
              y={880}
              textAnchor="middle"
              fontFamily={SANS_STACK}
              fontSize={FONT_SIZE.url}
              fill={FILM_COLORS.text}
            >
              {FILM_COPY.repo}
            </text>
            <text
              x={960}
              y={950}
              textAnchor="middle"
              fontFamily={SANS_STACK}
              fontSize={FONT_SIZE.small + 4}
              fill={FILM_COLORS.memory}
            >
              {FILM_COPY.cta}
            </text>
          </g>
        )}
      </Canvas>

      {/* 字标 lockup.svg（静止显示，不淡出） */}
      {lockOpacity > 0 && (
        <AbsoluteFill style={{ opacity: lockOpacity }}>
          <Img
            src={staticFile('brand/lockup.svg')}
            width={LOCKUP.width}
            height={LOCKUP.height}
            style={{
              position: 'absolute',
              left: LOCKUP.x,
              top: LOCKUP.y - 60,
              width: LOCKUP.width,
              height: LOCKUP.height,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};