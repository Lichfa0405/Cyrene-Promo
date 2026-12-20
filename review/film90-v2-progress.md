# Cyrene Mind 90 秒宣传片 · 第二版返工进度（v2）

执行人：dsh ｜ 分支：feat/film-90-v2 ｜ 开始：2026-12-20
基线：feat/film-90-v1 @ 2c501a2（第一版成片与交接文档保持不动）。
任务书：BRIEF-v2.md + inbox/Cyrene-90s-v2/Cyrene-90s-v2.md + inbox/Cyrene-v1-audit/Cyrene-v1-audit.md。

## 开工记录

- git status：feat/film-90-v1 工作树干净；HEAD = 2c501a2（与任务书一致）。
- 新分支：feat/film-90-v2（自 2c501a2 切出）。第一版分支与成片未改动。
- 参考实现：cyrene-memory main.py @ fa3948d 已读取，回复文本逐字采用：
  - commit → 「已登记，待确认候选 {id}\n原话：{text}\n用 /cyrene_confirm {id} 确认」
  - confirm → 「已确认承诺 {id}\n{text}」
  - commitments → 「没有找到已确认的承诺。」/「【已确认承诺】\n1. {text}  ← 出处 {refs}」
  - 群聊/未授权 → 「这里不方便谈这类事，私聊找我吧。」
- C7、A17#42、M9 为虚构标识（样张口径）；全部界面从 DEMO_DATA 单一数据源生成。

## 阶段 1 · 共用布局与重点帧重做（完成）

- layout90.ts：v2 分区（顶部标识 60–176、正文 208–804、字幕 850–1008），
  字号正文 66–76、角标/来源 ≥60、字幕 66；样张配色（sendBg/replyBg/stroke/subBlue）。
- ui90.tsx：SendBubble/PeerBubble/ReplyCard（自动高度、≥40px 水平与 24px 垂直内边距、
  字宽估算 + lineHeight 系数）；移除旧 Bubble 固定高度。
- captions90.ts：左闭右开取帧、每帧至多一条、画面承载标记（片尾提问不烧录）、
  validateCaptions() 校验；镜 9 旁白改「重启以后，约定还在。」。
- timeline90.ts：镜 8 缩为 90 帧（1050–1139），镜 9 扩为 270 帧（1140–1409）；
  新增片尾两屏分界常量（2490–2609 / 2610–2699 / 静止段 2640–2699）。
- CyreneFilm90.tsx：RIPPLE_SHOTS 改为 RIPPLE_PHASES 按事件选阶段（镜 2 下坠、
  镜 3 水纹、镜 7 星点、镜 9 余圈）；**删除镜 16 全局水纹触发**；
  镜 5–7 统一私聊窗口跨镜存活（UnifiedChatWindow，帧 600–1049）。
- UnifiedChatWindow.tsx（新）：镜 5–7 同一窗口；发送者可见的指令气泡；
  回复卡逐字；原话引用条保留到确认；确认星点 + 「已确认」；
  出处标记「出处 A17#42 · 原消息 · 周一晚（示意）」y=790（避开字幕条）。
- Scene16.tsx：两屏片尾（提问屏只有星标 + 两行问题；地址屏只有组合标 + 网址 + CTA）；
  自绘收圈对齐组合标星芯（581,493）；f2640–2699 完全静止。
- 静帧：renders/film90-v2-stills/（40 张，含 9 组复核帧）。
- 自动检查：node scripts/film-scan.mjs → SCAN OK（字幕互斥 2700 帧、关键帧存在性）。
- 像素抽查（PIL，未目检）：f0674 发送气泡+回复卡在位；f0950 确认回复+出处标记
  在位且与字幕条无重叠；f2594 无网址/无字幕条；f2640 与 f2699 逐像素一致（0 差异）。

## 阶段 2 · 三个重点片段预览（完成）

- npm run film:preview → renders/film90-v2-previews/
  - film90-v2-seg-20-35.mp4（450 帧，15s，ffprobe OK）
  - film90-v2-seg-65-83.mp4（540 帧，18s，ffprobe OK）
  - film90-v2-seg-83-90.mp4（210 帧，7s，ffprobe OK）
- 静音手机宽度（360px）检查：由 make-360.py 生成对照页，待人工查看。

## 阶段 3 · 全片渲染（进行中）

- npm run film:render → renders/film90-v2-review.mp4 / film90-v2-clean.mp4
  （分段 → concat → ffprobe -count_frames 核验 2700 帧）。
- 日志：renders/full-render-v2.log。

## 阶段 4 · 交付物（完成）

- review/deliver-v2/：film90-v2-narration.srt（完整旁白）、film90-v2-screen.srt
  （画面配套，避免重复）、film90-v2-tts.txt、film90-v2-narration-table.md、
  film90-v2-timeout-markers.md。
- 封面：renders/film90-v2-cover-a.png / film90-v2-cover-b.png（独立构图，
  直接从 sky.svg/mark.svg/lockup.svg 生成，无角标/时间码/旁白条）。
- 360px 对照：renders/film90-v2-360-compare.png、film90-v2-covers-360.png。
- 联系表：renders/film90-v2-contact-sheet.png。

## 复跑命令（repo/video/ 下）

```bash
npm run film:tests        # 21 项测试（时间表/字幕/特效回归）
npm run film:stills       # 40 张关键帧（断点续跑）
npm run film:scan         # 2700 帧字幕互斥 + 关键帧扫描
npm run film:preview      # 三个重点片段预览
npm run film:render       # review + clean 全片（分段→拼接→核验）
python3 scripts/make-covers.py      # 封面（PYTHONPATH=../../_tmp/pylibs）
python3 scripts/make-360.py         # 360px 对照页 + 封面 360
python3 scripts/make-deliverables.py  # SRT/TTS/旁白表/超时标注
```

## 待人工查看（当前模型未目检）

- 全部静帧与成片的实际视觉效果（本环境未反复调用 read_image，按任务书要求
  以自动检查 + 导图代替；下表为待人工确认项）。
- 三个重点片段的静音手机宽度观感。
- 封面 A/B 构图观感。