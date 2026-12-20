// 镜 11（1590–1769）：切至「其他账号」和「群聊」两个独立空白视图。
// 分别显示「未显示记录」「请在私聊中查询」。切换前清除约定正文、来源和缩略图。
// 角标「流程示意 · 授权私聊」；群聊视图另标「权限边界示意」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE } from '../layout90';
import { SANS_STACK } from '../fonts90';
import { FILM_COPY } from '../copy90';
import { fade, prog } from '../lib';
import { ChatWindow } from '../ui90';

export const Scene11: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0];
  // 两个视图依次出现：其他账号 0–30，群聊 60–90。
  const accOpacity = fade(f, [0, 30], [150, 168]);
  const groupOpacity = fade(f, [60, 90], [150, 168]);
  // 群聊视图的「权限边界示意」标签：96–116。
  const tagOpacity = fade(f, [96, 116], [150, 168]);

  return (
    <Canvas>
      {/* 其他账号：空白视图 */}
      {accOpacity > 0 && (
        <ChatWindow
          x={140}
          y={220}
          width={760}
          height={560}
          title={FILM_COPY.otherAccount}
          opacity={accOpacity}
        >
          <text
            x={520}
            y={500}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.message}
            fill={FILM_COLORS.ice}
            opacity={accOpacity * 0.8}
          >
            {FILM_COPY.noRecord}
          </text>
          <text
            x={520}
            y={580}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.small}
            fill="rgba(169,205,255,0.5)"
          >
            约定不对其他账号显示
          </text>
        </ChatWindow>
      )}

      {/* 群聊：空白视图 + 权限边界示意 */}
      {groupOpacity > 0 && (
        <ChatWindow
          x={1020}
          y={220}
          width={760}
          height={560}
          title={FILM_COPY.groupChat}
          opacity={groupOpacity}
        >
          <text
            x={1400}
            y={500}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.message}
            fill={FILM_COLORS.ice}
            opacity={groupOpacity * 0.8}
          >
            {FILM_COPY.privateOnly}
          </text>
          <text
            x={1400}
            y={580}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.small}
            fill="rgba(169,205,255,0.5)"
          >
            群聊中不显示这条约定
          </text>
        </ChatWindow>
      )}

      {/* 权限边界示意标签（群聊对照） */}
      {tagOpacity > 0 && (
        <text
          x={1400}
          y={180}
          textAnchor="middle"
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.corner}
          fill={FILM_COLORS.memory}
          opacity={tagOpacity}
        >
          {FILM_COPY.groupTag}
        </text>
      )}
    </Canvas>
  );
};