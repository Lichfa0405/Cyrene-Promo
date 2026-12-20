// 《星落成涟》90 秒导演时间表（任务书 16 镜）。
// 秒数为左闭右开，帧号含首尾；全片 0–2699，共 2700 帧，30 fps，90 秒。
// 与 video/src/timeline.ts（15s 样片）相互独立，样片时间线保持不变。

export const FILM_WIDTH = 1920;
export const FILM_HEIGHT = 1080;
export const FILM_FPS = 30;
export const FILM_DURATION = 2700;

export type Shot = {
  /** 镜号 1–16 */
  id: number;
  /** 导演稿镜名 */
  name: string;
  /** 闭区间帧号 [起, 止] */
  range: readonly [number, number];
  /** 旁白（Cyrene-90s-TTS.txt 第 N 段） */
  narration: string;
  /** 画面内常驻/角标文字（无则为 null） */
  cornerLabel: string | null;
};

/** 16 镜：无重叠、无空档（film:stills 与校验脚本共用）。 */
export const SHOTS: readonly Shot[] = [
  { id: 1, name: '新对话的空白', range: [0, 119], narration: '换个窗口，你还记得我们的约定吗？', cornerLabel: '情景演示' },
  { id: 2, name: '星中倒影', range: [120, 239], narration: '周五，一起看星星。', cornerLabel: '情景演示' },
  { id: 3, name: 'Cyrene Mind 首次亮相', range: [240, 419], narration: '我们叫它 Cyrene Mind。', cornerLabel: null },
  { id: 4, name: '人选中的那句', range: [420, 599], narration: '它想解决一个问题。对话结束以后，什么值得留下？', cornerLabel: '流程示意 · 授权私聊' },
  { id: 5, name: '登记原话', range: [600, 749], narration: '先把这句话登记下来。', cornerLabel: '流程示意 · 授权私聊' },
  { id: 6, name: '已确认为零', range: [750, 899], narration: '现在查一下。已确认的约定，零条。', cornerLabel: '流程示意 · 授权私聊' },
  { id: 7, name: '确认成约', range: [900, 1049], narration: '我确认之后，它才算一条约定。', cornerLabel: '流程示意 · 授权私聊' },
  { id: 8, name: '重启换窗', range: [1050, 1229], narration: '现在，重启服务，再开一个新会话。', cornerLabel: '流程示意 · 授权私聊' },
  { id: 9, name: '再查一次', range: [1230, 1409], narration: '再查一次。周五，一起看星星。', cornerLabel: '流程示意 · 授权私聊' },
  { id: 10, name: '来源示意', range: [1410, 1589], narration: '顺着这条记录，还能找到当时的原话。', cornerLabel: '流程示意 · 授权私聊' },
  { id: 11, name: '权限边界', range: [1590, 1769], narration: '换个账号，或是到群里问，这条约定都不会显示。', cornerLabel: '流程示意 · 授权私聊' },
  { id: 12, name: '插件接入', range: [1770, 1949], narration: '昔涟的记忆核心，通过插件接入了聊天窗口。', cornerLabel: '流程示意 · 授权私聊' },
  { id: 13, name: '双轨预告', range: [1950, 2129], narration: '下一步，我们想让她一边和你聊天，一边在后台整理记忆。', cornerLabel: '未来预览 · 规划中' },
  { id: 14, name: '改期示例', range: [2130, 2309], narration: '如果周五改到周六，她能不能记住变化，也说清原因？', cornerLabel: '未来预览 · 规划中' },
  { id: 15, name: '委托回传', range: [2310, 2489], narration: '我们还想让她接下委托，回来告诉你，做到了哪一步。', cornerLabel: '未来预览 · 规划中' },
  { id: 16, name: '星归字标', range: [2490, 2699], narration: '如果是你，最想让她记住哪一句话？', cornerLabel: null },
] as const;

export const shotAt = (frame: number): Shot => {
  const shot = SHOTS.find((s) => frame >= s.range[0] && frame <= s.range[1]);
  if (!shot) throw new Error(`帧 ${frame} 不在任何镜头内`);
  return shot;
};

/** 校验 16 镜无重叠、无空档；供测试与脚本调用。 */
export const validateTimeline = (): string[] => {
  const problems: string[] = [];
  if (SHOTS.length !== 16) problems.push(`镜头数 ${SHOTS.length} ≠ 16`);
  let expected = 0;
  for (const shot of SHOTS) {
    const [start, end] = shot.range;
    if (start !== expected) problems.push(`镜 ${shot.id} 起点 ${start} ≠ 期望 ${expected}`);
    if (end < start) problems.push(`镜 ${shot.id} 区间倒挂`);
    expected = end + 1;
  }
  if (expected !== FILM_DURATION) problems.push(`总帧数 ${expected} ≠ ${FILM_DURATION}`);
  return problems;
};

/** 角标规则（任务书宣传口径）：
 *  0–8 秒「情景演示」；14–65 秒模拟 UI 常驻「流程示意 · 授权私聊」，
 *  群聊对照另标「权限边界示意」；65–83 秒全程「未来预览 · 规划中」；
 *  83 秒后只保留品牌与网址。 */
export const LABEL_SCENARIO: readonly [number, number] = [0, 239];
export const LABEL_FLOW: readonly [number, number] = [420, 1949];
export const LABEL_FUTURE: readonly [number, number] = [1950, 2489];
export const GROUP_CHAT_TAG: readonly [number, number] = [1590, 1769];