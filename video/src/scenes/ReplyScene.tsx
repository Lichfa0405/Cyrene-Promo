import React from 'react';
import { Canvas } from '../components/Canvas';
import { COLORS, COPY, SERIF_FONT, TYPOGRAPHY } from '../layout';
import { fade } from '../lib/animation';
import { REPLY_IN, REPLY_OUT } from '../timeline';

/**
 * 旧消息：「周五，一起看星星。」
 * 120–143 触水后淡入（保留引号），144–245 留读，246–269 退场。
 */
export const ReplyScene: React.FC<{ frame: number }> = ({ frame }) => {
  const opacity = fade(frame, REPLY_IN, REPLY_OUT);
  if (opacity <= 0) {
    return null;
  }
  const { x, baseline, size } = TYPOGRAPHY.reply;
  return (
    <Canvas>
      <g opacity={opacity}>
        <text
          x={x}
          y={baseline}
          textAnchor="middle"
          fontFamily={SERIF_FONT}
          fontSize={size}
          fill={COLORS.text}
        >
          {COPY.reply}
        </text>
      </g>
    </Canvas>
  );
};
