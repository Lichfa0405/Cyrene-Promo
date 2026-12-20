// CyreneFilm90 字幕数据：与 inbox/Cyrene-90s-dsh/Cyrene-90s-zh-CN.srt 同步的预估时间。
// review 版烧录此字幕；clean 版不渲染（SRT 与烧录字幕不叠加）。
// 真实 TTS 音频回来后按波形重排，此处仅为无声审片的预估时间。

export type CaptionLine = {
  /** SRT 序号 */
  index: number;
  /** 起帧（含） */
  start: number;
  /** 止帧（含） */
  end: number;
  text: string;
  /** 所属镜号（旁白起止表用） */
  shot: number;
};

const sec = (s: number): number => Math.round(s * 30);

export const CAPTION_LINES: readonly CaptionLine[] = [
  { index: 1, start: sec(0), end: sec(3.6), text: '换个窗口，你还记得我们的约定吗？', shot: 1 },
  { index: 2, start: sec(4), end: sec(7.6), text: '周五，一起看星星。', shot: 2 },
  { index: 3, start: sec(8), end: sec(13.6), text: '我们叫它 Cyrene Mind。', shot: 3 },
  { index: 4, start: sec(14), end: sec(16.191), text: '它想解决一个问题。', shot: 4 },
  { index: 5, start: sec(16.191), end: sec(19.6), text: '对话结束以后，什么值得留下？', shot: 4 },
  { index: 6, start: sec(20), end: sec(24.6), text: '先把这句话登记下来。', shot: 5 },
  { index: 7, start: sec(25), end: sec(29.6), text: '现在查一下。已确认的约定，零条。', shot: 6 },
  { index: 8, start: sec(30), end: sec(34.6), text: '我确认之后，它才算一条约定。', shot: 7 },
  { index: 9, start: sec(35), end: sec(40.6), text: '现在，重启服务，再开一个新会话。', shot: 8 },
  { index: 10, start: sec(41), end: sec(46.6), text: '再查一次。周五，一起看星星。', shot: 9 },
  { index: 11, start: sec(47), end: sec(52.6), text: '顺着这条记录，还能找到当时的原话。', shot: 10 },
  { index: 12, start: sec(53), end: sec(56.055), text: '换个账号，或是到群里问，', shot: 11 },
  { index: 13, start: sec(56.055), end: sec(58.6), text: '这条约定都不会显示。', shot: 11 },
  { index: 14, start: sec(59), end: sec(61.24), text: '昔涟的记忆核心，', shot: 12 },
  { index: 15, start: sec(61.24), end: sec(64.6), text: '通过插件接入了聊天窗口。', shot: 12 },
  { index: 16, start: sec(65), end: sec(68.446), text: '下一步，我们想让她一边和你聊天，', shot: 13 },
  { index: 17, start: sec(68.446), end: sec(70.6), text: '一边在后台整理记忆。', shot: 13 },
  { index: 18, start: sec(71), end: sec(73.1), text: '如果周五改到周六，', shot: 14 },
  { index: 19, start: sec(73.1), end: sec(76.6), text: '她能不能记住变化，也说清原因？', shot: 14 },
  { index: 20, start: sec(77), end: sec(79.567), text: '我们还想让她接下委托，', shot: 15 },
  { index: 21, start: sec(79.567), end: sec(82.6), text: '回来告诉你，做到了哪一步。', shot: 15 },
  { index: 22, start: sec(83), end: sec(88), text: '如果是你，最想让她记住哪一句话？', shot: 16 },
] as const;

/** 某帧应显示的字幕（无声审片用；无则为 null）。 */
export const captionAt = (frame: number): CaptionLine | null =>
  CAPTION_LINES.find((c) => frame >= c.start && frame <= c.end) ?? null;