// CyreneFilm90 v2 · 镜 5–7 统一私聊窗口（BRIEF-v2 / v1-audit 第 1 条）。
// 「镜 5–7 连成一个私聊窗口，原话保留到确认」：
// 本组件从镜 5 一直存活到镜 7 结束（帧 600–1049），中间不切窗口、不重画。
// 登记的原话以顶部引用条保留在窗口里直到确认（镜 7 星点亮起 + 「已确认」）。
// 回复文本逐字取自 cyrene-memory main.py（fa3948d）：
//   commit → 「已登记，待确认候选 C7 / 原话：周五，一起看星星。/ 用 /cyrene_confirm C7 确认」
//   confirm → 「已确认承诺 M9 / 周五，一起看星星。」
//   commitments（未确认）→ 「没有找到已确认的承诺。」（只出现一次）
// 移除 v1 的「手动登记这句话」空按钮：登记动作落在发送指令上。
// 禁止统计面板（v1-audit）。状态变化靠回复与星点呈现。
// 出处标记（v1-audit 第 2 条）：重启前（镜 7）可见一处小但可读的出处标记
//   「出处 A17#42 · 原消息 · 周一晚」，以注释样式（冰蓝、示意后缀）与插件
//   回复区分；查询后（镜 9）展示同一标记。时间与编号是示意数据。

import React from 'react';
import { Canvas } from '../../components/Canvas';
import { FILM_COLORS, FONT_SIZE, SAMPLE_COLORS } from '../layout90';
import { SANS_STACK, SERIF_STACK } from '../fonts90';
import { FILM_COPY, DEMO_DATA } from '../copy90';
import { prog } from '../lib';
import { ChatWindow, ReplyCard, SendBubble, estimateTextWidth } from '../ui90';

const WIN = { x: 200, y: 185, width: 1520, height: 630 } as const;
const INNER_X = WIN.x + 60;
const CONTENT_W = WIN.width - 120;

/** 发送气泡宽度：真实字宽估算 + 40px 水平内边距 ×2。 */
const sendWidth = (text: string, fontSize = FONT_SIZE.message): number =>
  Math.ceil(estimateTextWidth(text, fontSize)) + 80;

export const UnifiedChatWindow: React.FC<{ frame: number }> = ({ frame }) => {
  const winOpacity = prog(frame, [600, 616]);

  // 镜 5：发送登记指令 → 回复卡。
  const cmd1 = prog(frame, [612, 630]);
  const reply1 = prog(frame, [648, 666]);
  // 镜 6：查询 → 空结果（只出现一次）。
  const cmd2 = prog(frame, [762, 780]);
  const emptyReply = prog(frame, [792, 810]);
  // 镜 7：确认 → 回复 + 星点。
  const cmd3 = prog(frame, [912, 930]);
  const reply3 = prog(frame, [942, 960]);
  const starLit = prog(frame, [960, 984]);
  // 出处标记（镜 7 回复后出现，重启前可读）。
  const sourceTag = prog(frame, [966, 984]);

  // 原话引用条：登记回复出现后保留到确认结束。
  const quoteOpacity = winOpacity * prog(frame, [654, 670]);

  const cmd1Text = `${FILM_COPY.commitCmd}  ${DEMO_DATA.promiseText}`;
  const cmd2Text = FILM_COPY.queryCmd;
  const cmd3Text = `${FILM_COPY.confirmCmd} ${DEMO_DATA.candidateId}`;

  // 分区（窗口 y=185–785，标题栏 60，内容 245–785）：
  //  引用条 250–338 | 指令 350–497 | 回复 515–770 | 出处注释基线 760
  //  review 字幕条在 y 870–966，窗口底 785 与其保持间距。
  return (
    <Canvas>
      <ChatWindow
        x={WIN.x}
        y={WIN.y}
        width={WIN.width}
        height={WIN.height}
        title="昔涟 / 私聊"
        titleRight={FILM_COPY.flowLabel}
        opacity={winOpacity}
      >
        {/* 原话引用条（保留到确认） */}
        {quoteOpacity > 0 && (
          <g opacity={quoteOpacity}>
            <rect
              x={INNER_X}
              y={250}
              width={CONTENT_W}
              height={88}
              rx={20}
              fill="rgba(255,185,217,0.08)"
              stroke={FILM_COLORS.memory}
              strokeOpacity={0.5}
              strokeWidth={2}
            />
            <text
              x={INNER_X + 40}
              y={308}
              fontFamily={SERIF_STACK}
              fontSize={FONT_SIZE.message}
              fill={FILM_COLORS.text}
            >
              原话：{DEMO_DATA.promiseText}
            </text>
            {/* 确认状态：镜 7 星点亮起 + 「已确认」 */}
            {starLit > 0 && (
              <g opacity={starLit}>
                <path
                  d="M0 -16 Q1.4 -1.8 12.5 0 Q1.4 1.8 0 16 Q-1.4 1.8 -12.5 0 Q-1.4 -1.8 0 -16"
                  fill="#FFF9FD"
                  transform={`translate(${WIN.x + WIN.width - 250} 294) scale(${0.8 + 0.4 * starLit})`}
                />
                <text
                  x={WIN.x + WIN.width - 100}
                  y={310}
                  textAnchor="end"
                  fontFamily={SANS_STACK}
                  fontSize={FONT_SIZE.small}
                  fill={FILM_COLORS.memory}
                >
                  已确认
                </text>
              </g>
            )}
          </g>
        )}

        {/* 指令区：同一时间只有一条指令可见 */}
        {cmd1 > 0 && frame < 756 && (
          <SendBubble
            x={WIN.x + WIN.width - 60 - sendWidth(cmd1Text)}
            y={348}
            width={sendWidth(cmd1Text)}
            text={cmd1Text}
            opacity={cmd1 * (1 - prog(frame, [744, 756]))}
          />
        )}
        {cmd2 > 0 && frame < 906 && (
          <SendBubble
            x={WIN.x + WIN.width - 60 - sendWidth(cmd2Text)}
            y={348}
            width={sendWidth(cmd2Text)}
            text={cmd2Text}
            opacity={cmd2 * (1 - prog(frame, [894, 906]))}
          />
        )}
        {cmd3 > 0 && (
          <SendBubble
            x={WIN.x + WIN.width - 60 - sendWidth(cmd3Text)}
            y={348}
            width={sendWidth(cmd3Text)}
            text={cmd3Text}
            opacity={cmd3}
          />
        )}

        {/* 回复区：同一时间只有一张回复卡可见（y 490–740） */}
        {reply1 > 0 && frame < 786 && (
          <ReplyCard
            x={INNER_X}
            y={490}
            width={1180}
            lines={[
              { text: FILM_COPY.commitReplyL1, size: 64, color: FILM_COLORS.memory },
              { text: FILM_COPY.commitReplyL2, size: FONT_SIZE.message },
              { text: FILM_COPY.commitReplyL3, size: FONT_SIZE.source, color: SAMPLE_COLORS.subBlue },
            ]}
            opacity={reply1 * (1 - prog(frame, [774, 786]))}
            lineHeight={1.25}
          />
        )}
        {emptyReply > 0 && frame < 906 && (
          <ReplyCard
            x={INNER_X}
            y={490}
            width={1180}
            lines={[{ text: FILM_COPY.emptyResult, size: FONT_SIZE.message }]}
            opacity={emptyReply * (1 - prog(frame, [894, 906]))}
          />
        )}
        {reply3 > 0 && (
          <ReplyCard
            x={INNER_X}
            y={490}
            width={1180}
            lines={[
              { text: FILM_COPY.confirmReplyL1, size: 64, color: FILM_COLORS.memory },
              { text: FILM_COPY.confirmReplyL2, size: FONT_SIZE.message },
            ]}
            opacity={reply3}
          />
        )}

        {/* 出处标记（注释样式，非插件回复；重启前可读）。
            位置 y=790（窗口底 815 之内），与 review 字幕条（y 870–966）
            保持 80px 间距，不重叠。 */}
        {sourceTag > 0 && (
          <text
            x={INNER_X}
            y={790}
            fontFamily={SANS_STACK}
            fontSize={FONT_SIZE.source}
            fill={FILM_COLORS.ice}
            opacity={sourceTag * 0.9}
          >
            出处 {DEMO_DATA.sourceRef} · 原消息 · 周一晚（示意）
          </text>
        )}
      </ChatWindow>
    </Canvas>
  );
};