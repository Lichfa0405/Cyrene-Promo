// 镜 09 v2（1140–1409，38–47 秒）：再查一次（查询返回）。
// v2 重做（f1310、f1510，v1-audit 第 2 条）：
// - 用户主动发 /cyrene_commitments 后才显示「【已确认承诺】」和
//   「1. 周五，一起看星星。 ← 出处 A17#42」，按样张 02 换行。
// - 旁白和字幕统一改为「重启以后，约定还在。」（captions90 已同步），
//   字幕不再复读原话。
// - 重启前（镜 7）可见的出处标记在此展示同一标记 A17#42；
//   用「原消息 · 周一晚」「新会话 · 查询结果」区分两端，保留一条清晰连线。
// - 不先孤立原话、再出现两张同文卡片：查询结果一次性出现。
// 时间与编号是示意数据。角标「流程示意 · 授权私聊」。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE, SAMPLE_COLORS } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY, DEMO_DATA } from '../copy90';
import { fade, prog } from '../lib';
import { ChatWindow, ReplyCard, SendBubble, estimateTextWidth } from '../ui90';

export const Scene09: React.FC<{ frame: number; range: readonly [number, number] }> = ({
  frame,
  range,
}) => {
  const f = frame - range[0]; // 0–269
  const winOpacity = fade(f, [0, 16], [240, 262]);

  // 用户主动发查询指令：24–44。
  const cmd = prog(f, [24, 44]);
  // 等待半秒：44–74。
  const waiting = f >= 44 && f <= 74;
  // 查询结果（一次性出现，含出处行）：74–98。
  const result = prog(f, [74, 98]);
  // 出处标记高亮（与镜 7 同一标记）：104–124。
  const sourceHighlight = prog(f, [104, 124]);
  // 两端区分标签：「新会话 · 查询结果」110–130；「原消息 · 周一晚」120–140。
  const newTag = prog(f, [110, 130]);
  const oldTag = prog(f, [120, 140]);
  // 连线（新会话结果 ← 原消息）：130–160。
  const link = prog(f, [130, 160]);

  const cmdText = FILM_COPY.queryCmd;
  const cmdW = Math.ceil(estimateTextWidth(cmdText, FONT_SIZE.message)) + 80;

  return (
    <Canvas>
      <ChatWindow
        x={200}
        y={185}
        width={1520}
        height={620}
        title="昔涟 / 新会话"
        titleRight={FILM_COPY.sameAccount}
        opacity={winOpacity}
      >
        {/* 查询指令 */}
        {cmd > 0 && (
          <SendBubble
            x={200 + 1520 - 60 - cmdW}
            y={260}
            width={cmdW}
            text={cmdText}
            opacity={cmd * winOpacity}
          />
        )}

        {/* 等待 */}
        {waiting && (
          <text
            x={960}
            y={420}
            textAnchor="middle"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.message}
            fill={FILM_COLORS.ice}
            opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 6))}
          >
            {FILM_COPY.waiting}
          </text>
        )}

        {/* 查询结果：【已确认承诺】/ 1. 原话 ← 出处（样张 02 换行） */}
        {result > 0 && (
          <ReplyCard
            x={260}
            y={380}
            width={1240}
            lines={[
              { text: FILM_COPY.listTitle, size: 64, color: FILM_COLORS.memory },
              { text: FILM_COPY.listLine1, size: FONT_SIZE.body },
              { text: FILM_COPY.listLine2, size: FONT_SIZE.source, color: SAMPLE_COLORS.subBlue },
            ]}
            opacity={result * winOpacity}
            lineHeight={1.35}
          />
        )}

        {/* 两端区分标签 + 连线（示意数据） */}
        {newTag > 0 && (
          <text
            x={1560}
            y={350}
            textAnchor="end"
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.source}
            fill={FILM_COLORS.ice}
            opacity={newTag * winOpacity * 0.9}
          >
            新会话 · 查询结果
          </text>
        )}
        {oldTag > 0 && link > 0 && (
          <>
            <line
              x1={960}
              y1={700}
              x2={960}
              y2={700 - 60 * link}
              stroke={FILM_COLORS.ice}
              strokeOpacity={0.6 * link}
              strokeWidth={2}
              strokeDasharray="6 8"
            />
            <text
              x={960}
              y={760}
              textAnchor="middle"
              fontFamily={SANS_STACK}
              fontSize={FONT_SIZE.source}
              fill={FILM_COLORS.ice}
              opacity={oldTag * winOpacity * 0.9}
            >
              原消息 · 周一晚（示意）
            </text>
          </>
        )}
      </ChatWindow>

      {/* 出处标记一致性提示（角标下方，避开字幕区） */}
      {sourceHighlight > 0 && (
        <text
          x={96}
          y={180}
          fontFamily={SANS_STACK}
          fontSize={FONT_SIZE.source}
          fill={FILM_COLORS.memory}
          opacity={sourceHighlight * 0.9}
        >
          同一出处 {DEMO_DATA.sourceRef}
        </text>
      )}
    </Canvas>
  );
};