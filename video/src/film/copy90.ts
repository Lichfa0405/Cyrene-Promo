// CyreneFilm90 全片文案（任务书导演时间表 + 宣传口径）。
// 所有聊天均为虚构演示；未来功能不得写成已上线。

export const FILM_COPY = {
  // 主标题与品牌
  title: '换个窗口，她还记得吗？',
  brand: 'Cyrene Mind',
  brandSub: '给 AI 的长期记忆',
  brandLine: '让一次确认，跨过下一次对话',
  repo: 'github.com/Lichfa0405/cyrene-mind',
  cta: '查看代码 · 参与讨论',

  // 角标
  scenarioLabel: '情景演示',
  flowLabel: '流程示意 · 授权私聊',
  futureLabel: '未来预览 · 规划中',
  groupTag: '权限边界示意',
  pilotTag: '授权私聊试点',

  // 镜 01：新对话
  newChat: '新对话',
  question: '换个窗口，你还记得我们的约定吗？',
  emptyHint: '（空白会话）',

  // 镜 02：星中倒影
  promise: '「周五，一起看星星。」',
  promisePlain: '周五，一起看星星。',
  hintLine: '这句话，是怎么留下来的？',

  // 镜 04：并排选择
  candidateAuto: '有空去看星星吧',
  candidateHuman: '周五，一起看星星。',
  selectHint: '由人选中，系统不自行判断',

  // 镜 05–07：登记 / 查询 / 确认
  commitCmd: '/cyrene_commit',
  confirmCmd: '/cyrene_confirm',
  queryCmd: '/cyrene_commitments',
  draftCard: '待确认',
  confirmedCard: '已确认',
  listTitle: '已确认的约定',
  zeroCount: '0 条',
  oneCount: '1 条',
  sendConfirm: '发送确认指令',

  // 镜 08–09：重启换窗
  restart: '服务重启中…',
  restartDone: '服务已重启',
  newSession: '新会话',
  sameAccount: '同一授权账号',
  waiting: '查询中…',

  // 镜 10：来源
  sourceTag: '来源示意',
  originalQuote: '当时的原话',

  // 镜 11：权限边界
  otherAccount: '其他账号',
  groupChat: '群聊',
  noRecord: '未显示记录',
  privateOnly: '请在私聊中查询',

  // 镜 12：接入链路
  chainAstrBot: 'AstrBot 私聊',
  chainPlugin: 'Cyrene Memory 插件',
  chainCore: 'Cyrene Mind 核心',

  // 镜 13–15：未来预览
  futureChat: '即时对话',
  futureSort: '后台整理记忆',
  pendingCheck: '待核对',
  futureUserLine: '周五有雨，改周六吧。',
  oldDate: '周五 · 历史',
  newDate: '周六 · 等待确认',
  taskCard: '整理观星清单',
  taskReturn: '清单草稿 · 待查看',

  // 镜 16：收尾
  closingQuestion: '如果是你，最想让她记住哪一句话？',
} as const;